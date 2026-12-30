import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import {
  COLLECTION_GALLERY,
  COLLECTION_IMAGE_BG,
  COLLECTION_IMAGE_FIT,
  COLLECTION_MEDIA,
} from '../assets/media';
import { BOTTLE_PRICING } from '../data/fragrances';
import type {
  BottleSizeMl,
  FragranceCollection,
  FragranceItem,
} from '../types/fragrance';
import { formatBdtPrice, getBottlePrice } from '../utils/catalog';
import { ArtFrame } from './ArtFrame';

interface FragranceDetailModalProps {
  fragrance: FragranceItem | null;
  collection: FragranceCollection | null;
  selectedSizeMl: BottleSizeMl;
  onChangeSizeMl: (sizeMl: BottleSizeMl) => void;
  onClose: () => void;
  onProceedToEnquiry: (fragrance: FragranceItem, sizeMl: BottleSizeMl) => void;
}

export function FragranceDetailModal({
  fragrance,
  collection,
  selectedSizeMl,
  onChangeSizeMl,
  onClose,
  onProceedToEnquiry,
}: FragranceDetailModalProps) {
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    setGalleryIndex(0);
  }, [fragrance?.code]);

  useEffect(() => {
    if (!fragrance) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fragrance, onClose]);

  if (!fragrance || !collection) return null;

  const activePrice = getBottlePrice(selectedSizeMl, BOTTLE_PRICING);
  const gallery = COLLECTION_GALLERY[collection.id];
  const activeSlide = gallery?.[galleryIndex];
  const displaySrc = activeSlide ? activeSlide.src : COLLECTION_MEDIA[collection.id];
  const displayAlt = activeSlide
    ? activeSlide.alt
    : `${fragrance.name} (${fragrance.code}) from ${collection.name}`;
  const imageFit = COLLECTION_IMAGE_FIT[collection.id];
  const imageBg = activeSlide
    ? activeSlide.bgClass
    : COLLECTION_IMAGE_BG[collection.id];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-fragrance-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1A]/45 p-4 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border ${collection.theme.borderClass} bg-[#FBF8F3] md:grid-cols-2`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close fragrance details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DED5C7] bg-[#FBF8F3]/95 text-[#1F1D1A] transition-colors hover:border-[#1F1D1A]"
        >
          <X className="h-4 w-4" />
        </button>

        {gallery && gallery.length > 1 ? (
          <div className={`flex flex-col border-b border-[#ECE4D8] ${imageBg} md:border-b-0 md:border-r`}>
            <ArtFrame
              src={displaySrc}
              alt={displayAlt}
              fallbackTitle={fragrance.name}
              fallbackBgClass={imageBg}
              objectFit={imageFit}
              className="aspect-[4/3] w-full flex-1 md:aspect-auto md:min-h-[300px]"
              imgClassName={activeSlide?.id === 'artwork' ? 'p-3' : 'p-0'}
            />
            <div className="border-t border-black/10 bg-white/90 px-4 py-3">
              <div
                role="group"
                aria-label={`${collection.name} image views`}
                className="grid grid-cols-3 gap-2"
              >
                {gallery.map((slide, idx) => {
                  const selected = idx === galleryIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setGalleryIndex(idx)}
                      className={`flex flex-col items-center gap-1 rounded-sm border p-1 transition-colors ${
                        selected
                          ? `${collection.theme.borderClass} ring-1 ring-current ${collection.theme.inkClass} bg-[#F8FBFD]`
                          : 'border-[#E6E0D7] text-[#4E473F] hover:border-[#B9B0A4]'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt=""
                        className="h-12 w-full object-contain bg-white"
                      />
                      <span className="text-[11px] font-medium whitespace-nowrap">
                        {slide.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              {activeSlide && (
                <p className="mt-2 text-center text-[11.5px] text-[#5C554C]">
                  {activeSlide.caption}
                </p>
              )}
            </div>
          </div>
        ) : (
          <ArtFrame
            src={displaySrc}
            alt={displayAlt}
            fallbackTitle={fragrance.name}
            fallbackBgClass={imageBg}
            objectFit={imageFit}
            className="aspect-[4/3] w-full md:aspect-auto md:h-full"
          />
        )}

        <div className="flex flex-col p-7 sm:p-8">
          <div className="flex items-center gap-2 text-[12px] text-[#5C554C]">
            <span className={`font-mono font-medium ${collection.theme.inkClass}`}>
              {fragrance.code}
            </span>
            <span aria-hidden="true" className="text-[#C7BEB0]">
              ·
            </span>
            <span>{collection.name}</span>
          </div>

          <h3
            id="modal-fragrance-title"
            className="mt-2 font-serif text-[34px] font-medium leading-[1.1] text-[#1F1D1A]"
          >
            {fragrance.name}
          </h3>

          <p className={`mt-1 font-serif text-[16px] italic ${collection.theme.inkClass}`}>
            {collection.codePrefix} / {collection.codeName} · {collection.audience}
          </p>

          <p className="mt-4 text-[14.5px] leading-[1.7] text-[#3F3A33]">
            {fragrance.summary}
          </p>

          <dl className="mt-5 space-y-2.5 border-t border-[#ECE4D8] pt-4 text-[13px]">
            <div>
              <dt className="inline font-medium text-[#1F1D1A]">Accords: </dt>
              <dd className="inline text-[#4A433B]">
                {fragrance.accords.join(' · ')}
              </dd>
            </div>
            <div>
              <dt className="inline font-medium text-[#1F1D1A]">Occasion: </dt>
              <dd className="inline text-[#4A433B]">{fragrance.occasion}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-[#1F1D1A]">Lineage: </dt>
              <dd className="inline text-[#4A433B]">
                {fragrance.inspirationStyle}
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <p className="text-[12px] font-medium tracking-[0.12em] text-[#5C554C]">
              Select Bottle Volume
            </p>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {BOTTLE_PRICING.map((option) => {
                const active = selectedSizeMl === option.sizeMl;
                return (
                  <button
                    key={option.sizeMl}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeSizeMl(option.sizeMl)}
                    className={`min-h-[48px] rounded-sm border px-3 py-2 text-left transition-colors ${
                      active
                        ? `${collection.theme.accentBgClass} border-transparent ${collection.theme.accentTextClass}`
                        : 'border-[#DED5C7] bg-[#F5EFE6]/60 text-[#1F1D1A] hover:border-[#8C8173]'
                    }`}
                  >
                    <span className="block text-[13px] font-medium">
                      {option.label}
                    </span>
                    <span className="block font-mono text-[12px] tabular-nums opacity-90">
                      {formatBdtPrice(option.priceBdt)}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-[12px] leading-[1.5] text-[#5C554C]">
              Includes white presentation box, Zazu Guardian artcard &amp; Usage
              Guide in both 30 ml &amp; 50 ml packages.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#ECE4D8] pt-5">
            <div>
              <span className="block text-[11px] tracking-[0.1em] text-[#746B60]">
                Selected Price
              </span>
              <span className="font-serif text-[26px] font-medium text-[#1F1D1A] tabular-nums">
                {formatBdtPrice(activePrice.priceBdt)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onProceedToEnquiry(fragrance, selectedSizeMl)}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-[13px] font-medium whitespace-nowrap transition-opacity hover:opacity-90 ${collection.theme.accentBgClass} ${collection.theme.accentTextClass}`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
