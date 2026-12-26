import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle, Search, X } from 'lucide-react';
import { BRAND, NAV_LINKS, PRODUCTS, buildWhatsAppUrl } from '../data/siteContent';
import { LUXURY_EASE } from '../utils/motion';

export function MobileMenu({ isOpen, onClose, onCategorySelect }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handleLink = (link) => {
    onClose();
    if (link.filter && onCategorySelect) {
      onCategorySelect(link.filter);
    }
    setTimeout(() => {
      const target = document.querySelector(link.href);
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    }, 180);
  };

  const fullMenuLinks = [...NAV_LINKS, { label: 'Contact', href: '#contact' }];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="mobile-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '-100%' }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
        >
          <div className="mobile-menu__top">
            <div className="brand-wordmark">
              <span className="brand-logo-wrap brand-logo-wrap--sm">
                <img src={BRAND.logo} alt={BRAND.logoAlt} className="brand-logo-img" />
              </span>
              <span className="brand-wordmark__text">
                <span className="brand-wordmark__main">{BRAND.shortName}</span>
                <span className="eyebrow eyebrow--charcoal" style={{ fontSize: '0.58rem', marginTop: '0.18rem' }}>
                  {BRAND.fullName}
                </span>
              </span>
            </div>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close navigation menu">
              <X size={22} strokeWidth={1.4} />
            </button>
          </div>

          <ul className="mobile-menu__links">
            {fullMenuLinks.map((link, idx) => (
              <motion.li
                key={link.label}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.035, duration: 0.45, ease: LUXURY_EASE }}
              >
                <button type="button" onClick={() => handleLink(link)}>
                  <span>{link.label}</span>
                  <ArrowRight size={18} strokeWidth={1.3} aria-hidden="true" />
                </button>
              </motion.li>
            ))}
          </ul>

          <div className="mobile-menu__footer">
            <a
              href={buildWhatsAppUrl('Hello SRK Jewels, I would like to enquire about your collections.')}
              className="link-editorial"
              target={BRAND.contact.whatsappNumber.includes('X') ? undefined : '_blank'}
              rel={BRAND.contact.whatsappNumber.includes('X') ? undefined : 'noopener noreferrer'}
            >
              WhatsApp Enquiry
              <span className="arrow" aria-hidden="true">
                <ArrowRight size={14} strokeWidth={1.5} />
              </span>
            </a>
            <span>{BRAND.contact.phoneDisplay}</span>
            <span>{BRAND.contact.email}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SearchOverlay({ isOpen, onClose, onSelectProduct }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.material.toLowerCase().includes(trimmed) ||
        item.audience.toLowerCase().includes(trimmed) ||
        item.occasion.toLowerCase().includes(trimmed) ||
        item.categories.some((c) => c.toLowerCase().includes(trimmed)),
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="overlay-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
          <motion.div
            className="search-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Search SRK Jewels catalogue"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -32 }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
          >
            <div className="search-panel__inner">
              <div className="search-bar">
                <Search size={20} strokeWidth={1.4} aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="search"
                  className="search-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search gold, silver, rings, necklaces, men, kids..."
                  aria-label="Search jewellery"
                />
                <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
                  <X size={20} strokeWidth={1.4} />
                </button>
              </div>

              <p
                className="eyebrow eyebrow--charcoal"
                style={{ marginTop: '1.5rem', fontSize: '0.68rem' }}
              >
                {query.trim()
                  ? `${results.length} piece${results.length === 1 ? '' : 's'} found`
                  : 'Curated highlights'}
              </p>

              {results.length > 0 ? (
                <div className="search-results">
                  {results.slice(0, 8).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="product-item"
                      onClick={() => {
                        onClose();
                        onSelectProduct(item);
                      }}
                    >
                      <div className="product-item__media">
                        <img src={item.image} alt={item.alt} loading="lazy" />
                      </div>
                      <div className="product-item__meta">
                        <span className="product-item__name">{item.name}</span>
                        <span className="product-item__material">{item.material}</span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="body-copy" style={{ marginTop: '1.5rem' }}>
                  No pieces matched “{query}”. Try searching for 22K Gold, 925 Sterling Silver, Earrings, or Kids.
                </p>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function ProductDetailDrawer({ product, onClose }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!product) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            className="overlay-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
          <motion.aside
            className="detail-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            animate={{ x: 0, opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
          >
            <div className="detail-drawer__header">
              <span className="eyebrow eyebrow--charcoal" style={{ fontSize: '0.68rem' }}>
                Piece Overview
              </span>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close piece details">
                <X size={20} strokeWidth={1.4} />
              </button>
            </div>

            <div className="detail-drawer__media">
              <img src={product.image} alt={product.alt} />
            </div>

            <div className="detail-drawer__body">
              <span className="eyebrow">{product.material}</span>
              <h2 className="detail-drawer__title">{product.name}</h2>
              <p className="body-copy">{product.description}</p>

              <div className="detail-drawer__specs">
                <div className="detail-drawer__spec-row">
                  <span>Material</span>
                  <span>{product.material}</span>
                </div>
                <div className="detail-drawer__spec-row">
                  <span>Designed For</span>
                  <span>{product.audience}</span>
                </div>
                <div className="detail-drawer__spec-row">
                  <span>Occasion</span>
                  <span>{product.occasion}</span>
                </div>
                {product.finish && (
                  <div className="detail-drawer__spec-row">
                    <span>Finish</span>
                    <span>{product.finish}</span>
                  </div>
                )}
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello SRK Jewels, I would like to enquire about the ${product.name} (${product.material}).`,
                )}
                className="btn-luxury"
                style={{ width: '100%', marginTop: '0.5rem' }}
                target={BRAND.contact.whatsappNumber.includes('X') ? undefined : '_blank'}
                rel={BRAND.contact.whatsappNumber.includes('X') ? undefined : 'noopener noreferrer'}
                onClick={() => {
                  if (BRAND.contact.whatsappNumber.includes('X')) {
                    onClose();
                  }
                }}
              >
                <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                Enquire on WhatsApp
              </a>

              <p style={{ fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.55 }}>
                Availability, weight options, and private viewing details are shared directly by SRK Jewels upon enquiry.
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
