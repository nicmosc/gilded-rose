import { Item } from "../app/item";

// The golden master's names, so every category and the Conjured modifier show up.
const NAMES = [
  "+5 Dexterity Vest",
  "Elixir of the Mongoose",
  "Aged Brie",
  "Sulfuras, Hand of Ragnaros",
  "Backstage passes to a TAFKAL80ETC concert",
  "Conjured Mana Cake",
];

/** Seeded PRNG (mulberry32): the same seed always yields the same inventory. */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A reproducible inventory of `count` items with valid starting values. */
export function generateItems(count: number, seed: number): Item[] {
  const random = createRandom(seed);
  const randomInt = (min: number, max: number) =>
    min + Math.floor(random() * (max - min + 1));

  return Array.from({ length: count }, () => {
    const name = NAMES[randomInt(0, NAMES.length - 1)];
    const sellIn = randomInt(-5, 30);
    const quality = name.startsWith("Sulfuras") ? 80 : randomInt(0, 50);
    return new Item(name, sellIn, quality);
  });
}
