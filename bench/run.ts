/**
 * Benchmarks every approach in ./approaches.ts on the same generated inventory.
 *
 *   npm run bench -- [--items 100000] [--runs 3] [--io-ms 1] [--cpu-ms 0] [--seed 42] [--only <name>]
 *
 * For each approach it reports the median time, throughput, the longest stretch
 * the event loop was blocked, and whether the result matches the synchronous
 * GildedRose (the golden master guards that one).
 */
import { monitorEventLoopDelay, performance } from "node:perf_hooks";
import { parseArgs } from "node:util";
import { GildedRose } from "../app/gilded-rose";
import { Item } from "../app/item";
import { Approach, approaches } from "./approaches";
import { generateItems } from "./items";
import { completedIoCount, Workload } from "../app-async/workload";

const LOOP_SAMPLE_MS = 10;

interface Config {
  count: number;
  runs: number;
  seed: number;
  only?: string;
  workload: Workload;
}

interface Result {
  name: string;
  durationsMs: number[];
  longestBlockMs: number;
  problem?: string;
}

function parseConfig(): Config {
  const { values } = parseArgs({
    options: {
      items: { type: "string", default: "100000" },
      runs: { type: "string", default: "3" },
      "io-ms": { type: "string", default: "1" },
      "cpu-ms": { type: "string", default: "0" },
      seed: { type: "string", default: "42" },
      only: { type: "string" },
    },
  });

  const number = (flag: string, value: string | undefined, min: number) => {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < min) {
      throw new Error(`--${flag} must be a number >= ${min}, got "${value}"`);
    }
    return parsed;
  };

  return {
    count: Math.floor(number("items", values.items, 1)),
    runs: Math.floor(number("runs", values.runs, 1)),
    seed: Math.floor(number("seed", values.seed, 0)),
    only: values.only,
    workload: {
      ioMs: number("io-ms", values["io-ms"], 0),
      cpuMs: number("cpu-ms", values["cpu-ms"], 0),
    },
  };
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Returns a description of the first difference, or undefined if the run is correct. */
function verify(items: Item[], originals: Item[], expected: Item[]): string | undefined {
  if (items.length !== expected.length) {
    return `expected ${expected.length} items, got ${items.length}`;
  }
  for (let i = 0; i < items.length; i++) {
    if (items[i] !== originals[i]) {
      return `item ${i} was replaced instead of updated in place`;
    }
    const actual = items[i];
    const wanted = expected[i];
    if (actual.sellIn !== wanted.sellIn || actual.quality !== wanted.quality) {
      return (
        `item ${i} (${wanted.name}): expected sellIn ${wanted.sellIn}, quality ${wanted.quality}; ` +
        `got sellIn ${actual.sellIn}, quality ${actual.quality}`
      );
    }
  }
  return undefined;
}

async function benchmark(approach: Approach, config: Config, expected: Item[]): Promise<Result> {
  const result: Result = { name: approach.name, durationsMs: [], longestBlockMs: 0 };

  for (let run = 0; run < config.runs; run++) {
    const items = generateItems(config.count, config.seed);
    const originals = [...items];

    const loopDelay = monitorEventLoopDelay({ resolution: LOOP_SAMPLE_MS });
    loopDelay.enable();
    await sleep(LOOP_SAMPLE_MS * 2); // the monitor needs a baseline before it can see blocking

    const ioBefore = completedIoCount();
    const start = performance.now();
    try {
      await approach.run(items, config.workload);
    } catch (error) {
      result.problem = `threw: ${error instanceof Error ? error.message : String(error)}`;
    }
    result.durationsMs.push(performance.now() - start);
    // Read now: I/O still pending after `run` returned (a floating promise) doesn't count.
    const ioCompleted = completedIoCount() - ioBefore;

    await sleep(LOOP_SAMPLE_MS * 2); // let the monitor record a block that just ended
    loopDelay.disable();
    // Each sample includes the sampling interval itself; what's left is time spent blocked.
    const blockedMs = Math.max(0, loopDelay.max / 1e6 - LOOP_SAMPLE_MS);
    result.longestBlockMs = Math.max(result.longestBlockMs, blockedMs);

    result.problem ??= verify(items, originals, expected);
    if (!result.problem && !approach.skipIoCheck && config.workload.ioMs > 0 && ioCompleted < items.length) {
      result.problem = `only ${ioCompleted} of ${items.length} simulated I/O calls had finished when run returned`;
    }
    if (result.problem) break;
  }

  return result;
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function printResults(results: Result[], count: number): void {
  const rows = results.map((r) => {
    const ms = median(r.durationsMs);
    return [
      r.name,
      ms.toFixed(1),
      r.problem ? "-" : Math.round((count / ms) * 1000).toLocaleString("en-US"),
      r.longestBlockMs.toFixed(1),
      r.problem ? `FAIL: ${r.problem}` : "ok",
    ];
  });
  const header = ["approach", "median ms", "items/s", "longest block ms", "result"];
  const widths = header.map((h, i) => Math.max(h.length, ...rows.map((row) => row[i].length)));
  const line = (cells: string[]) =>
    cells
      .map((cell, i) => (i === 0 || i === cells.length - 1 ? cell.padEnd(widths[i]) : cell.padStart(widths[i])))
      .join("  ")
      .trimEnd();

  console.log(line(header));
  rows.forEach((row) => console.log(line(row)));
}

async function main(): Promise<void> {
  const config = parseConfig();
  const selected = approaches.filter(
    (a) => !config.only || a.name.toLowerCase().includes(config.only.toLowerCase()),
  );
  if (selected.length === 0) {
    throw new Error(`no approach matches --only "${config.only}"`);
  }

  const expected = generateItems(config.count, config.seed);
  new GildedRose(expected).updateQuality();

  const { ioMs, cpuMs } = config.workload;
  console.log(
    `${config.count.toLocaleString("en-US")} items, ${config.runs} run(s), ` +
      `io ${ioMs} ms/item, cpu ${cpuMs} ms/item, seed ${config.seed}\n`,
  );

  const results: Result[] = [];
  for (const approach of selected) {
    results.push(await benchmark(approach, config, expected));
  }
  printResults(results, config.count);

  if (results.some((r) => r.problem)) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
