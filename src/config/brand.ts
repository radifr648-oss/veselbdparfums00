import type { SocialLinkItem } from '../types/fragrance';

export const BRAND_CONFIG = {
  wordmark: 'VESEL',
  fullName: 'VESEL PARFUMS BD',
  tagline: 'Every Scent, a Voyage.',
  location: 'Bangladesh',
  businessLine:
    'Inspired fragrances across designer, niche, and Middle Eastern fragrance styles.',
  logoUrl: './assets/aistudio/vesel-logo_39c65bd4.jpg',
  whatsappPageUrl: 'https://wa.me/message/LLPXHCYTQUKFH1',
  /**
   * Optional raw international digits (e.g. "8801XXXXXXXXX") if you ever wish
   * to append pre-filled ?text= messages directly via wa.me/<number>.
   * Leave empty to route enquiries straight to whatsappPageUrl.
   */
  whatsappNumber: '',
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/veselparfumsbd?cnvx=MTRqNWJhM2xzbWJ5bA==',
      hint: 'Follow @veselparfumsbd on Instagram',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: 'https://www.facebook.com/share/1LGhKwCcQW/',
      hint: 'Visit the VESEL PARFUMS BD Facebook page',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: 'https://wa.me/message/LLPXHCYTQUKFH1',
      hint: 'Message VESEL PARFUMS BD on WhatsApp',
    },
  ] satisfies SocialLinkItem[],
} as const;
