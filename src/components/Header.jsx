import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, MessageCircle, Search } from 'lucide-react';
import { BRAND, NAV_LINKS, buildWhatsAppUrl } from '../data/siteContent';
import { LUXURY_EASE } from '../utils/motion';

export function Header({ onOpenMenu, onOpenSearch, onCategorySelect }) {
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (event, link) => {
    if (link.filter && onCategorySelect) {
      onCategorySelect(link.filter);
    }
    if (link.href.startsWith('#')) {
      event.preventDefault();
      const target = document.querySelector(link.href);
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    }
  };

  return (
    <motion.header
      className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
      initial={prefersReduced ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: LUXURY_EASE }}
      role="banner"
    >
      <div className="site-header__inner">
        <a
          href="#home"
          className="brand-wordmark"
          onClick={(e) => handleNavClick(e, { href: '#home' })}
          aria-label={`${BRAND.shortName} — ${BRAND.fullName}`}
        >
          <span className="brand-logo-wrap">
            <img src={BRAND.logo} alt={BRAND.logoAlt} className="brand-logo-img" />
          </span>
          <span className="brand-wordmark__text">
            <span className="brand-wordmark__main">{BRAND.shortName}</span>
            <span className="brand-wordmark__sub">{BRAND.fullName}</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="header-nav__link"
              onClick={(e) => handleNavClick(e, link)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onOpenSearch}
            aria-label="Search jewellery catalogue"
          >
            <Search size={18} strokeWidth={1.45} />
          </button>
          <a
            href={buildWhatsAppUrl('Hello SRK Jewels, I would like to explore your jewellery collections.')}
            className="icon-btn icon-btn--desktop-only"
            aria-label="Contact SRK Jewels on WhatsApp"
            target={BRAND.contact.whatsappNumber.includes('X') ? undefined : '_blank'}
            rel={BRAND.contact.whatsappNumber.includes('X') ? undefined : 'noopener noreferrer'}
          >
            <MessageCircle size={18} strokeWidth={1.45} />
          </a>
          <button
            type="button"
            className="icon-btn icon-btn--menu"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
          >
            <Menu size={20} strokeWidth={1.45} />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
