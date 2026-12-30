import { useMemo, useState } from 'react';
import { Check, ChevronDown, Copy } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BOTTLE_PRICING, COLLECTIONS, FRAGRANCES } from '../data/fragrances';
import type { BottleSizeMl } from '../types/fragrance';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatBdtPrice,
  getBottlePrice,
  getCollectionById,
  getFragranceByCode,
} from '../utils/catalog';
import { SocialBrandIcon } from './SocialBrandIcon';

interface ContactSectionProps {
  selectedCode: string;
  selectedSizeMl: BottleSizeMl;
  onChangeCode: (code: string) => void;
  onChangeSizeMl: (sizeMl: BottleSizeMl) => void;
}

export function ContactSection({
  selectedCode,
  selectedSizeMl,
  onChangeCode,
  onChangeSizeMl,
}: ContactSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedFragrance =
    getFragranceByCode(selectedCode, FRAGRANCES) ?? FRAGRANCES[0];
  const selectedCollection =
    getCollectionById(selectedFragrance.collectionId, COLLECTIONS) ??
    COLLECTIONS[0];
  const activePrice = getBottlePrice(selectedSizeMl, BOTTLE_PRICING);

  const enquiryInput = useMemo(
    () => ({
      fragrance: selectedFragrance,
      collection: selectedCollection,
      sizeMl: selectedSizeMl,
      customerName,
      note,
    }),
    [selectedFragrance, selectedCollection, selectedSizeMl, customerName, note],
  );

  const previewMessage = useMemo(
    () => buildWhatsAppMessage(enquiryInput),
    [enquiryInput],
  );

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        enquiryInput,
        BRAND_CONFIG.whatsappNumber || BRAND_CONFIG.whatsappPageUrl,
      ),
    [enquiryInput],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="oil-sky-canvas border-b border-[#DED5C7] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-medium tracking-[0.16em] text-[#746B60]">
              Chapter V · Private Enquiry
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] text-[#1F1D1A]"
            >
              Compose a WhatsApp enquiry with your chosen code.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#4A433B]">
              Every order and scent consultation is handled personally through
              WhatsApp. Select a fragrance code and bottle size to prepare your
              message, then copy or open our official WhatsApp page directly.
            </p>

            <div className="mt-8 flex items-center gap-5 border-t border-[#DED5C7] pt-7">
              <img
                src={BRAND_CONFIG.logoUrl}
                alt="VESEL PARFUMS — Every Scent, a Voyage crest"
                className="w-24 rounded-[2px] border border-[#DED5C7] bg-white p-1 object-contain shrink-0"
              />
              <dl className="space-y-2.5 text-[14px]">
                <div>
                  <dt className="text-[11px] tracking-[0.12em] text-[#746B60]">
                    House
                  </dt>
                  <dd className="font-serif text-[22px] leading-tight text-[#1F1D1A]">
                    {BRAND_CONFIG.fullName}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.12em] text-[#746B60]">
                    Bottle Pricing
                  </dt>
                  <dd className="text-[13.5px] text-[#1F1D1A] tabular-nums">
                    30 ml · BDT 1,000 &nbsp;/&nbsp; 50 ml · BDT 1,550
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 border-t border-[#DED5C7] pt-6">
              <p className="text-[11.5px] font-medium tracking-[0.14em] text-[#746B60]">
                Official Channels
              </p>
              <div className="mt-3.5 flex flex-wrap gap-3">
                {BRAND_CONFIG.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2.5 rounded-sm border border-[#DED5C7] bg-white/90 px-4 py-2 text-[13.5px] font-medium text-[#1F1D1A] transition-colors hover:border-[#1F1D1A] hover:bg-white"
                  >
                    <SocialBrandIcon id={social.id} className="h-5 w-5 shrink-0" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#DED5C7] bg-white/85 p-6 backdrop-blur-[2px] sm:p-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-fragrance"
                    className="block text-[12px] font-medium tracking-[0.12em] text-[#5C554C]"
                  >
                    Fragrance &amp; Code
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="enquiry-fragrance"
                      value={selectedFragrance.code}
                      onChange={(event) => onChangeCode(event.target.value)}
                      className="w-full min-h-[44px] appearance-none rounded-sm border border-[#DED5C7] bg-[#FCFAF7] py-2.5 pl-3.5 pr-10 text-[15px] text-[#1F1D1A]"
                    >
                      {FRAGRANCES.map((item) => {
                        const col = getCollectionById(
                          item.collectionId,
                          COLLECTIONS,
                        );
                        return (
                          <option key={item.code} value={item.code}>
                            {item.name} ({item.code}) — {col?.name}
                          </option>
                        );
                      })}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C554C]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <span className="block text-[12px] font-medium tracking-[0.12em] text-[#5C554C]">
                    Bottle Size
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    {BOTTLE_PRICING.map((option) => {
                      const active = selectedSizeMl === option.sizeMl;
                      return (
                        <button
                          key={option.sizeMl}
                          type="button"
                          onClick={() => onChangeSizeMl(option.sizeMl)}
                          aria-pressed={active}
                          className={`flex min-h-[52px] items-center justify-between rounded-sm border px-4 py-3 text-left transition-colors ${
                            active
                              ? 'border-[#1F1D1A] bg-[#1F1D1A] text-[#FBF8F3]'
                              : 'border-[#DED5C7] bg-[#FCFAF7] text-[#1F1D1A] hover:border-[#8C8173]'
                          }`}
                        >
                          <span className="text-[14px] font-medium">
                            {option.label}
                          </span>
                          <span className="font-mono text-[13px] tabular-nums">
                            {formatBdtPrice(option.priceBdt)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[12px] font-medium tracking-[0.12em] text-[#5C554C]"
                  >
                    Your Name (optional)
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    placeholder="e.g. Rahman"
                    className="mt-2 w-full min-h-[44px] rounded-sm border border-[#DED5C7] bg-[#FCFAF7] px-3.5 py-2.5 text-[15px] text-[#1F1D1A] placeholder:text-[#9D9385]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-note"
                    className="block text-[12px] font-medium tracking-[0.12em] text-[#5C554C]"
                  >
                    Delivery City or Note (optional)
                  </label>
                  <input
                    id="enquiry-note"
                    type="text"
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="e.g. Delivery address or gift note"
                    className="mt-2 w-full min-h-[44px] rounded-sm border border-[#DED5C7] bg-[#FCFAF7] px-3.5 py-2.5 text-[15px] text-[#1F1D1A] placeholder:text-[#9D9385]"
                  />
                </div>
              </div>

              <div className="mt-6 border border-[#DED5C7] bg-[#FCFAF7] p-5">
                <div className="flex items-center justify-between gap-2 text-[12px] text-[#746B60]">
                  <span>Prepared WhatsApp Message</span>
                  <span className="font-mono text-[#1F1D1A] tabular-nums">
                    {activePrice.label} · {formatBdtPrice(activePrice.priceBdt)}
                  </span>
                </div>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-[13.5px] leading-[1.65] text-[#3B362F]">
                  {previewMessage}
                </pre>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#1F1D1A] px-6 py-3 text-[13px] font-medium tracking-[0.04em] text-[#FBF8F3] whitespace-nowrap transition-colors hover:bg-[#3A352E]"
                >
                  <SocialBrandIcon id="whatsapp" className="h-5 w-5 shrink-0" />
                  <span>Open WhatsApp Page</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#DED5C7] bg-white px-5 py-3 text-[13px] font-medium text-[#1F1D1A] whitespace-nowrap transition-colors hover:border-[#1F1D1A]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2C5368]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-4 text-[12px] leading-[1.55] text-[#746B60]">
                Copy the prepared message above and paste it into our official
                WhatsApp chat to complete your enquiry quickly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
