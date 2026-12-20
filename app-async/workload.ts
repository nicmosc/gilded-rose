import { performance } from "node:perf_hooks";

/**
 * The simulated cost of updating one item. The benchmark passes the same
 * workload to every approach so their timings are comparable.
 */
export interface Workload {
  /** Time one item's update spends waiting on I/O, e.g. a database call. */
  ioMs: number;
  /** Time one item's update keeps the CPU busy, e.g. heavy computation. */
  cpuMs: number;
}

let completedIoCalls = 0;

/**
 * How many simulateIo calls have finished in this thread, so the benchmark can
 * check the I/O really happened. Calls made in worker threads aren't counted here.
 */
export function completedIoCount(): number {
  return completedIoCalls;
}

/** Waits without blocking the event loop, like a network or database call. */
export function simulateIo(ms: number): Promise<void> {
  return new Promise((resolve) =>
    setTimeout(() => {
      completedIoCalls++;
      resolve();
    }, ms),
  );
}

/** Keeps the current thread busy, like heavy computation. Blocks the event loop.
 *
 * Would need worker_threads to parallelize, Promise wont help here
 */
export function simulateCpu(ms: number): void {
  const end = performance.now() + ms;
  while (performance.now() < end) {
    // busy wait
  }
}
