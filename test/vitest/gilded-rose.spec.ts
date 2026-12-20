import { GildedRose } from "@/gilded-rose";
import { Item } from "@/item";

describe("GildedRose", () => {
  describe("updateQuality", () => {
    it("should return the same items it was given", () => {
      const items = [new Item("foo", 10, 20)];
      const gildedRose = new GildedRose(items);

      expect(gildedRose.updateQuality()).toBe(items);
    });

    it("should handle an empty inventory", () => {
      const gildedRose = new GildedRose();

      expect(gildedRose.updateQuality()).toEqual([]);
    });

    it("should update every item", () => {
      const gildedRose = new GildedRose([
        new Item("foo", 10, 20),
        new Item("bar", 5, 7),
      ]);

      expect(gildedRose.updateQuality()).toEqual([
        new Item("foo", 9, 19),
        new Item("bar", 4, 6),
      ]);
    });

    it("should apply the rules of each item's category", () => {
      const gildedRose = new GildedRose([
        new Item("+5 Dexterity Vest", 10, 20),
        new Item("Aged Brie", 10, 20),
        new Item("Sulfuras, Hand of Ragnaros", 10, 80),
        new Item("Backstage passes to a TAFKAL80ETC concert", 10, 20),
      ]);

      expect(gildedRose.updateQuality()).toEqual([
        new Item("+5 Dexterity Vest", 9, 19),
        new Item("Aged Brie", 9, 21),
        new Item("Sulfuras, Hand of Ragnaros", 10, 80),
        new Item("Backstage passes to a TAFKAL80ETC concert", 9, 22),
      ]);
    });

    it("should degrade conjured items twice as fast", () => {
      const gildedRose = new GildedRose([
        new Item("Conjured Mana Cake", 10, 20),
      ]);

      expect(gildedRose.updateQuality()).toEqual([
        new Item("Conjured Mana Cake", 9, 18),
      ]);
    });
  });
});
