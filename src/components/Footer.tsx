import { BRAND_CONFIG } from '../config/brand';
import { SocialBrandIcon } from './SocialBrandIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="oil-sky-horizon border-t border-[#DED5C7] py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#DED5C7] pb-12 md:grid-cols-12">
          <div className="md:col-span-5 flex flex-col sm:flex-row items-start gap-5">
            <a
              href="#top"
              className="shrink-0 overflow-hidden rounded-[2px] border border-[#DED5C7] bg-white p-1.5"
              aria-label="VESEL PARFUMS BD home"
            >
              <img
                src={BRAND_CONFIG.logoUrl}
                alt="VESEL PARFUMS — Every Scent, a Voyage logo"
                className="w-28 object-contain"
              />
            </a>
            <div>
              <a
                href="#top"
                className="font-serif text-[30px] font-medium leading-none tracking-[0.2em] text-[#1F1D1A]"
              >
                {BRAND_CONFIG.wordmark}
              </a>
              <p className="mt-2 font-serif text-[19px] italic text-[#4E473F]">
                {BRAND_CONFIG.tagline}
              </p>
              <p className="mt-3 max-w-xs text-[13.5px] leading-[1.65] text-[#5C554C]">
                {BRAND_CONFIG.fullName} — {BRAND_CONFIG.businessLine}
              </p>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#746B60]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#3F3A33]">
              <li>
                <a href="#collections" className="hover:text-[#1F1D1A] hover:underline">
                  Collections
                </a>
              </li>
              <li>
                <a href="#our-story" className="hover:text-[#1F1D1A] hover:underline">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#scent-codes" className="hover:text-[#1F1D1A] hover:underline">
                  Scent Codes
                </a>
              </li>
              <li>
                <a
                  href="#fragrance-details"
                  className="hover:text-[#1F1D1A] hover:underline"
                >
                  Fragrance Details
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#1F1D1A] hover:underline">
                  Contact &amp; Enquiry
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#746B60]">
              Connect
            </p>
            <ul className="mt-4 space-y-3 text-[14px] text-[#3F3A33]">
              {BRAND_CONFIG.socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#1F1D1A] hover:underline"
                  >
                    <SocialBrandIcon id={social.id} className="h-5 w-5 shrink-0" />
                    <span>{social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[12px] text-[#746B60] tabular-nums">
              30 ml · BDT 1,000 &nbsp;/&nbsp; 50 ml · BDT 1,550
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-[12.5px] text-[#746B60] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BRAND_CONFIG.fullName}. All rights reserved.
          </p>
          <p>{BRAND_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
