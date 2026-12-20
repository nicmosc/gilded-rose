/**
 * Approaches compared by the benchmark (bench/run.ts). Commands:
 *
 *   npm run bench                                    # 100,000 items, 3 runs, 1 ms of I/O per item
 *   npm run bench -- --items 1000 --runs 1           # quick check while developing
 *   npm run bench -- --only "parallel"               # only approaches whose name contains "parallel"
 *   npm run bench -- --io-ms 0 --cpu-ms 0.05         # CPU-bound workload instead of I/O-bound
 *   npm run bench -- --seed 7                        # a different (still reproducible) inventory
 */
import { GildedRose } from "../app/gilded-rose";
import { GildedRose as GildedRoseAsync } from "../app-async/gilded-rose";
import { Item } from "../app/item";
import { Workload } from "../app-async/workload";

export interface Approach {
  name: string;
  /**
   * Must update `items` in place, like GildedRose.updateQuality: same array,
   * same Item objects, new values. The harness checks this after every run.
   */
  run(items: Item[], workload: Workload): Promise<void>;
  /**
   * The harness checks that one simulateIo call per item had finished by the
   * time `run` returned. Skip that check for approaches that don't wait on I/O
   * in this thread: the baseline, or ones doing their I/O in worker threads.
   */
  skipIoCheck?: boolean;
}

export const approaches: Approach[] = [
  {
    // Reference point: today's synchronous code, which ignores the workload.
    // npm run bench -- --only "baseline"
    name: "baseline: sync, no workload",
    run: async (items) => {
      new GildedRose(items).updateQuality();
    },
    skipIoCheck: true,
  },

  {
    // npm run bench -- --only "parallel writes"
    name: "parallel writes",
    run: async (items, workload) => {
      await new GildedRoseAsync(items, workload).updateQuality();
    },
  },
];
