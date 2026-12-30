export type CollectionId = 'azure-blue-sea' | 'marielle' | 'ember-tide';

export type CollectionCodePrefix = 'CB' | 'CP' | 'CO';

export type BottleSizeMl = 30 | 50;

export interface BottlePriceOption {
  sizeMl: BottleSizeMl;
  label: string;
  priceBdt: number;
  note: string;
}

export interface CollectionTheme {
  surfaceClass: string;
  washClass: string;
  borderClass: string;
  inkClass: string;
  accentBgClass: string;
  accentTextClass: string;
  swatchHex: string;
  washHex: string;
}

export interface FragranceCollection {
  id: CollectionId;
  name: string;
  codePrefix: CollectionCodePrefix;
  codeName: string;
  audience: string;
  profileLabel: string;
  accords: string[];
  occasion: string;
  poeticLine: string;
  description: string;
  theme: CollectionTheme;
}

export interface FragranceItem {
  code: string;
  sequence: number;
  name: string;
  collectionId: CollectionId;
  familyLabel: string;
  character: string;
  inspirationStyle: string;
  summary: string;
  accords: string[];
  occasion: string;
}

export interface SocialLinkItem {
  id: 'instagram' | 'facebook' | 'whatsapp';
  label: string;
  href: string;
  hint: string;
}

export interface WhatsAppEnquiryInput {
  fragrance: FragranceItem;
  collection: FragranceCollection;
  sizeMl: BottleSizeMl;
  customerName?: string;
  note?: string;
}
