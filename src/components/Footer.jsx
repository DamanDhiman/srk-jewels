import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/siteContent';
import { LUXURY_EASE } from '../utils/motion';

/* Lucide-matched 1.45-stroke line icons for social brands removed in lucide-react v1+ */
function InstagramGlyph() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const MINIMAL_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Gold', href: '#gold' },
  { label: 'Silver', href: '#silver' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const prefersReduced = useReducedMotion();

  const handleAnchor = (e, href) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const whatsappExternal = !BRAND.contact.whatsappNumber.includes('X');
  const socialActions = [
    {
      label: 'Instagram',
      href: BRAND.contact.instagramUrl,
      external: true,
      icon: <InstagramGlyph />,
    },
    {
      label: 'Facebook',
      href: BRAND.contact.facebookUrl,
      external: true,
      icon: <FacebookGlyph />,
    },
    {
      label: 'WhatsApp',
      href: buildWhatsAppUrl('Hello SRK Jewels, I would like to connect.'),
      external: whatsappExternal,
      icon: <MessageCircle size={17} strokeWidth={1.45} aria-hidden="true" />,
    },
    {
      label: 'Call SRK Jewels',
      href: BRAND.contact.phoneHref,
      external: false,
      icon: <Phone size={16} strokeWidth={1.45} aria-hidden="true" />,
    },
    {
      label: 'Email SRK Jewels',
      href: `mailto:${BRAND.contact.email}`,
      external: false,
      icon: <Mail size={16} strokeWidth={1.45} aria-hidden="true" />,
    },
    {
      label: 'Store Location',
      href: BRAND.contact.googleMapsUrl,
      external: false,
      icon: <MapPin size={16} strokeWidth={1.45} aria-hidden="true" />,
    },
  ];

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <motion.div
          className="footer-main"
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <a
            href="#home"
            className="footer-brand"
            onClick={(e) => handleAnchor(e, '#home')}
            aria-label={`${BRAND.shortName} — ${BRAND.fullName}`}
          >
            <span className="footer-brand__logo">
              <img src={BRAND.logo} alt={BRAND.logoAlt} />
            </span>
            <span className="footer-brand__text">
              <span className="footer-brand__name">{BRAND.shortName}</span>
              <span className="footer-brand__full">{BRAND.fullName}</span>
            </span>
          </a>

          <nav className="footer-nav" aria-label="Footer navigation">
            {MINIMAL_LINKS.map((link, idx) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="footer-nav__link"
                onClick={(e) => handleAnchor(e, link.href)}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: 0.05 * idx, ease: LUXURY_EASE }}
                whileHover={prefersReduced ? undefined : { y: -1 }}
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          <div className="footer-social-icons" aria-label="Contact and social links">
            {socialActions.map((item, idx) => (
              <motion.a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className="footer-icon-link"
                onClick={(e) => {
                  if (!item.external && item.href.startsWith('#')) {
                    handleAnchor(e, item.href);
                  }
                }}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: 0.08 + 0.04 * idx, ease: LUXURY_EASE }}
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="footer-rule"
          aria-hidden="true"
          initial={prefersReduced ? false : { scaleX: 0, opacity: 0.3 }}
          whileInView={prefersReduced ? {} : { scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          style={{ transformOrigin: 'left' }}
        />

        <motion.div
          className="footer-bottom"
          initial={prefersReduced ? false : { opacity: 0 }}
          whileInView={prefersReduced ? {} : { opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, delay: 0.12, ease: LUXURY_EASE }}
        >
          <p className="footer-copyright">
            © {BRAND.copyrightYear} {BRAND.shortName}. All Rights Reserved.
          </p>

          <motion.button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          >
            <span>Top</span>
            <ArrowUp size={13} strokeWidth={1.5} aria-hidden="true" />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
}
