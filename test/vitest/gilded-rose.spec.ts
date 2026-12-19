import { GildedRose, updateStandardQuality } from "@/gilded-rose";
import { Item } from "@/item";

describe("Gilded Rose", () => {
  describe("updateStandardQuality", () => {
    it("should lower sellIn by 1", () => {
      const item = updateStandardQuality(new Item("foo", 10, 20));
      expect(item.sellIn).toBe(9);
    });

    it("should keep lowering sellIn below 0 once the sell-by date has passed", () => {
      const item = updateStandardQuality(new Item("foo", -1, 20));
      expect(item.sellIn).toBe(-2);
    });

    it("should lower quality by 1 before the sell-by date", () => {
      const item = updateStandardQuality(new Item("foo", 10, 20));
      expect(item.quality).toBe(19);
    });

    it("should lower quality by 2 once the sell-by date has passed", () => {
      const item = updateStandardQuality(new Item("foo", -1, 20));
      expect(item.quality).toBe(18);
    });

    it("should lower quality by 2 on the sell-by day (sellIn 0)", () => {
      const item = updateStandardQuality(new Item("foo", 0, 20));
      expect(item.quality).toBe(18);
    });

    it("should never lower quality below 0", () => {
      const item = updateStandardQuality(new Item("foo", 10, 0));
      expect(item.quality).toBe(0);
    });

    it("should never lower quality below 0 when degrading twice as fast", () => {
      const item = updateStandardQuality(new Item("foo", 0, 1));
      expect(item.quality).toBe(0);
    });
  });
});
