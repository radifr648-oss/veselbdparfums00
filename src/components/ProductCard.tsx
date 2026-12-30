import { ArrowUpRight } from 'lucide-react';
import {
  COLLECTION_IMAGE_BG,
  COLLECTION_IMAGE_FIT,
  COLLECTION_MEDIA,
} from '../assets/media';
import type { FragranceCollection, FragranceItem } from '../types/fragrance';
import { ArtFrame } from './ArtFrame';

interface ProductCardProps {
  fragrance: FragranceItem;
  collection: FragranceCollection;
  onInspect: (fragrance: FragranceItem) => void;
  onEnquire: (fragrance: FragranceItem) => void;
}

export function ProductCard({
  fragrance,
  collection,
  onInspect,
  onEnquire,
}: ProductCardProps) {
  const imageFit = COLLECTION_IMAGE_FIT[collection.id];
  const imageBg = COLLECTION_IMAGE_BG[collection.id];

  return (
    <article
      className={`group flex h-full flex-col border ${collection.theme.borderClass} bg-[#FBF8F3] transition-transform duration-200 hover:-translate-y-0.5`}
    >
      <button
        type="button"
        onClick={() => onInspect(fragrance)}
        aria-label={`View details for ${fragrance.name} (${fragrance.code})`}
        className="block w-full text-left overflow-hidden border-b border-[#ECE4D8]"
      >
        <ArtFrame
          src={COLLECTION_MEDIA[collection.id]}
          alt={`${fragrance.name} (${fragrance.code}) from the ${collection.name} collection`}
          fallbackTitle={`${fragrance.name} · ${fragrance.code}`}
          fallbackBgClass={imageBg}
          objectFit={imageFit}
          className="aspect-[4/3] w-full"
          imgClassName={
            imageFit === 'contain'
              ? 'transition-transform duration-500 ease-out group-hover:scale-[1.02]'
              : 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
          }
        />
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#5C554C]">
          <span className={`font-mono font-medium tracking-[0.04em] ${collection.theme.inkClass}`}>
            {fragrance.code}
          </span>
          <span aria-hidden="true" className="text-[#C7BEB0]">
            ·
          </span>
          <span className="truncate">{collection.name}</span>
        </div>

        <h3 className="mt-2 font-serif text-[26px] font-medium leading-[1.15] text-[#1F1D1A]">
          <button
            type="button"
            onClick={() => onInspect(fragrance)}
            className="text-left transition-colors hover:text-[#2C5368]"
          >
            {fragrance.name}
          </button>
        </h3>

        <p className="mt-2 text-[13px] text-[#5C554C]">{fragrance.character}</p>

        <p className="mt-3 text-[14px] leading-[1.6] text-[#4A433B]">
          {fragrance.summary}
        </p>

        <div className="mt-auto pt-5">
          <div className="space-y-1.5 border-t border-[#ECE4D8] pt-4 text-[13px] tabular-nums">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[#5C554C]">30 ml</span>
              <span className="font-mono text-[#1F1D1A] whitespace-nowrap">
                BDT 1,000
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[#5C554C]">50 ml</span>
              <span className="font-mono text-[#1F1D1A] whitespace-nowrap">
                BDT 1,550
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onInspect(fragrance)}
              className="flex-1 min-h-[40px] rounded-sm border border-[#DED5C7] bg-[#F5EFE6]/60 px-4 py-2 text-[13px] font-medium text-[#1F1D1A] whitespace-nowrap transition-colors hover:border-[#1F1D1A] hover:bg-[#F5EFE6]"
            >
              Details
            </button>
            <button
              type="button"
              onClick={() => onEnquire(fragrance)}
              className={`inline-flex flex-1 min-h-[40px] items-center justify-center gap-1 rounded-sm px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-opacity hover:opacity-90 ${collection.theme.accentBgClass} ${collection.theme.accentTextClass}`}
            >
              <span>Enquire</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
