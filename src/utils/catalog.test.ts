import test from 'node:test';
import assert from 'node:assert/strict';
import { COLLECTIONS, FRAGRANCES } from '../data/fragrances';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatBdtPrice,
  getBottlePrice,
  getCollectionById,
  getFragranceByCode,
  getFragrancesByCollection,
  getNextSequentialCode,
  sanitizePhoneDigits,
} from './catalog';

test('contains only the three active launch fragrance codes', () => {
  const codes = FRAGRANCES.map((item) => item.code);
  assert.deepEqual(codes, ['CB-01', 'CP-01', 'CO-01']);
  assert.deepEqual(
    FRAGRANCES.map((item) => item.name),
    ['Wild Current', 'Summer Kiss', 'Midnight Ember'],
  );
});

test('filters fragrances accurately by collection id', () => {
  assert.equal(getFragrancesByCollection('all').length, 3);
  assert.equal(getFragrancesByCollection('azure-blue-sea').length, 1);
  assert.equal(getFragrancesByCollection('marielle').length, 1);
  assert.equal(getFragrancesByCollection('ember-tide').length, 1);
});

test('projects CB-02, CP-02, and CO-02 as the next forthcoming codes', () => {
  const azure = getCollectionById('azure-blue-sea', COLLECTIONS)!;
  const marielle = getCollectionById('marielle', COLLECTIONS)!;
  const ember = getCollectionById('ember-tide', COLLECTIONS)!;

  assert.equal(getNextSequentialCode(azure, FRAGRANCES), 'CB-02');
  assert.equal(getNextSequentialCode(marielle, FRAGRANCES), 'CP-02');
  assert.equal(getNextSequentialCode(ember, FRAGRANCES), 'CO-02');
});

test('formats and resolves 30 ml and 50 ml BDT pricing identically across collections', () => {
  assert.equal(getBottlePrice(30).priceBdt, 1000);
  assert.equal(getBottlePrice(50).priceBdt, 1550);
  assert.equal(formatBdtPrice(1000), 'BDT 1,000');
  assert.equal(formatBdtPrice(1550), 'BDT 1,550');
});

test('builds WhatsApp enquiry message and supports official page link or phone digits', () => {
  const fragrance = getFragranceByCode('co-01')!;
  const collection = getCollectionById(fragrance.collectionId)!;
  const msg = buildWhatsAppMessage({
    fragrance,
    collection,
    sizeMl: 50,
    customerName: 'Ariana',
    note: 'Dhaka delivery',
  });

  assert.match(msg, /Midnight Ember \(CO-01\)/);
  assert.match(msg, /Ember Tide \(CO \/ Code Orange\)/);
  assert.match(msg, /50 ml/);
  assert.match(msg, /BDT 1,550/);
  assert.match(msg, /Name: Ariana/);
  assert.match(msg, /Note: Dhaka delivery/);

  assert.equal(sanitizePhoneDigits('+880 1711-000000'), '8801711000000');

  const pageUrl = buildWhatsAppUrl(
    { fragrance, collection, sizeMl: 50 },
    'https://wa.me/message/LLPXHCYTQUKFH1',
  );
  assert.equal(pageUrl, 'https://wa.me/message/LLPXHCYTQUKFH1');

  const universalUrl = buildWhatsAppUrl({ fragrance, collection, sizeMl: 30 }, '');
  assert.ok(universalUrl.startsWith('https://wa.me/?text='));

  const directUrl = buildWhatsAppUrl(
    { fragrance, collection, sizeMl: 50 },
    '+880 1700-000000',
  );
  assert.ok(directUrl.startsWith('https://wa.me/8801700000000?text='));
});
