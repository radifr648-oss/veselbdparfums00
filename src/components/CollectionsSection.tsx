import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  COLLECTION_GALLERY,
  COLLECTION_IMAGE_BG,
  COLLECTION_IMAGE_FIT,
  COLLECTION_MEDIA,
} from '../assets/media';
import { COLLECTIONS, FRAGRANCES } from '../data/fragrances';
import type { CollectionId } from '../types/fragrance';
import { getFragrancesByCollection } from '../utils/catalog';
import { ArtFrame } from './ArtFrame';

interface CollectionsSectionProps {
  onSelectCollection: (collectionId: CollectionId) => void;
}

export function CollectionsSection({
  onSelectCollection,
}: CollectionsSectionProps) {
  const [activeSlide, setActiveSlide] = useState<
    Partial<Record<CollectionId, number>>
  >({});

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="oil-sky-canvas border-b border-[#DED5C7] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.16em] text-[#746B60]">
              Chapter I · The Three Collections
            </p>
            <h2
              id="collections-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] text-[#1F1D1A]"
            >
              Three pastel horizons, each holding its own olfactory temperament.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-[1.65] text-[#5C554C]">
            Every VESEL composition lives inside one of three parent families,
            catalogued by colour code so future voyages join in clear sequence.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {COLLECTIONS.map((collection) => {
            const items = getFragrancesByCollection(collection.id, FRAGRANCES);
            const gallery = COLLECTION_GALLERY[collection.id];
            const slideIndex = activeSlide[collection.id] ?? 0;
            const currentSlide = gallery?.[slideIndex];
            const displaySrc = currentSlide
              ? currentSlide.src
              : COLLECTION_MEDIA[collection.id];
            const displayAlt = currentSlide
              ? currentSlide.alt
              : `${collection.name} perfume flacon resting on natural stone against a pastel watercolour wash`;
            const imageFit = COLLECTION_IMAGE_FIT[collection.id];
            const imageBg = currentSlide
              ? currentSlide.bgClass
              : COLLECTION_IMAGE_BG[collection.id];

            return (
              <article
                key={collection.id}
                className={`group flex h-full flex-col border ${collection.theme.borderClass} ${collection.theme.surfaceClass} transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden border-b border-black/5 ${imageBg}`}
                >
                  <ArtFrame
                    src={displaySrc}
                    alt={displayAlt}
                    fallbackTitle={collection.name}
                    fallbackBgClass={imageBg}
                    objectFit={imageFit}
                    className={`h-full w-full ${gallery && gallery.length > 1 ? 'pb-9' : ''}`}
                    imgClassName={
                      currentSlide?.id === 'artwork'
                        ? 'pt-2 px-2 transition-transform duration-500 ease-out group-hover:scale-[1.02]'
                        : imageFit === 'contain'
                          ? 'transition-transform duration-500 ease-out group-hover:scale-[1.02]'
                          : 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                    }
                  />
                  {gallery && gallery.length > 1 && (
                    <div
                      role="group"
                      aria-label={`${collection.name} gallery views`}
                      className="absolute inset-x-0 bottom-0 flex h-9 items-center justify-center gap-1 border-t border-black/5 bg-white/90 px-3 backdrop-blur-[2px]"
                    >
                      {gallery.map((slide, idx) => {
                        const selected = idx === slideIndex;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setActiveSlide((prev) => ({
                                ...prev,
                                [collection.id]: idx,
                              }))
                            }
                            className={`rounded-sm px-2.5 py-0.5 text-[11px] font-medium tracking-[0.04em] transition-colors ${
                              selected
                                ? `${collection.theme.accentBgClass} ${collection.theme.accentTextClass}`
                                : 'text-[#4E473F] hover:bg-black/5 hover:text-[#1F1D1A]'
                            }`}
                          >
                            {slide.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between gap-3 text-[12px] text-[#5C554C]">
                    <span className={`font-mono font-medium ${collection.theme.inkClass}`}>
                      {collection.codePrefix} · {collection.codeName}
                    </span>
                    <span aria-hidden="true" className="text-[#B8AE9F]">
                      /
                    </span>
                    <span>{collection.audience}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-[30px] font-medium leading-[1.12] text-[#1F1D1A]">
                    {collection.name}
                  </h3>

                  <p className={`mt-2 font-serif text-[17px] italic ${collection.theme.inkClass}`}>
                    {collection.poeticLine}
                  </p>

                  <p className="mt-4 text-[14px] leading-[1.7] text-[#4A433B]">
                    {collection.description}
                  </p>

                  <div className="mt-5 border-t border-black/10 pt-4 text-[13px] text-[#4A433B]">
                    <span className="font-medium text-[#1F1D1A]">Profile: </span>
                    {collection.profileLabel}
                  </div>

                  <div className="mt-2 text-[13px] text-[#5C554C]">
                    <span className="font-medium text-[#1F1D1A]">Occasion: </span>
                    {collection.occasion}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t border-black/10 pt-5">
                      <span className="text-[12px] font-mono text-[#5C554C] tabular-nums">
                        {items.length} {items.length === 1 ? 'edition' : 'editions'} charted
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectCollection(collection.id)}
                        className={`inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap transition-opacity hover:opacity-75 ${collection.theme.inkClass}`}
                      >
                        <span>View {collection.codePrefix} Codes</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
