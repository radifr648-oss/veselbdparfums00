import { BOTTLE_PRICING, COLLECTIONS, FRAGRANCES } from '../data/fragrances';
import type {
  BottlePriceOption,
  BottleSizeMl,
  CollectionId,
  FragranceCollection,
  FragranceItem,
  WhatsAppEnquiryInput,
} from '../types/fragrance';

export function getCollectionById(
  id: CollectionId,
  collections: readonly FragranceCollection[] = COLLECTIONS,
): FragranceCollection | undefined {
  return collections.find((collection) => collection.id === id);
}

export function getFragrancesByCollection(
  collectionId: CollectionId | 'all',
  fragrances: readonly FragranceItem[] = FRAGRANCES,
): FragranceItem[] {
  if (collectionId === 'all') {
    return [...fragrances];
  }
  return fragrances.filter((item) => item.collectionId === collectionId);
}

export function getFragranceByCode(
  code: string,
  fragrances: readonly FragranceItem[] = FRAGRANCES,
): FragranceItem | undefined {
  const normalized = code.trim().toUpperCase();
  return fragrances.find((item) => item.code.toUpperCase() === normalized);
}

export function getBottlePrice(
  sizeMl: BottleSizeMl,
  pricing: readonly BottlePriceOption[] = BOTTLE_PRICING,
): BottlePriceOption {
  const found = pricing.find((option) => option.sizeMl === sizeMl);
  if (!found) {
    throw new Error(`Unsupported bottle size: ${sizeMl} ml`);
  }
  return found;
}

export function formatBdtPrice(amount: number): string {
  return `BDT ${amount.toLocaleString('en-US')}`;
}

export function getNextSequentialCode(
  collection: FragranceCollection,
  fragrances: readonly FragranceItem[] = FRAGRANCES,
): string {
  const matching = fragrances.filter(
    (item) => item.collectionId === collection.id,
  );
  const highestSequence = matching.reduce(
    (max, item) => Math.max(max, item.sequence),
    0,
  );
  const nextNumber = String(highestSequence + 1).padStart(2, '0');
  return `${collection.codePrefix}-${nextNumber}`;
}

export function sanitizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/\D/g, '');
}

export function buildWhatsAppMessage(input: WhatsAppEnquiryInput): string {
  const priceOption = getBottlePrice(input.sizeMl);
  const lines = [
    'Hello VESEL PARFUMS BD,',
    '',
    `I would like to enquire about ${input.fragrance.name} (${input.fragrance.code}).`,
    `Collection: ${input.collection.name} (${input.collection.codePrefix} / ${input.collection.codeName})`,
    `Size: ${priceOption.label}`,
    `Price: ${formatBdtPrice(priceOption.priceBdt)}`,
  ];

  const trimmedName = input.customerName?.trim();
  if (trimmedName) {
    lines.push(`Name: ${trimmedName}`);
  }

  const trimmedNote = input.note?.trim();
  if (trimmedNote) {
    lines.push(`Note: ${trimmedNote}`);
  }

  lines.push('', 'Please share availability and order details.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(
  input: WhatsAppEnquiryInput,
  rawWhatsappTarget: string,
): string {
  const trimmed = rawWhatsappTarget.trim();
  if (trimmed.startsWith('https://')) {
    return trimmed;
  }
  const digits = sanitizePhoneDigits(trimmed);
  const message = encodeURIComponent(buildWhatsAppMessage(input));
  return digits
    ? `https://wa.me/${digits}?text=${message}`
    : `https://wa.me/?text=${message}`;
}
