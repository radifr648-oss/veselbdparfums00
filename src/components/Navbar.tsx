import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const NAV_LINKS = [
  { href: '#collections', label: 'Collections' },
  { href: '#our-story', label: 'Our Story' },
  { href: '#scent-codes', label: 'Scent Codes' },
  { href: '#fragrance-details', label: 'Fragrance Details' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#DED5C7]'
          : 'bg-[#FBF8F3]/90 backdrop-blur-sm border-b border-[#DED5C7]/60'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center shrink-0 transition-opacity hover:opacity-85"
          aria-label="VESEL PARFUMS BD home"
        >
          <img
            src={BRAND_CONFIG.logoUrl}
            alt="VESEL PARFUMS — Every Scent, a Voyage logo"
            className="h-12 w-auto max-w-[140px] object-contain mix-blend-multiply"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-normal text-[#4E473F]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1F1D1A]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="block h-px w-full origin-left scale-x-0 bg-[#1F1D1A]/70 transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-sm border border-[#1F1D1A] bg-[#1F1D1A] px-5 py-2 text-[13px] font-medium tracking-[0.04em] text-[#FBF8F3] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#3A352E] hover:border-[#3A352E]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#DED5C7] text-[#1F1D1A] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#DED5C7] bg-[#FBF8F3] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#ECE4D8]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-[16px] font-normal text-[#1F1D1A] transition-colors hover:text-[#2C5368]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#1F1D1A] px-5 py-2.5 text-[14px] font-medium text-[#FBF8F3] transition-colors hover:bg-[#3A352E]"
            >
              Contact &amp; Enquiry
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
