import {
  Item,
  ItemCategory,
  ItemConfig,
  ItemModifier,
  itemToModifier,
} from "./item";

export type HandlerFunction = (item: Item) => void;

const QUALITY_DROPOFF_CONSTANT = 1;

function isConjured(modifier: ItemModifier): boolean {
  return modifier === ItemModifier.CONJURED;
}

function getQualitDropoff(modifier?: ItemModifier): number {
  return modifier != null && isConjured(modifier)
    ? QUALITY_DROPOFF_CONSTANT * 2
    : QUALITY_DROPOFF_CONSTANT;
}

/**
 * Updates the item in place
 */
export const updateStandardQuality: HandlerFunction = (item) => {
  const modifier = itemToModifier(item);
  const dropoff = getQualitDropoff(modifier);
  if (item.sellIn > 0) {
    item.quality = Math.max(item.quality - dropoff, 0);
  } else {
    item.quality = Math.max(item.quality - dropoff, 0);
  }

  item.sellIn = item.sellIn - 1;
};

export const updateAgedBrieQuality: HandlerFunction = (item) => {};

export const updateSulfurasQuality: HandlerFunction = (item) => {};

export const updateBackstagePassesQuality: HandlerFunction = (item) => {};

export const handlerMap: Record<ItemCategory, HandlerFunction> = {
  [ItemCategory.STANDARD]: updateStandardQuality,
  [ItemCategory.AGED_BRIE]: updateAgedBrieQuality,
  [ItemCategory.SULFURAS]: updateSulfurasQuality,
  [ItemCategory.BACKSTAGE_PASSES]: updateBackstagePassesQuality,
};
