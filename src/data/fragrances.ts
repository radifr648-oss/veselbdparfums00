import type {
  BottlePriceOption,
  FragranceCollection,
  FragranceItem,
} from '../types/fragrance';

export const BOTTLE_PRICING: readonly BottlePriceOption[] = [
  {
    sizeMl: 30,
    label: '30 ml',
    priceBdt: 1000,
    note: 'Voyage flacon for daily carry and first discovery across all three collections.',
  },
  {
    sizeMl: 50,
    label: '50 ml',
    priceBdt: 1550,
    note: 'Signature house bottle crafted for lasting presence across all three collections.',
  },
] as const;

export const COLLECTIONS: readonly FragranceCollection[] = [
  {
    id: 'azure-blue-sea',
    name: 'Azure Blue Sea',
    codePrefix: 'CB',
    codeName: 'Code Blue',
    audience: 'Masculine family',
    profileLabel: 'Fresh · Citrusy · Fruity · Musky',
    accords: ['Fresh', 'Citrusy', 'Fruity', 'Musky'],
    occasion: 'Daylight, open air, and quiet composure',
    poeticLine: 'Salt-bright horizon over pale morning swells.',
    description:
      'A crisp maritime lineage shaped around luminous citrus, open fruit, and clean musk — bottled under the sequential CB / Code Blue archive.',
    theme: {
      surfaceClass: 'bg-[#EDF5F8]',
      washClass: 'bg-[#DCEBF2]',
      borderClass: 'border-[#C3DAE5]',
      inkClass: 'text-[#2C5368]',
      accentBgClass: 'bg-[#2C5368]',
      accentTextClass: 'text-[#FBF8F3]',
      swatchHex: '#B9D4E1',
      washHex: '#DCEBF2',
    },
  },
  {
    id: 'marielle',
    name: 'Marielle',
    codePrefix: 'CP',
    codeName: 'Code Pink',
    audience: 'Feminine family',
    profileLabel: 'Fresh · Fruity · Floral · Sweet',
    accords: ['Fresh', 'Fruity', 'Floral', 'Sweet'],
    occasion: 'Soft mornings, gatherings, and effortless grace',
    poeticLine: 'Delicate petals carried inward on warm coastal wind.',
    description:
      'An airy floral composition balancing fresh orchard fruit with tender sweetness — catalogued under the sequential CP / Code Pink archive.',
    theme: {
      surfaceClass: 'bg-[#FAF0F1]',
      washClass: 'bg-[#F3DFE2]',
      borderClass: 'border-[#E5C6CC]',
      inkClass: 'text-[#723D4B]',
      accentBgClass: 'bg-[#723D4B]',
      accentTextClass: 'text-[#FBF8F3]',
      swatchHex: '#E8C4CB',
      washHex: '#F3DFE2',
    },
  },
  {
    id: 'ember-tide',
    name: 'Ember Tide',
    codePrefix: 'CO',
    codeName: 'Code Orange',
    audience: 'Unisex family',
    profileLabel: 'Coffee · Vanilla · Oud · Amber · Chocolate',
    accords: ['Coffee', 'Vanilla', 'Oud', 'Amber', 'Chocolate'],
    occasion: 'Parties, date nights, and special occasions',
    poeticLine: 'Lantern warmth drifting along amber water at dusk.',
    description:
      'Warm, textured compositions inspired by coffee, vanilla, oud, amber, and chocolate nuances — preserved under the sequential CO / Code Orange archive.',
    theme: {
      surfaceClass: 'bg-[#FAF1E7]',
      washClass: 'bg-[#F2DFCB]',
      borderClass: 'border-[#E4C3A3]',
      inkClass: 'text-[#7A4424]',
      accentBgClass: 'bg-[#7A4424]',
      accentTextClass: 'text-[#FBF8F3]',
      swatchHex: '#E6C3A4',
      washHex: '#F2DFCB',
    },
  },
] as const;

/**
 * To introduce a new fragrance code, append an object below using the next
 * sequential code for its collection (e.g., CB-02, CP-02, or CO-02).
 */
export const FRAGRANCES: readonly FragranceItem[] = [
  {
    code: 'CB-01',
    sequence: 1,
    name: 'Wild Current',
    collectionId: 'azure-blue-sea',
    familyLabel: 'Male · Azure Blue Sea',
    character: 'Fresh, citrusy, fruity, and musky',
    inspirationStyle: 'Designer, niche & Middle Eastern inspired lineage',
    summary:
      'The inaugural chart in Code Blue — luminous citrus and crisp fruity brightness settling into a clean, musky trail.',
    accords: ['Fresh', 'Citrusy', 'Fruity', 'Musky'],
    occasion: 'Everyday wear, warm weather, and crisp daylight hours',
  },
  {
    code: 'CP-01',
    sequence: 1,
    name: 'Summer Kiss',
    collectionId: 'marielle',
    familyLabel: 'Female · Marielle',
    character: 'Fresh, fruity, floral, and sweet',
    inspirationStyle: 'Designer, niche & Middle Eastern inspired lineage',
    summary:
      'The opening composition of Code Pink — radiant fruit and soft blooming florals softened by a delicate sweet finish.',
    accords: ['Fresh', 'Fruity', 'Floral', 'Sweet'],
    occasion: 'Daytime poise, sunlit gatherings, and warm evenings',
  },
  {
    code: 'CO-01',
    sequence: 1,
    name: 'Midnight Ember',
    collectionId: 'ember-tide',
    familyLabel: 'Unisex · Ember Tide',
    character: 'Coffee, vanilla, oud, amber, and chocolate',
    inspirationStyle: 'Designer, niche & Middle Eastern inspired lineage',
    summary:
      'The first passage of Code Orange — a rich warm interplay shaped around coffee, vanilla, oud, amber, and chocolate-inspired depth.',
    accords: ['Coffee', 'Vanilla', 'Oud', 'Amber', 'Chocolate'],
    occasion: 'Parties, date nights, and special occasions',
  },
] as const;
