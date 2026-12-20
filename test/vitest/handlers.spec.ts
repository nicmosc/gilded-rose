import { updateStandardQuality } from "@/handlers";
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
});
