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

export type ItemConfig = {
  modifier: ItemModifier;
};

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
 * the category from the name. We normalize to lowercase strings
 */
export function itemToCategory(item: Item): ItemCategory {
  if (
    item.name
      .toLocaleLowerCase()
      .includes(ItemCategory.AGED_BRIE.toLocaleLowerCase())
  ) {
    return ItemCategory.AGED_BRIE;
  }
  if (
    item.name
      .toLocaleLowerCase()
      .includes(ItemCategory.SULFURAS.toLocaleLowerCase())
  ) {
    return ItemCategory.SULFURAS;
  }
  if (
    item.name
      .toLocaleLowerCase()
      .includes(ItemCategory.BACKSTAGE_PASSES.toLocaleLowerCase())
  ) {
    return ItemCategory.BACKSTAGE_PASSES;
  }
  return ItemCategory.STANDARD;
}

/**
 * Again, we can infer the modifier from the name of the item
 * which cannot be changed. We still check this by simple
 * word inclusion
 */
export function itemToModifier(item: Item): ItemModifier {
  if (
    item.name
      .toLocaleLowerCase()
      .includes(ItemModifier.CONJURED.toLocaleLowerCase())
  ) {
    return ItemModifier.CONJURED;
  }
  return ItemModifier.STANDARD;
}
