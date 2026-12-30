import { ArrowUpRight } from 'lucide-react';
import { INCLUDED_ARTCARDS } from '../assets/media';
import { BOTTLE_PRICING, COLLECTIONS, FRAGRANCES } from '../data/fragrances';
import type { BottleSizeMl, CollectionId } from '../types/fragrance';
import { formatBdtPrice, getFragrancesByCollection } from '../utils/catalog';
import { ArtFrame } from './ArtFrame';

interface FragranceDetailsSectionProps {
  onQuickSelectSize: (sizeMl: BottleSizeMl) => void;
  onSelectCollection: (collectionId: CollectionId) => void;
}

export function FragranceDetailsSection({
  onQuickSelectSize,
  onSelectCollection,
}: FragranceDetailsSectionProps) {
  return (
    <section
      id="fragrance-details"
      aria-labelledby="fragrance-details-heading"
      className="oil-sky-dawn border-b border-[#DED5C7] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[12px] font-medium tracking-[0.16em] text-[#746B60]">
            Chapter IV · Fragrance Details &amp; Pricing
          </p>
          <h2
            id="fragrance-details-heading"
            className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] text-[#1F1D1A]"
          >
            Two bottle volumes, unified across every VESEL collection.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#5C554C]">
            Pricing remains consistent whether your voyage begins in Azure Blue
            Sea, Marielle, or Ember Tide — and both volumes ship with the white
            presentation box and keepsake artcards.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {BOTTLE_PRICING.map((option) => (
            <div
              key={option.sizeMl}
              className="flex flex-col justify-between border border-[#DED5C7] bg-[#FBF8F3] p-8"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#ECE4D8] pb-5">
                  <div>
                    <p className="text-[12px] tracking-[0.14em] text-[#746B60]">
                      Bottle Volume
                    </p>
                    <h3 className="mt-1 font-serif text-[40px] font-medium leading-none text-[#1F1D1A] tabular-nums">
                      {option.label}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-[12px] tracking-[0.14em] text-[#746B60]">
                      All Collections
                    </p>
                    <p className="mt-1 font-serif text-[34px] font-medium leading-none text-[#1F1D1A] tabular-nums">
                      {formatBdtPrice(option.priceBdt)}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-[15px] leading-[1.7] text-[#4A433B]">
                  {option.note}
                </p>

                <p className="mt-3 text-[13px] text-[#5C554C]">
                  <span className="font-medium text-[#1F1D1A]">Inside the box: </span>
                  Black glass bottle, white presentation box, Zazu Guardian card &amp; Fragrance Usage Guide.
                </p>

                <p className="mt-2 text-[13px] text-[#746B60]">
                  Applies to Code Blue (CB) · Code Pink (CP) · Code Orange (CO)
                </p>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onQuickSelectSize(option.sizeMl)}
                  className="inline-flex min-h-[42px] items-center gap-2 border-b border-[#1F1D1A] pb-1 text-[14px] font-medium text-[#1F1D1A] transition-opacity hover:opacity-70"
                >
                  <span>Enquire for {option.label} on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div
          id="included-artcards"
          data-testid="included-artcards"
          className="mt-14 border border-[#DED5C7] bg-[#FBF8F3] p-7 sm:p-9"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-medium tracking-[0.16em] text-[#746B60]">
                Inside Every Package · 30 ml &amp; 50 ml
              </p>
              <h3 className="mt-2 font-serif text-[30px] font-medium leading-[1.12] text-[#1F1D1A]">
                Two keepsake artcards tucked into every VESEL box.
              </h3>
            </div>
            <p className="max-w-xs text-[13.5px] leading-[1.6] text-[#5C554C]">
              Included automatically with both 30 ml and 50 ml orders across all
              three collections.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {INCLUDED_ARTCARDS.map((card) => (
              <figure
                key={card.id}
                className="flex flex-col border border-[#DED5C7] bg-white"
              >
                <ArtFrame
                  src={card.src}
                  alt={card.alt}
                  fallbackTitle={card.title}
                  fallbackBgClass={card.bgClass}
                  objectFit="contain"
                  className="aspect-[4/3] w-full border-b border-[#ECE4D8]"
                  imgClassName="p-2"
                />
                <figcaption className="flex flex-1 flex-col gap-1.5 px-6 py-5">
                  <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#746B60]">
                    {card.indexLabel}
                  </span>
                  <span className="font-serif text-[23px] font-medium leading-[1.18] text-[#1F1D1A]">
                    {card.title}
                  </span>
                  <span className="text-[13.5px] leading-[1.65] text-[#4A433B]">
                    {card.subtitle}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-14 overflow-x-auto border border-[#DED5C7] bg-[#FBF8F3]">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <caption className="sr-only">
              VESEL PARFUMS BD collection profile and pricing overview
            </caption>
            <thead>
              <tr className="border-b border-[#DED5C7] bg-[#F5EFE6]/70 text-[12px] font-medium tracking-[0.1em] text-[#5C554C]">
                <th scope="col" className="px-6 py-4">
                  Collection
                </th>
                <th scope="col" className="px-6 py-4">
                  Code
                </th>
                <th scope="col" className="px-6 py-4">
                  Family
                </th>
                <th scope="col" className="px-6 py-4">
                  Signature Direction
                </th>
                <th scope="col" className="px-6 py-4 text-right">
                  30 ml / 50 ml
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE4D8] text-[14px]">
              {COLLECTIONS.map((collection) => {
                const count = getFragrancesByCollection(
                  collection.id,
                  FRAGRANCES,
                ).length;
                return (
                  <tr
                    key={collection.id}
                    className="transition-colors hover:bg-[#F5EFE6]/45"
                  >
                    <td className="px-6 py-5">
                      <button
                        type="button"
                        onClick={() => onSelectCollection(collection.id)}
                        className="font-serif text-[22px] font-medium text-[#1F1D1A] hover:underline"
                      >
                        {collection.name}
                      </button>
                      <span className="block text-[12px] text-[#746B60] tabular-nums">
                        {count} active {count === 1 ? 'code' : 'codes'}
                      </span>
                    </td>
                    <td
                      className={`px-6 py-5 font-mono text-[13px] font-medium ${collection.theme.inkClass}`}
                    >
                      {collection.codePrefix} · {collection.codeName}
                    </td>
                    <td className="px-6 py-5 text-[#3F3A33]">
                      {collection.audience}
                    </td>
                    <td className="px-6 py-5 text-[#4A433B]">
                      {collection.profileLabel}
                    </td>
                    <td className="px-6 py-5 text-right font-mono text-[13px] text-[#1F1D1A] tabular-nums whitespace-nowrap">
                      BDT 1,000 / BDT 1,550
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
