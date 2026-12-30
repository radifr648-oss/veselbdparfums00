import heroVoyageImg from './images/vesel_hero_jungle_vessel_1798658122116.jpg';
import marielleBottleImg from './images/marielle_bottle_1798657820469.jpg';
import marielleBoxImg from './images/marielle_box_1798657818922.jpg';
import marielleArtworkImg from './images/marielle_artwork_1798657821855.jpg';
import emberBottleImg from './images/ember_bottle_1798657822292.jpg';
import emberBoxImg from './images/ember_box_1798657821798.jpg';
import emberArtworkImg from './images/ember_artwork_1798657823792.jpg';
import zazuGuardianArtcardImg from './images/zazu_guardian_artcard_1798657859227.jpg';
import usageGuideArtcardImg from './images/vesel_usage_guide_artcard_1798657859256.jpg';
import guardianCatImg from './images/vesel_guardian_cat_1798655290230.jpg';
import shipwrightImg from './images/vesel_ancient_shipwright_1798655289769.jpg';
import type { CollectionId } from '../types/fragrance';

export interface CollectionGalleryItem {
  id: 'bottle' | 'box' | 'artwork';
  label: string;
  caption: string;
  src: string;
  alt: string;
  bgClass: string;
}

export interface IncludedArtcardItem {
  id: 'zazu-guardian' | 'usage-guide';
  indexLabel: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  bgClass: string;
}

const AZURE_BOTTLE_IMG =
  './assets/aistudio/Screenshot_2026-12-24-21-33-05-782_com.whatsapp_e2584d9b.png';
const AZURE_BOX_IMG = './assets/aistudio/1798619917601_9604c57e.jpg';
const AZURE_ARTWORK_IMG =
  './assets/aistudio/Screenshot_2026-12-23-14-28-38-296_com.miui.gallery_d77323d9.png';

export const BRAND_MEDIA = {
  heroVoyage: heroVoyageImg,
  guardianCat: guardianCatImg,
  shipwrightArchive: shipwrightImg,
} as const;

export const COLLECTION_MEDIA: Record<CollectionId, string> = {
  'azure-blue-sea': AZURE_BOTTLE_IMG,
  marielle: marielleBottleImg,
  'ember-tide': emberBottleImg,
};

export const COLLECTION_IMAGE_FIT: Record<CollectionId, 'cover' | 'contain'> = {
  'azure-blue-sea': 'contain',
  marielle: 'contain',
  'ember-tide': 'contain',
};

export const COLLECTION_IMAGE_BG: Record<CollectionId, string> = {
  'azure-blue-sea': 'bg-[#EFEFEF]',
  marielle: 'bg-[#EFEFEF]',
  'ember-tide': 'bg-[#EFEFEF]',
};

export const COLLECTION_GALLERY: Partial<
  Record<CollectionId, CollectionGalleryItem[]>
> = {
  'azure-blue-sea': [
    {
      id: 'bottle',
      label: 'Bottle',
      caption: 'Front & back black glass flacon (CB-01)',
      src: AZURE_BOTTLE_IMG,
      alt: 'VESEL Azure Blue Sea black glass Eau de Parfum bottle shown from front and back',
      bgClass: 'bg-[#EFEFEF]',
    },
    {
      id: 'box',
      label: 'White Box',
      caption: 'White presentation box with ship label',
      src: AZURE_BOX_IMG,
      alt: 'VESEL Azure Blue Sea white presentation box featuring watercolour sailing ship artwork',
      bgClass: 'bg-[#ECECEC]',
    },
    {
      id: 'artwork',
      label: 'Artwork',
      caption: 'Azure Blue Sea watercolour edition plate',
      src: AZURE_ARTWORK_IMG,
      alt: 'Azure Blue Sea watercolour sailing ship artwork — Every Scent, a Voyage',
      bgClass: 'bg-white',
    },
  ],
  marielle: [
    {
      id: 'bottle',
      label: 'Bottle',
      caption: 'Front & back black glass flacon (CP-01)',
      src: marielleBottleImg,
      alt: 'VESEL Marielle black glass Eau de Parfum bottle for Summer Kiss (CP-01) shown from front and back',
      bgClass: 'bg-[#EFEFEF]',
    },
    {
      id: 'box',
      label: 'White Box',
      caption: 'White presentation box with blush ship label',
      src: marielleBoxImg,
      alt: 'VESEL Marielle white presentation box featuring blush pink watercolour sailing ship artwork',
      bgClass: 'bg-[#ECECEC]',
    },
    {
      id: 'artwork',
      label: 'Artwork',
      caption: 'Marielle watercolour edition plate',
      src: marielleArtworkImg,
      alt: 'Marielle blush pink watercolour sailing ship artwork — Every Scent, a Voyage',
      bgClass: 'bg-white',
    },
  ],
  'ember-tide': [
    {
      id: 'bottle',
      label: 'Bottle',
      caption: 'Front & back black glass flacon (CO-01)',
      src: emberBottleImg,
      alt: 'VESEL Ember Tide black glass Eau de Parfum bottle for Midnight Ember (CO-01) shown from front and back',
      bgClass: 'bg-[#EFEFEF]',
    },
    {
      id: 'box',
      label: 'White Box',
      caption: 'White presentation box with amber ship label',
      src: emberBoxImg,
      alt: 'VESEL Ember Tide white presentation box featuring warm peach-orange watercolour sailing ship artwork',
      bgClass: 'bg-[#ECECEC]',
    },
    {
      id: 'artwork',
      label: 'Artwork',
      caption: 'Ember Tide watercolour edition plate',
      src: emberArtworkImg,
      alt: 'Ember Tide warm peach-orange watercolour sailing ship artwork — Every Scent, a Voyage',
      bgClass: 'bg-white',
    },
  ],
};

export const INCLUDED_ARTCARDS: IncludedArtcardItem[] = [
  {
    id: 'zazu-guardian',
    indexLabel: 'Artcard 01 · Included in 30 ml & 50 ml',
    title: 'The Guardian — A Message from Zazu',
    subtitle:
      'Folded keepsake card featuring Zazu, guardian of VESEL, tucked inside every box alongside your bottle.',
    src: zazuGuardianArtcardImg,
    alt: 'VESEL Guardian keepsake artcard featuring Zazu the white cat with wizard hat and a thank-you note',
    bgClass: 'bg-[#F8F6F2]',
  },
  {
    id: 'usage-guide',
    indexLabel: 'Artcard 02 · Included in 30 ml & 50 ml',
    title: 'Your Fragrance Usage Guide',
    subtitle:
      'Spray recommendations for Special Occasions (10 sprays), Everyday Outings (7–8 sprays), and Casual Moments (4–5 sprays), plus application tips.',
    src: usageGuideArtcardImg,
    alt: 'VESEL Fragrance Usage Guide artcard showing spray counts for special occasions, everyday outings, casual moments, and application tips',
    bgClass: 'bg-[#FAF6EE]',
  },
];

