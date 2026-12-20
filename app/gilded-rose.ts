import { handlerMap } from "./handlers";
import { Item, itemToCategory } from "./item";

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      const handler = handlerMap[itemToCategory(item)];
      handler(item);
    }

    return this.items;
  }
}
