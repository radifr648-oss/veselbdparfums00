import { ArrowDown } from 'lucide-react';
import { BRAND_MEDIA } from '../assets/media';
import { BRAND_CONFIG } from '../config/brand';
import { ArtFrame } from './ArtFrame';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#DED5C7] bg-white"
    >
      <div className="relative flex flex-col md:flex-row md:min-h-[620px] lg:min-h-[680px] md:items-center">
        {/* Mobile: clean uncrowded painted artwork band */}
        <div className="relative w-full md:hidden">
          <ArtFrame
            src={BRAND_MEDIA.heroVoyage}
            alt="Oil and watercolour painting of an abandoned ancient wooden sailing vessel draped in vines inside a misty overgrown coastal jungle cove"
            fallbackTitle={BRAND_CONFIG.fullName}
            fallbackBgClass="bg-[#EDF5F8]"
            className="aspect-[16/10] w-full"
            imgClassName="object-cover object-[76%_center]"
            loading="eager"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FBF8F3] to-transparent"
          />
        </div>

        {/* Desktop: luminous full-bleed background painting with ivory left scrim */}
        <div className="hidden md:block absolute inset-0">
          <ArtFrame
            src={BRAND_MEDIA.heroVoyage}
            alt="Oil and watercolour painting of an abandoned ancient wooden sailing vessel draped in vines inside a misty overgrown coastal jungle cove"
            fallbackTitle={BRAND_CONFIG.fullName}
            fallbackBgClass="bg-[#EDF5F8]"
            className="h-full w-full"
            imgClassName="object-cover object-[72%_center]"
            loading="eager"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#FBF8F3]/95 via-[#FBF8F3]/65 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FBF8F3] to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-6 md:py-24 lg:px-8 lg:py-32">
          <div className="max-w-xl animate-gentle-rise">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#5C554C]">
              {BRAND_CONFIG.fullName}
            </p>

            <h1
              id="hero-heading"
              className="mt-4 md:mt-5 font-serif text-[clamp(2.6rem,6vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.015em] text-[#1F1D1A]"
            >
              Every Scent, a Voyage.
            </h1>

            <p className="mt-5 md:mt-6 max-w-md text-[15.5px] md:text-[16px] leading-[1.7] text-[#3F3A33]">
              An independent house of inspired fragrances across designer, niche,
              and Middle Eastern lineages — composed in three painted maritime
              chapters and kept in numbered codes.
            </p>

            <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#collections"
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#1F1D1A] px-7 py-3 text-[13px] font-medium tracking-[0.06em] text-[#FBF8F3] transition-colors duration-200 hover:bg-[#3A352E] whitespace-nowrap shrink-0"
              >
                Explore Collections
              </a>
              <a
                href="#our-story"
                className="inline-flex items-center gap-2 border-b border-[#1F1D1A]/40 pb-1 text-[14px] font-normal text-[#1F1D1A] transition-colors duration-200 hover:border-[#1F1D1A] whitespace-nowrap shrink-0"
              >
                <span>Read Our Story</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="oil-sky-canvas border-t border-[#DED5C7]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#DED5C7] px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">
          <div className="py-5 sm:pr-6">
            <p className="text-[12px] tracking-[0.12em] text-[#746B60]">
              Collections
            </p>
            <p className="mt-1 font-serif text-[20px] leading-[1.35] text-[#1F1D1A]">
              Azure Blue Sea · Marielle · Ember Tide
            </p>
          </div>
          <div className="py-5 sm:px-6">
            <p className="text-[12px] tracking-[0.12em] text-[#746B60]">
              Archive Format
            </p>
            <p className="mt-1 font-serif text-[20px] leading-[1.35] text-[#1F1D1A]">
              CB · CP · CO{' '}
              <span className="text-[17px] text-[#5C554C]">
                (Blue, Pink &amp; Orange)
              </span>
            </p>
          </div>
          <div className="py-5 sm:pl-6">
            <p className="text-[12px] tracking-[0.12em] text-[#746B60]">
              House Pricing
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 font-serif text-[20px] leading-[1.35] text-[#1F1D1A] tabular-nums">
              <span className="whitespace-nowrap">30 ml · BDT 1,000</span>
              <span className="text-[#B8AE9F]" aria-hidden="true">/</span>
              <span className="whitespace-nowrap">50 ml · BDT 1,550</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
