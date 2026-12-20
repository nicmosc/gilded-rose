import { handlerMap } from "./handlers";
import { Item, itemToCategory } from "./item";
import { simulateIo, Workload } from "./workload";

export class GildedRose {
  items: Array<Item>;

  private workload: Workload;

  constructor(
    items = [] as Array<Item>,
    workload: Workload = { ioMs: 0, cpuMs: 0 },
  ) {
    this.items = items;
    this.workload = workload;
  }

  async updateQuality() {
    for (const item of this.items) {
      const handler = handlerMap[itemToCategory(item)];
      handler(item);
    }

    /**
     * If one fails, how do we deal with retries?
     * Also, the first failure fails the whole function
     *
     * A DB also cannot have unlimited connections, how do we batch for
     * 20 connections max?
     */
    await Promise.all(this.items.map((item) => this.writeToDb(item)));

    return this.items;
  }

  async writeToDb(item: Item) {
    await simulateIo(this.workload.ioMs);
  }
}
