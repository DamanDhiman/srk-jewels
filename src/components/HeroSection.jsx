import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { BRAND, HERO_CONTENT } from '../data/siteContent';
import { LUXURY_EASE } from '../utils/motion';

export function HeroSection() {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.06]);

  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" ref={heroRef} className="hero" aria-label="Featured campaign">
      <motion.div
        className="hero__media"
        style={prefersReduced ? undefined : { y: mediaY, scale: mediaScale }}
        initial={prefersReduced ? false : { opacity: 0.25, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1.0 }}
        transition={{ duration: 1.5, ease: LUXURY_EASE }}
      >
        <picture className="hero__picture">
          <source media="(min-width: 768px)" srcSet={HERO_CONTENT.desktopImage} />
          <img
            src={HERO_CONTENT.mobileImage}
            alt={HERO_CONTENT.imageAlt}
            className="hero__img"
            fetchPriority="high"
            decoding="sync"
          />
        </picture>
      </motion.div>

      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__inner">
          <motion.div
            className="hero__brand-badge"
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: LUXURY_EASE }}
          >
            <span className="hero__logo-medallion">
              <img src={BRAND.logo} alt={BRAND.logoAlt} />
            </span>
            <span className="eyebrow eyebrow--light">{HERO_CONTENT.label}</span>
          </motion.div>

          <motion.h1
            className="hero__title"
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.34, ease: LUXURY_EASE }}
          >
            {HERO_CONTENT.headlineLine1}
            <br />
            {HERO_CONTENT.headlineLine2}
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: LUXURY_EASE }}
          >
            {HERO_CONTENT.subtitle}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.66, ease: LUXURY_EASE }}
          >
            <button
              type="button"
              className="btn-luxury btn-luxury--light"
              onClick={() => scrollTo('#collections')}
            >
              {HERO_CONTENT.primaryCta}
            </button>
            <button
              type="button"
              className="btn-luxury btn-luxury--light-outline"
              onClick={() => scrollTo('#intro')}
            >
              {HERO_CONTENT.secondaryCta}
            </button>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero__scroll-indicator"
        aria-hidden="true"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.05 }}
      >
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </motion.div>
    </section>
  );
}
