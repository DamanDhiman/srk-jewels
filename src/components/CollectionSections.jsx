import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import {
  BRAND,
  COLLECTION_FILTERS,
  GOLD_EDIT,
  PRODUCTS,
  SIGNATURE_CATEGORIES,
  SIGNATURE_PIECE,
  SILVER_EDIT,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { EditorialLine, ImageReveal, LuxuryReveal } from './MotionPrimitives';
import { LUXURY_EASE } from '../utils/motion';

export function CategorySection({ onSelectCategory }) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="categories" className="section section--offwhite" aria-labelledby="categories-heading">
      <div className="container">
        <LuxuryReveal className="section-header section-header--center">
          <span className="eyebrow">Signature Curations</span>
          <h2 id="categories-heading" className="heading-editorial">
            Discover Your Signature
          </h2>
          <p className="body-lead">Jewellery curated for every expression.</p>
        </LuxuryReveal>

        <div className="category-grid">
          {SIGNATURE_CATEGORIES.map((category, idx) => (
            <motion.button
              key={category.id}
              type="button"
              className="category-block"
              onClick={() => onSelectCategory(category.id)}
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, delay: idx * 0.12, ease: LUXURY_EASE }}
            >
              <div className="category-block__media">
                <img src={category.image} alt={category.imageAlt} loading="lazy" decoding="async" />
              </div>
              <div className="category-block__info">
                <h3 className="category-block__title">{category.title}</h3>
                <p className="category-block__desc">{category.description}</p>
                <span className="category-block__cta">
                  {category.cta}
                  <span className="arrow" aria-hidden="true">
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </span>
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

const AUDIENCE_PILLS = ['All', 'Women', 'Men', 'Kids'];

function ProductCard({ product, idx, onSelectProduct, surfaceColor }) {
  const prefersReduced = useReducedMotion();
  const isSilver = product.metal === 'Silver';
  const whatsappExternal = !BRAND.contact.whatsappNumber.includes('X');

  return (
    <motion.article
      layout
      className="product-item product-item--showcase"
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay: (idx % 4) * 0.05, ease: LUXURY_EASE }}
    >
      <button
        type="button"
        className="product-item__media-btn"
        onClick={() => onSelectProduct(product)}
        aria-label={`View details for ${product.name}`}
      >
        <div
          className="product-item__media"
          style={surfaceColor ? { backgroundColor: surfaceColor } : undefined}
        >
          <img src={product.image} alt={product.alt} loading="lazy" decoding="async" />
          <span
            className={`product-badge ${isSilver ? 'product-badge--silver' : 'product-badge--gold'}`}
          >
            {product.material}
          </span>
        </div>
      </button>

      <div className="product-item__body">
        <div className="product-item__top-meta">
          <span className="product-item__audience">{product.audience}</span>
          <span className="product-item__occasion">{product.occasion}</span>
        </div>

        <button
          type="button"
          className="product-item__title-btn"
          onClick={() => onSelectProduct(product)}
        >
          <h3 className="product-item__name">{product.name}</h3>
        </button>

        {product.finish && <p className="product-item__finish">{product.finish}</p>}

        <div className="product-item__actions">
          <button
            type="button"
            className="product-item__cta"
            onClick={() => onSelectProduct(product)}
          >
            View Piece
            <ArrowRight size={12} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <a
            href={buildWhatsAppUrl(
              `Hello SRK Jewels, I would like to enquire about ${product.name} (${product.material}).`,
            )}
            className="product-item__enquire"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            title="Enquire on WhatsApp"
            target={whatsappExternal ? '_blank' : undefined}
            rel={whatsappExternal ? 'noopener noreferrer' : undefined}
          >
            <MessageCircle size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function CollectionSection({
  activeFilter,
  activeAudience,
  onChangeFilter,
  onSelectAudience,
  onClearAudience,
  onSelectProduct,
}) {
  const filteredProducts = PRODUCTS.filter((item) => {
    const matchesAudience = !activeAudience || item.audience === activeAudience;
    const matchesFilter = activeFilter === 'All' || item.categories.includes(activeFilter);
    return matchesAudience && matchesFilter;
  });

  return (
    <section id="collections" className="section section--parchment" aria-labelledby="collection-heading">
      <div className="container">
        <LuxuryReveal className="section-header section-header--split">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <span className="eyebrow">Featured Catalogue · {PRODUCTS.length} Pieces</span>
            <h2 id="collection-heading" className="heading-editorial">
              The Collection
            </h2>
            <p className="body-lead">Timeless gold &amp; sterling silver pieces, crafted for every generation.</p>
          </div>

          <div className="audience-pills" role="group" aria-label="Filter by audience">
            {AUDIENCE_PILLS.map((audience) => {
              const isSelected = (audience === 'All' && !activeAudience) || activeAudience === audience;
              return (
                <button
                  key={audience}
                  type="button"
                  className={`audience-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() =>
                    audience === 'All' ? onClearAudience() : onSelectAudience(audience)
                  }
                  aria-pressed={isSelected}
                >
                  {audience}
                </button>
              );
            })}
          </div>
        </LuxuryReveal>

        <div className="filter-bar-wrap">
          <div className="filter-strip" role="tablist" aria-label="Filter collection">
            {COLLECTION_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => onChangeFilter(filter)}
                >
                  {filter}
                  {isActive && (
                    <motion.span
                      layoutId="collectionFilterUnderline"
                      className="filter-tab__underline"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <p className="collection-count">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        <motion.div layout className="product-grid">
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              idx={idx}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div style={{ paddingBlock: '3rem', textAlign: 'center' }}>
            <p className="body-copy">
              No pieces currently match both {activeAudience} and {activeFilter}.
            </p>
            <button
              type="button"
              className="link-editorial"
              style={{ marginTop: '1rem' }}
              onClick={() => {
                onClearAudience();
                onChangeFilter('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function GoldEditSection({ onExploreGold, onSelectProduct }) {
  const railRef = useRef(null);
  const goldProducts = PRODUCTS.filter((p) => p.metal === 'Gold');

  const scrollRail = (direction) => {
    if (!railRef.current) return;
    const distance = railRef.current.clientWidth * 0.72;
    railRef.current.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <section id="gold" className="section section--cream" aria-labelledby="gold-heading">
      <div className="container">
        <LuxuryReveal className="section-header section-header--split">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <span className="eyebrow">{GOLD_EDIT.eyebrow}</span>
            <h2 id="gold-heading" className="heading-editorial">
              {GOLD_EDIT.heading}
            </h2>
            <p className="body-lead">{GOLD_EDIT.subheading}</p>
          </div>
          <button type="button" className="link-editorial" onClick={onExploreGold}>
            {GOLD_EDIT.cta}
            <span className="arrow" aria-hidden="true">
              <ArrowRight size={14} strokeWidth={1.5} />
            </span>
          </button>
        </LuxuryReveal>

        <ImageReveal
          src={GOLD_EDIT.heroImage}
          alt={GOLD_EDIT.heroAlt}
          className="editorial-frame editorial-frame--cinema"
          parallax
        />

        <div className="gold-purities">
          {GOLD_EDIT.purities.map((purity, idx) => (
            <LuxuryReveal key={purity.label} className="gold-purity-item" delay={idx * 0.1}>
              <h3 className="gold-purity-item__title">{purity.label}</h3>
              <p className="gold-purity-item__desc">{purity.description}</p>
            </LuxuryReveal>
          ))}
        </div>

        <div className="section-header section-header--split" style={{ marginBottom: '1.5rem' }}>
          <span className="eyebrow">Selected Gold Pieces</span>
          <div className="gallery-controls">
            <button
              type="button"
              className="gallery-arrow-btn"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll gold gallery left"
            >
              <ArrowLeft size={16} strokeWidth={1.4} />
            </button>
            <button
              type="button"
              className="gallery-arrow-btn"
              onClick={() => scrollRail(1)}
              aria-label="Scroll gold gallery right"
            >
              <ArrowRight size={16} strokeWidth={1.4} />
            </button>
          </div>
        </div>

        <div ref={railRef} className="h-scroll" aria-label="Gold jewellery gallery">
          {goldProducts.map((product, idx) => (
            <div key={product.id} className="h-scroll__item">
              <ProductCard
                product={product}
                idx={idx}
                onSelectProduct={onSelectProduct}
                surfaceColor="var(--stone)"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SilverEditSection({ onExploreSilver, onSelectProduct }) {
  const railRef = useRef(null);
  const silverProducts = PRODUCTS.filter((p) => p.metal === 'Silver');

  const scrollRail = (direction) => {
    if (!railRef.current) return;
    const distance = railRef.current.clientWidth * 0.72;
    railRef.current.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <section id="silver" className="section section--offwhite" aria-labelledby="silver-heading">
      <div className="container">
        <LuxuryReveal className="section-header section-header--split">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <span className="eyebrow eyebrow--silver">{SILVER_EDIT.eyebrow}</span>
            <h2 id="silver-heading" className="heading-editorial">
              {SILVER_EDIT.heading}
            </h2>
            <p className="body-lead">{SILVER_EDIT.subheading}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button type="button" className="link-editorial" onClick={onExploreSilver}>
              {SILVER_EDIT.cta}
              <span className="arrow" aria-hidden="true">
                <ArrowRight size={14} strokeWidth={1.5} />
              </span>
            </button>
            <div className="gallery-controls">
              <button
                type="button"
                className="gallery-arrow-btn"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll silver gallery left"
              >
                <ArrowLeft size={16} strokeWidth={1.4} />
              </button>
              <button
                type="button"
                className="gallery-arrow-btn"
                onClick={() => scrollRail(1)}
                aria-label="Scroll silver gallery right"
              >
                <ArrowRight size={16} strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </LuxuryReveal>

        <div className="silver-types" aria-label="Silver jewellery categories">
          {SILVER_EDIT.categories.map((type) => (
            <span key={type} className="silver-type-label">
              {type}
            </span>
          ))}
        </div>

        <div ref={railRef} className="h-scroll" aria-label="Silver jewellery gallery">
          {silverProducts.map((product, idx) => (
            <div key={product.id} className="h-scroll__item">
              <ProductCard
                product={product}
                idx={idx}
                onSelectProduct={onSelectProduct}
                surfaceColor="#efece4"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SignatureSpotlight({ onSelectProduct }) {
  return (
    <section className="section section--charcoal" aria-labelledby="spotlight-heading">
      <div className="container">
        <div className="split-grid">
          <ImageReveal
            src={SIGNATURE_PIECE.image}
            alt={SIGNATURE_PIECE.imageAlt}
            className="editorial-frame"
            parallax
          />

          <LuxuryReveal className="split-grid__content" delay={0.12}>
            <span className="eyebrow eyebrow--light">{SIGNATURE_PIECE.eyebrow}</span>
            <h2 id="spotlight-heading" className="heading-editorial" style={{ color: 'var(--ivory)' }}>
              {SIGNATURE_PIECE.name}
            </h2>
            <p className="body-lead" style={{ color: 'rgba(250, 248, 244, 0.82)' }}>
              {SIGNATURE_PIECE.description}
            </p>
            <EditorialLine className="hairline hairline--gold" />
            <span
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--gold-light)',
              }}
            >
              {SIGNATURE_PIECE.material}
            </span>
            <button
              type="button"
              className="link-editorial link-editorial--light"
              onClick={() => onSelectProduct(SIGNATURE_PIECE.productDetail)}
            >
              {SIGNATURE_PIECE.cta}
              <span className="arrow" aria-hidden="true">
                <ArrowRight size={14} strokeWidth={1.5} />
              </span>
            </button>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}
