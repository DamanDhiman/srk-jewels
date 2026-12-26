import { useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  CategorySection,
  CollectionSection,
  GoldEditSection,
  SignatureSpotlight,
  SilverEditSection,
} from './components/CollectionSections';
import {
  BrandIntroSection,
  ContactCtaSection,
  CraftsmanshipStorySection,
  EditorialBannerSection,
  GenerationsSection,
  MaterialsSection,
  OccasionsSection,
  SocialShowcaseSection,
  TestimonialsSection,
} from './components/EditorialSections';
import { Footer } from './components/Footer';
import { MobileMenu, ProductDetailDrawer, SearchOverlay } from './components/Overlays';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeAudience, setActiveAudience] = useState(null);
  const prefersReduced = useReducedMotion();

  const jumpToCollectionWith = ({ filter = 'All', audience = null }) => {
    setActiveFilter(filter);
    setActiveAudience(audience);
    const section = document.querySelector('#collections');
    if (section) {
      section.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header
        onOpenMenu={() => setMenuOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onCategorySelect={(audience) => {
          setActiveAudience(audience);
          setActiveFilter('All');
        }}
      />

      <main id="main-content">
        <HeroSection />
        <BrandIntroSection />
        <CategorySection
          onSelectCategory={(audience) => jumpToCollectionWith({ filter: 'All', audience })}
        />
        <CollectionSection
          activeFilter={activeFilter}
          activeAudience={activeAudience}
          onChangeFilter={setActiveFilter}
          onSelectAudience={setActiveAudience}
          onClearAudience={() => setActiveAudience(null)}
          onSelectProduct={setSelectedProduct}
        />
        <GoldEditSection
          onExploreGold={() => jumpToCollectionWith({ filter: 'Gold Jewellery', audience: null })}
          onSelectProduct={setSelectedProduct}
        />
        <SilverEditSection
          onExploreSilver={() =>
            jumpToCollectionWith({ filter: 'Silver Jewellery', audience: null })
          }
          onSelectProduct={setSelectedProduct}
        />
        <SignatureSpotlight onSelectProduct={setSelectedProduct} />
        <OccasionsSection />
        <MaterialsSection />
        <CraftsmanshipStorySection />
        <GenerationsSection
          onSelectCategory={(audience) => jumpToCollectionWith({ filter: 'All', audience })}
        />
        <EditorialBannerSection />
        <SocialShowcaseSection />
        <TestimonialsSection />
        <ContactCtaSection />
      </main>

      <Footer />

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onCategorySelect={(audience) => {
          setActiveAudience(audience);
          setActiveFilter('All');
        }}
      />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />

      <ProductDetailDrawer
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </MotionConfig>
  );
}
