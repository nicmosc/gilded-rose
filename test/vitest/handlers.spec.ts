import {
  updateAgedBrieQuality,
  updateBackstagePassesQuality,
  updateStandardQuality,
  updateSulfurasQuality,
} from "@/handlers";
import { Item } from "@/item";

describe("handlers", () => {
  describe("updateStandardQuality", () => {
    it("should lower sellIn by 1", () => {
      const item = new Item("foo", 10, 20);
      updateStandardQuality(item);
      expect(item.sellIn).toBe(9);
    });

    it("should keep lowering sellIn below 0 once the sell-by date has passed", () => {
      const item = new Item("foo", -1, 20);
      updateStandardQuality(item);
      expect(item.sellIn).toBe(-2);
    });

    it("should lower quality by 1 before the sell-by date", () => {
      const item = new Item("foo", 10, 20);
      updateStandardQuality(item);
      expect(item.quality).toBe(19);
    });

    it("should lower quality by 2 once the sell-by date has passed", () => {
      const item = new Item("foo", -1, 20);
      updateStandardQuality(item);
      expect(item.quality).toBe(18);
    });

    it("should lower quality by 2 on the sell-by day (sellIn 0)", () => {
      const item = new Item("foo", 0, 20);
      updateStandardQuality(item);
      expect(item.quality).toBe(18);
    });

    it("should never lower quality below 0", () => {
      const item = new Item("foo", 10, 0);
      updateStandardQuality(item);
      expect(item.quality).toBe(0);
    });

    it("should never lower quality below 0 when degrading twice as fast", () => {
      const item = new Item("foo", 0, 1);
      updateStandardQuality(item);
      expect(item.quality).toBe(0);
    });

    it("should degrade twice as fast when conjured", () => {
      const item = new Item("conjured foo", 10, 4);
      updateStandardQuality(item);
      expect(item.quality).toBe(2);
    });

    it("should degrade twice as fast when conjured and past sellby", () => {
      const item = new Item("conjured foo", -2, 4);
      updateStandardQuality(item);
      expect(item.quality).toBe(0);
    });
  });

  describe("updateAgedBrieQuality", () => {
    it("should lower sellIn by 1", () => {
      const item = new Item("Aged Brie", 10, 20);
      updateAgedBrieQuality(item);
      expect(item.sellIn).toBe(9);
    });

    it("should raise quality by 1 before the sell-by date", () => {
      const item = new Item("Aged Brie", 10, 20);
      updateAgedBrieQuality(item);
      expect(item.quality).toBe(21);
    });

    it("should raise quality by 2 once the sell-by date has passed", () => {
      const item = new Item("Aged Brie", -1, 20);
      updateAgedBrieQuality(item);
      expect(item.quality).toBe(22);
    });

    it("should raise quality by 2 on the sell-by day (sellIn 0)", () => {
      const item = new Item("Aged Brie", 0, 20);
      updateAgedBrieQuality(item);
      expect(item.quality).toBe(22);
    });

    it("should never raise quality above 50", () => {
      const item = new Item("Aged Brie", 10, 50);
      updateAgedBrieQuality(item);
      expect(item.quality).toBe(50);
    });

    it("should never raise quality above 50 when increasing twice as fast", () => {
      const item = new Item("Aged Brie", 0, 49);
      updateAgedBrieQuality(item);
      expect(item.quality).toBe(50);
    });

    it("should ignore the conjured modifier", () => {
      const item = new Item("Conjured Aged Brie", 10, 20);
      updateAgedBrieQuality(item);
      expect(item.quality).toBe(21);
    });
  });

  describe("updateSulfurasQuality", () => {
    it("should never change quality or sellIn", () => {
      const item = new Item("Sulfuras, Hand of Ragnaros", 10, 80);
      updateSulfurasQuality(item);
      expect(item.quality).toBe(80);
      expect(item.sellIn).toBe(10);
    });

    it("should never change quality or sellIn past the sell-by date", () => {
      const item = new Item("Sulfuras, Hand of Ragnaros", -1, 80);
      updateSulfurasQuality(item);
      expect(item.quality).toBe(80);
      expect(item.sellIn).toBe(-1);
    });
  });

  describe("updateBackstagePassesQuality", () => {
    const name = "Backstage passes to a TAFKAL80ETC concert";

    it("should lower sellIn by 1", () => {
      const item = new Item(name, 15, 20);
      updateBackstagePassesQuality(item);
      expect(item.sellIn).toBe(14);
    });

    it("should raise quality by 1 when the concert is more than 10 days away", () => {
      const item = new Item(name, 11, 20);
      updateBackstagePassesQuality(item);
      expect(item.quality).toBe(21);
    });

    it("should raise quality by 2 when the concert is 10 days away", () => {
      const item = new Item(name, 10, 20);
      updateBackstagePassesQuality(item);
      expect(item.quality).toBe(22);
    });

    it("should raise quality by 2 when the concert is 6 days away", () => {
      const item = new Item(name, 6, 20);
      updateBackstagePassesQuality(item);
      expect(item.quality).toBe(22);
    });

    it("should raise quality by 3 when the concert is 5 days away", () => {
      const item = new Item(name, 5, 20);
      updateBackstagePassesQuality(item);
      expect(item.quality).toBe(23);
    });

    it("should raise quality by 3 on the day before the concert", () => {
      const item = new Item(name, 1, 20);
      updateBackstagePassesQuality(item);
      expect(item.quality).toBe(23);
    });

    it("should drop quality to 0 after the concert (sellIn 0)", () => {
      const item = new Item(name, 0, 20);
      updateBackstagePassesQuality(item);
      expect(item.quality).toBe(0);
    });

    it("should never raise quality above 50", () => {
      const item = new Item(name, 5, 49);
      updateBackstagePassesQuality(item);
      expect(item.quality).toBe(50);
    });

    it("should ignore the conjured modifier", () => {
      const item = new Item(`Conjured ${name}`, 10, 20);
      updateBackstagePassesQuality(item);
      expect(item.quality).toBe(22);
    });
  });
});
