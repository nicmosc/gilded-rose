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
    name: "baseline: sync, no workload",
    run: async (items) => {
      new GildedRose(items).updateQuality();
    },
    skipIoCheck: true,
  },

  {
    name: "parallel writes",
    run: async (items, workload) => {
      await new GildedRoseAsync(items, workload).updateQuality();
    },
  },
];
