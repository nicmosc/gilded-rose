import {
  Item,
  ItemCategory,
  ItemConfig,
  ItemModifier,
  itemToModifier,
} from "./item";

export type HandlerFunction = (item: Item) => void;

const QUALITY_DELTA_CONSTANT = 1;
const MAX_QUALITY = 50;
const MIN_QUALITY = 0;

function isConjured(modifier: ItemModifier): boolean {
  return modifier === ItemModifier.CONJURED;
}

function getQualityDelta(modifier?: ItemModifier): number {
  return modifier != null && isConjured(modifier)
    ? QUALITY_DELTA_CONSTANT * 2
    : QUALITY_DELTA_CONSTANT;
}

/**
 * Updates the item in place. Can be conjured (with modifiers)
 */
export const updateStandardQuality: HandlerFunction = (item) => {
  const modifier = itemToModifier(item);
  const qualityDelta = getQualityDelta(modifier);

  if (item.sellIn > 0) {
    item.quality = Math.max(item.quality - qualityDelta, MIN_QUALITY);
  } else {
    item.quality = Math.max(item.quality - qualityDelta * 2, MIN_QUALITY);
  }

  item.sellIn = item.sellIn - 1;
};
/**
 * Aged Brie increases in quality
 */
export const updateAgedBrieQuality: HandlerFunction = (item) => {
  const qualityDelta = getQualityDelta();

  if (item.sellIn > 0) {
    item.quality = Math.min(item.quality + qualityDelta, MAX_QUALITY);
  } else {
    item.quality = Math.min(item.quality + qualityDelta * 2, MAX_QUALITY);
  }

  item.sellIn = item.sellIn - 1;
};

/**
 * "never has to be sold or decreases in Quality"
 * Could be assumed that this item's properties never change, so the handler
 * is just an empty function
 */
export const updateSulfurasQuality: HandlerFunction = (item) => {};

export const updateBackstagePassesQuality: HandlerFunction = (item) => {
  const qualityDelta = getQualityDelta();

  if (item.sellIn > 10) {
    item.quality = Math.min(item.quality + qualityDelta, MAX_QUALITY);
  } else if (item.sellIn > 5) {
    item.quality = Math.min(item.quality + qualityDelta * 2, MAX_QUALITY);
  } else if (item.sellIn > 0) {
    item.quality = Math.min(item.quality + qualityDelta * 3, MAX_QUALITY);
  } else {
    item.quality = 0;
  }

  item.sellIn = item.sellIn - 1;
};

export const handlerMap: Record<ItemCategory, HandlerFunction> = {
  [ItemCategory.STANDARD]: updateStandardQuality,
  [ItemCategory.AGED_BRIE]: updateAgedBrieQuality,
  [ItemCategory.SULFURAS]: updateSulfurasQuality,
  [ItemCategory.BACKSTAGE_PASSES]: updateBackstagePassesQuality,
};
