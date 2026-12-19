export enum ItemCategory {
  STANDARD = "Standard",
  AGED_BRIE = "Aged Brie",
  SULFURAS = "Sulfuras",
  BACKSTAGE_PASSES = "Backstage passes",
}

export enum ItemModifier {
  STANDARD = "Standard",
  CONJURED = "Conjured",
}

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

/**
 * The Item is legacy and cannot be changed, but we can infer
 * the category from the name
 * Known exception is Conjured, which is a "modifier"
 */
export function itemToCategory(item: Item): ItemCategory {
  if (item.name.includes(ItemCategory.AGED_BRIE)) {
    return ItemCategory.AGED_BRIE;
  }
  if (item.name.includes(ItemCategory.SULFURAS)) {
    return ItemCategory.SULFURAS;
  }
  if (item.name.includes(ItemCategory.BACKSTAGE_PASSES)) {
    return ItemCategory.BACKSTAGE_PASSES;
  }
  return ItemCategory.STANDARD;
}

export function itemToModifier(item: Item): ItemModifier {
  if (item.name.includes(ItemModifier.CONJURED)) {
    return ItemModifier.CONJURED;
  }
  return ItemModifier.STANDARD;
}
