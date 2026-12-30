import { BRAND_MEDIA } from '../assets/media';
import { ArtFrame } from './ArtFrame';

export function StorySection() {
  return (
    <section
      id="our-story"
      aria-labelledby="story-heading"
      className="oil-sky-dawn border-b border-[#DED5C7] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-medium tracking-[0.16em] text-[#746B60]">
              Chapter II · The Vessel Mythology
            </p>
            <h2
              id="story-heading"
              className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.3rem)] font-medium leading-[1.08] text-[#1F1D1A]"
            >
              A voyage begun three thousand years ago, left deliberately unfinished.
            </h2>

            <div className="mt-8 max-w-[65ch] space-y-6 text-[16px] leading-[1.8] text-[#3B362F]">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[54px] first-letter:font-medium first-letter:leading-[0.82] first-letter:text-[#1F1D1A]">
                The name <span className="font-serif text-[19px] tracking-[0.12em] font-medium text-[#1F1D1A]">VESEL</span> draws from the older spirit of the word <em>vessel</em> — timber sailing ships shaped by patient shipwrights to carry quiet ambition across uncertain tides.
              </p>

              <p>
                Within the house chronicle, a captain set sail approximately three
                thousand years ago. His true name was never recorded, and the final
                destination of his charts remains missing from every surviving line.
                What endured was an unfinished dream — fragments of wind, salt,
                resin, and petal remembered only in passing.
              </p>

              <p>
                In the present day, two founders crossed paths with faint traces
                of that distant voyage. Rather than claiming to solve the mystery,
                they chose to continue it in scent: bottling brief atmospheres where
                memory turns tactile, and numbering each discovery in sequence so
                the ledger can remain open.
              </p>

              <p>
                Only one living witness bridges the captain&apos;s ship and the
                founders&apos; table — a quiet white guardian cat that appears without
                explanation wherever an old chart meets a new glass flacon. Neither
                chronicle nor compass can account for its presence; it simply stays,
                watching the horizon that has not yet been drawn.
              </p>
            </div>

            <blockquote className="mt-10 border-y border-[#DED5C7] py-6">
              <p className="font-serif text-[clamp(1.45rem,2.4vw,1.9rem)] italic leading-[1.35] text-[#1F1D1A]">
                &ldquo;Some voyages are not meant to be completed by the hand that first lifted the anchor — only carried gently forward.&rdquo;
              </p>
              <footer className="mt-3 text-[12px] tracking-[0.12em] text-[#746B60]">
                VESEL House Archive · Unfinished Folio
              </footer>
            </blockquote>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <figure>
                <ArtFrame
                  src={BRAND_MEDIA.shipwrightArchive}
                  alt="Watercolour still life of antique carved cedar ship timber, glass essence vial, pearl shell, and rolled blank parchment scrolls"
                  fallbackTitle="Ancient Shipwright Archive"
                  fallbackBgClass="bg-[#ECE4D8]"
                  className="aspect-[4/3] w-full border border-[#DED5C7]"
                />
                <figcaption className="mt-2.5 font-serif text-[14px] italic text-[#5C554C]">
                  Fig. 2 — Shipwright timber, sealed glass essence, and unlabelled parchment.
                </figcaption>
              </figure>

              <div className="flex flex-col justify-between border border-[#DED5C7] bg-[#FBF8F3] p-6">
                <div>
                  <p className="text-[12px] tracking-[0.14em] text-[#746B60]">
                    Four Kept Elements
                  </p>
                  <ul className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#3B362F]">
                    <li className="border-b border-[#ECE4D8] pb-2.5">
                      <span className="font-serif text-[18px] text-[#1F1D1A]">01. The Vessel</span>
                      <span className="block text-[13px] text-[#5C554C]">
                        Ancient sailing craft built for distant exploration.
                      </span>
                    </li>
                    <li className="border-b border-[#ECE4D8] pb-2.5">
                      <span className="font-serif text-[18px] text-[#1F1D1A]">02. The Captain</span>
                      <span className="block text-[13px] text-[#5C554C]">
                        A voyage begun ~3,000 years ago; identity unrevealed.
                      </span>
                    </li>
                    <li className="border-b border-[#ECE4D8] pb-2.5">
                      <span className="font-serif text-[18px] text-[#1F1D1A]">03. Two Founders</span>
                      <span className="block text-[13px] text-[#5C554C]">
                        Modern stewards continuing the dream through fragrance.
                      </span>
                    </li>
                    <li>
                      <span className="font-serif text-[18px] text-[#1F1D1A]">04. The White Cat</span>
                      <span className="block text-[13px] text-[#5C554C]">
                        The sole living link watching across both eras.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="sticky top-24">
              <ArtFrame
                src={BRAND_MEDIA.guardianCat}
                alt="Fine-art watercolour painting of a serene white guardian cat seated beside an antique brass compass and nautical chart facing a pale misty sea"
                fallbackTitle="The White Guardian Cat"
                fallbackBgClass="bg-[#EDF5F8]"
                className="aspect-[3/4] w-full border border-[#DED5C7]"
              />
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#DED5C7] pt-3">
                <span className="font-serif text-[15px] italic text-[#4E473F]">
                  Fig. 1 — The white guardian beside the captain&apos;s brass compass.
                </span>
                <span className="text-[11px] font-mono tracking-[0.06em] text-[#746B60] whitespace-nowrap shrink-0">
                  Folio Plate
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
