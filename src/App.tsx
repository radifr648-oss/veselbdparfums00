import { useState } from 'react';
import { COLLECTIONS, FRAGRANCES } from './data/fragrances';
import type { BottleSizeMl, CollectionId, FragranceItem } from './types/fragrance';
import { getCollectionById } from './utils/catalog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionsSection } from './components/CollectionsSection';
import { StorySection } from './components/StorySection';
import { ScentCodesSection } from './components/ScentCodesSection';
import { FragranceDetailsSection } from './components/FragranceDetailsSection';
import { ContactSection } from './components/ContactSection';
import { FragranceDetailModal } from './components/FragranceDetailModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeCollection, setActiveCollection] = useState<CollectionId | 'all'>('all');
  const [inspectedFragrance, setInspectedFragrance] =
    useState<FragranceItem | null>(null);
  const [enquiryCode, setEnquiryCode] = useState<string>(FRAGRANCES[0].code);
  const [selectedSizeMl, setSelectedSizeMl] = useState<BottleSizeMl>(50);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCollectionAndScroll = (collectionId: CollectionId) => {
    setActiveCollection(collectionId);
    scrollToSection('scent-codes');
  };

  const handleEnquireFragrance = (
    fragrance: FragranceItem,
    sizeMl: BottleSizeMl = selectedSizeMl,
  ) => {
    setEnquiryCode(fragrance.code);
    setSelectedSizeMl(sizeMl);
    setInspectedFragrance(null);
    scrollToSection('contact');
  };

  const handleQuickSelectSize = (sizeMl: BottleSizeMl) => {
    setSelectedSizeMl(sizeMl);
    scrollToSection('contact');
  };

  const inspectedCollection = inspectedFragrance
    ? (getCollectionById(inspectedFragrance.collectionId, COLLECTIONS) ?? null)
    : null;

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#1F1D1A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#1F1D1A] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FBF8F3]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />

        <CollectionsSection
          onSelectCollection={handleSelectCollectionAndScroll}
        />

        <StorySection />

        <ScentCodesSection
          activeCollection={activeCollection}
          onChangeCollection={setActiveCollection}
          onInspectFragrance={setInspectedFragrance}
          onEnquireFragrance={(fragrance) => handleEnquireFragrance(fragrance)}
        />

        <FragranceDetailsSection
          onQuickSelectSize={handleQuickSelectSize}
          onSelectCollection={handleSelectCollectionAndScroll}
        />

        <ContactSection
          selectedCode={enquiryCode}
          selectedSizeMl={selectedSizeMl}
          onChangeCode={setEnquiryCode}
          onChangeSizeMl={setSelectedSizeMl}
        />
      </main>

      <Footer />

      <FragranceDetailModal
        fragrance={inspectedFragrance}
        collection={inspectedCollection}
        selectedSizeMl={selectedSizeMl}
        onChangeSizeMl={setSelectedSizeMl}
        onClose={() => setInspectedFragrance(null)}
        onProceedToEnquiry={handleEnquireFragrance}
      />
    </div>
  );
}
