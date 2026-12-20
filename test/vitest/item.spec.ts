import { Item, ItemCategory, ItemModifier, itemToCategory, itemToModifier } from "@/item";

describe("item", () => {
  describe("itemToCategory", () => {
    it.each([
      ["Aged Brie", ItemCategory.AGED_BRIE],
      ["Sulfuras, Hand of Ragnaros", ItemCategory.SULFURAS],
      ["Backstage passes to a TAFKAL80ETC concert", ItemCategory.BACKSTAGE_PASSES],
      ["+5 Dexterity Vest", ItemCategory.STANDARD],
      ["Elixir of the Mongoose", ItemCategory.STANDARD],
    ])("should classify %s as %s", (name, expected) => {
      expect(itemToCategory(new Item(name, 10, 20))).toBe(expected);
    });

    it("should ignore case", () => {
      expect(itemToCategory(new Item("aged brie", 10, 20))).toBe(ItemCategory.AGED_BRIE);
    });

    it("should match the category anywhere in the name", () => {
      expect(itemToCategory(new Item("Backstage passes to another concert", 10, 20))).toBe(
        ItemCategory.BACKSTAGE_PASSES,
      );
    });

    it("should classify a conjured item without a special category as standard", () => {
      expect(itemToCategory(new Item("Conjured Mana Cake", 10, 20))).toBe(ItemCategory.STANDARD);
    });

    it("should keep the category of a conjured special item", () => {
      expect(itemToCategory(new Item("Conjured Aged Brie", 10, 20))).toBe(ItemCategory.AGED_BRIE);
    });
  });

  describe("itemToModifier", () => {
    it.each([
      ["Conjured Mana Cake", ItemModifier.CONJURED],
      ["Conjured Aged Brie", ItemModifier.CONJURED],
      ["Mana Cake", ItemModifier.STANDARD],
      ["Aged Brie", ItemModifier.STANDARD],
    ])("should give %s the %s modifier", (name, expected) => {
      expect(itemToModifier(new Item(name, 10, 20))).toBe(expected);
    });

    it("should ignore case", () => {
      expect(itemToModifier(new Item("conjured mana cake", 10, 20))).toBe(ItemModifier.CONJURED);
    });
  });
});
