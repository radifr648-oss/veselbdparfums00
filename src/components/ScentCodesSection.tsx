import { COLLECTION_GALLERY } from '../assets/media';
import { COLLECTIONS, FRAGRANCES } from '../data/fragrances';
import type { CollectionId, FragranceItem } from '../types/fragrance';
import {
  getCollectionById,
  getFragrancesByCollection,
  getNextSequentialCode,
} from '../utils/catalog';
import { ArtFrame } from './ArtFrame';
import { ProductCard } from './ProductCard';

interface ScentCodesSectionProps {
  activeCollection: CollectionId | 'all';
  onChangeCollection: (value: CollectionId | 'all') => void;
  onInspectFragrance: (fragrance: FragranceItem) => void;
  onEnquireFragrance: (fragrance: FragranceItem) => void;
}

export function ScentCodesSection({
  activeCollection,
  onChangeCollection,
  onInspectFragrance,
  onEnquireFragrance,
}: ScentCodesSectionProps) {
  const visibleFragrances = getFragrancesByCollection(
    activeCollection,
    FRAGRANCES,
  );
  const selectedCollectionObj =
    activeCollection === 'all'
      ? null
      : getCollectionById(activeCollection, COLLECTIONS);
  const activeGallery =
    activeCollection === 'all' ? undefined : COLLECTION_GALLERY[activeCollection];

  return (
    <section
      id="scent-codes"
      aria-labelledby="scent-codes-heading"
      className="oil-sky-horizon border-b border-[#DED5C7] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.16em] text-[#746B60]">
              Chapter III · Fragrance Architecture &amp; Coding System
            </p>
            <h2
              id="scent-codes-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] text-[#1F1D1A]"
            >
              Every bottle carries a sequential code inside its colour lineage.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-[#5C554C]">
              Rather than replacing editions, each parent collection grows
              chronologically — adding numbered codes as new compositions join
              the archive.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter fragrances by collection code"
            className="flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-1 rounded-sm border border-[#DED5C7] bg-[#F5EFE6] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCollection === 'all'}
              onClick={() => onChangeCollection('all')}
              className={`min-h-[38px] rounded-sm px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeCollection === 'all'
                  ? 'bg-[#1F1D1A] text-[#FBF8F3]'
                  : 'text-[#4E473F] hover:text-[#1F1D1A]'
              }`}
            >
              All Codes
            </button>

            {COLLECTIONS.map((collection) => {
              const selected = activeCollection === collection.id;
              return (
                <button
                  key={collection.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onChangeCollection(collection.id)}
                  className={`min-h-[38px] rounded-sm px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? `${collection.theme.accentBgClass} ${collection.theme.accentTextClass}`
                      : 'text-[#4E473F] hover:text-[#1F1D1A]'
                  }`}
                >
                  {collection.codePrefix} · {collection.codeName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-[#DED5C7] border border-[#DED5C7] bg-[#F5EFE6]/55 md:grid-cols-3 md:divide-x md:divide-y-0">
          {COLLECTIONS.map((collection) => {
            const entries = getFragrancesByCollection(collection.id, FRAGRANCES);
            const nextCode = getNextSequentialCode(collection, FRAGRANCES);
            return (
              <div key={collection.id} className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[13px] font-medium ${collection.theme.inkClass}`}
                  >
                    {collection.codePrefix} / {collection.codeName}
                  </span>
                  <span
                    className="h-3 w-8 border border-black/10"
                    style={{ backgroundColor: collection.theme.washHex }}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 font-serif text-[24px] text-[#1F1D1A]">
                  {collection.name}
                </p>
                <p className="mt-3 text-[13px] leading-[1.6] text-[#4A433B]">
                  <span className="font-medium text-[#1F1D1A]">Current: </span>
                  {entries.map((entry) => `${entry.name} (${entry.code})`).join(', ')}
                </p>
                <p className="mt-1.5 text-[12px] font-mono text-[#746B60] tabular-nums">
                  Next in sequence: {nextCode} (forthcoming)
                </p>
              </div>
            );
          })}
        </div>

        {selectedCollectionObj && activeGallery && activeGallery.length > 0 && (
          <div
            data-testid="collection-edition-gallery"
            className={`mt-10 border ${selectedCollectionObj.theme.borderClass} ${selectedCollectionObj.theme.surfaceClass} p-6 sm:p-8`}
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p
                  className={`font-mono text-[12px] font-medium tracking-[0.08em] ${selectedCollectionObj.theme.inkClass}`}
                >
                  {selectedCollectionObj.codePrefix} ·{' '}
                  {selectedCollectionObj.codeName} Presentation
                </p>
                <h3 className="mt-1 font-serif text-[28px] font-medium leading-[1.15] text-[#1F1D1A]">
                  {selectedCollectionObj.name} — Bottle, White Box &amp; Artwork
                </h3>
              </div>
              <p className="text-[13px] text-[#5C554C]">
                Official flacon, presentation packaging, and watercolour plate
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {activeGallery.map((item, idx) => (
                <figure
                  key={item.id}
                  className={`flex flex-col border ${selectedCollectionObj.theme.borderClass} bg-white`}
                >
                  <ArtFrame
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={`${selectedCollectionObj.name} — ${item.label}`}
                    fallbackBgClass={item.bgClass}
                    objectFit="contain"
                    className="aspect-[4/3] w-full border-b border-black/5"
                    imgClassName={item.id === 'artwork' ? 'p-3' : 'p-0'}
                  />
                  <figcaption className="flex flex-col gap-0.5 px-4 py-3.5">
                    <span
                      className={`font-mono text-[11px] font-medium tracking-[0.08em] ${selectedCollectionObj.theme.inkClass}`}
                    >
                      0{idx + 1} · {item.label}
                    </span>
                    <span className="text-[13px] text-[#4A433B]">
                      {item.caption}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        <div
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          data-testid="fragrance-grid"
        >
          {visibleFragrances.map((fragrance) => {
            const collection = getCollectionById(
              fragrance.collectionId,
              COLLECTIONS,
            );
            if (!collection) return null;
            return (
              <ProductCard
                key={fragrance.code}
                fragrance={fragrance}
                collection={collection}
                onInspect={onInspectFragrance}
                onEnquire={onEnquireFragrance}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
