import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  BRAND,
  BRAND_INTRO,
  CRAFTSMANSHIP_STORY,
  EDITORIAL_BANNER,
  GENERATIONS,
  INSTAGRAM_POSTS,
  MATERIALS,
  OCCASIONS,
  TESTIMONIALS,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { EditorialLine, ImageReveal, LuxuryReveal } from './MotionPrimitives';
import { LUXURY_EASE } from '../utils/motion';

export function BrandIntroSection() {
  const prefersReduced = useReducedMotion();

  const goAbout = () => {
    document.querySelector('#about')?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section id="intro" className="section" aria-labelledby="intro-heading">
      <div className="container">
        <div className="split-grid">
          <ImageReveal
            src={BRAND_INTRO.image}
            alt={BRAND_INTRO.imageAlt}
            className="editorial-frame"
            parallax
          />

          <LuxuryReveal className="split-grid__content" delay={0.12}>
            <span className="eyebrow">{BRAND_INTRO.eyebrow}</span>
            <h2 id="intro-heading" className="heading-editorial">
              {BRAND_INTRO.headingLine1}
              <br />
              {BRAND_INTRO.headingLine2}
            </h2>
            <EditorialLine className="hairline hairline--gold" delay={0.18} />
            <div className="split-grid__paragraphs">
              {BRAND_INTRO.paragraphs.map((text) => (
                <p key={text} className="body-copy">
                  {text}
                </p>
              ))}
            </div>
            <button type="button" className="link-editorial" onClick={goAbout}>
              {BRAND_INTRO.cta}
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

export function OccasionsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="occasions" className="section" aria-labelledby="occasions-heading">
      <div className="container">
        <LuxuryReveal className="section-header section-header--center">
          <span className="eyebrow">Curated By Occasion</span>
          <h2 id="occasions-heading" className="heading-editorial">
            Made For Every Moment
          </h2>
        </LuxuryReveal>

        <div className="occasion-track">
          {OCCASIONS.map((occasion, idx) => (
            <motion.article
              key={occasion.id}
              className="occasion-item"
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: LUXURY_EASE }}
            >
              <div className="occasion-item__media">
                <img src={occasion.image} alt={occasion.alt} loading="lazy" decoding="async" />
              </div>
              <h3 className="occasion-item__title">{occasion.title}</h3>
              <p className="occasion-item__desc">{occasion.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MaterialsSection() {
  return (
    <section className="section section--cream" aria-labelledby="materials-heading">
      <div className="container">
        <LuxuryReveal className="section-header">
          <span className="eyebrow">Fine Metals</span>
          <h2 id="materials-heading" className="heading-editorial">
            Crafted With Precision
          </h2>
        </LuxuryReveal>

        <div className="materials-list">
          {MATERIALS.map((material, idx) => (
            <LuxuryReveal key={material.title} className="material-block" delay={idx * 0.08}>
              <span className="material-block__index">{material.index}</span>
              <h3 className="material-block__title">{material.title}</h3>
              <p className="material-block__desc">{material.description}</p>
            </LuxuryReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CraftsmanshipStorySection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="section section--offwhite" aria-labelledby="about-heading">
      <div className="container">
        <div className="split-grid split-grid--reverse">
          <ImageReveal
            src={CRAFTSMANSHIP_STORY.image}
            alt={CRAFTSMANSHIP_STORY.imageAlt}
            className="editorial-frame split-grid__media"
            parallax
          />

          <LuxuryReveal className="split-grid__content split-grid__media-text" delay={0.12}>
            <span className="eyebrow">{CRAFTSMANSHIP_STORY.eyebrow}</span>
            <h2 id="about-heading" className="heading-editorial">
              {CRAFTSMANSHIP_STORY.headingLine1}
              <br />
              {CRAFTSMANSHIP_STORY.headingLine2}
            </h2>
            <EditorialLine className="hairline hairline--gold" />
            <div className="split-grid__paragraphs">
              {CRAFTSMANSHIP_STORY.paragraphs.map((text) => (
                <p key={text} className="body-copy">
                  {text}
                </p>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem 1.5rem',
                fontSize: '0.74rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
              }}
            >
              {CRAFTSMANSHIP_STORY.pillars.map((pillar) => (
                <span key={pillar}>{pillar}</span>
              ))}
            </div>
            <a
              href="#contact"
              className="link-editorial"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({
                  behavior: prefersReduced ? 'auto' : 'smooth',
                });
              }}
            >
              {CRAFTSMANSHIP_STORY.cta}
              <span className="arrow" aria-hidden="true">
                <ArrowRight size={14} strokeWidth={1.5} />
              </span>
            </a>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}

export function GenerationsSection({ onSelectCategory }) {
  return (
    <section className="section" aria-labelledby="generations-heading">
      <div className="container">
        <LuxuryReveal className="generations-heading">
          <span className="eyebrow">Every Generation</span>
          <h2 id="generations-heading" className="heading-display">
            {GENERATIONS.headingLine1}
            <br />
            {GENERATIONS.headingLine2}
            <br />
            {GENERATIONS.headingLine3}
          </h2>
          <div className="generations-nav" role="group" aria-label="Explore generations">
            {GENERATIONS.items.map((item, idx) => (
              <span key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem' }}>
                <button type="button" onClick={() => onSelectCategory(item.label)}>
                  {item.label}
                </button>
                {idx < GENERATIONS.items.length - 1 && <span aria-hidden="true">|</span>}
              </span>
            ))}
          </div>
        </LuxuryReveal>

        <div className="generations-grid">
          {GENERATIONS.items.map((item, idx) => (
            <LuxuryReveal
              key={item.label}
              className={`gen-tile ${idx === 1 ? 'gen-tile--offset' : ''}`}
              delay={idx * 0.1}
            >
              <button
                type="button"
                onClick={() => onSelectCategory(item.label)}
                style={{ width: '100%', textAlign: 'left' }}
              >
                <div className="gen-tile__media">
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                </div>
                <p className="gen-tile__caption">{item.label}</p>
              </button>
            </LuxuryReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EditorialBannerSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="banner-editorial" aria-labelledby="banner-heading">
      <div className="banner-editorial__media">
        <ImageReveal
          src={EDITORIAL_BANNER.image}
          alt={EDITORIAL_BANNER.imageAlt}
          className="hero__picture"
          imgClassName="hero__img"
          parallax
        />
      </div>
      <div className="banner-editorial__scrim" aria-hidden="true" />
      <LuxuryReveal className="banner-editorial__content">
        <span className="eyebrow eyebrow--light">{EDITORIAL_BANNER.eyebrow}</span>
        <h2 id="banner-heading" className="heading-display" style={{ color: 'var(--ivory)' }}>
          {EDITORIAL_BANNER.headingLine1}
          <br />
          {EDITORIAL_BANNER.headingLine2}
        </h2>
        <a
          href="#collections"
          className="link-editorial link-editorial--light"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#collections')?.scrollIntoView({
              behavior: prefersReduced ? 'auto' : 'smooth',
            });
          }}
        >
          {EDITORIAL_BANNER.cta}
          <span className="arrow" aria-hidden="true">
            <ArrowRight size={14} strokeWidth={1.5} />
          </span>
        </a>
      </LuxuryReveal>
    </section>
  );
}

export function SocialShowcaseSection() {
  return (
    <section className="section section--offwhite" aria-labelledby="social-heading">
      <div className="container">
        <LuxuryReveal className="section-header section-header--center">
          <span className="eyebrow">Journal & Inspiration</span>
          <h2 id="social-heading" className="heading-editorial">
            Follow The World Of SRK Jewels
          </h2>
          <p className="body-lead" style={{ maxWidth: '48ch' }}>
            Discover new pieces, styling inspiration and moments from SRK Jewels.
          </p>
        </LuxuryReveal>

        <div className="social-grid">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <LuxuryReveal key={post.id} delay={(idx % 3) * 0.06}>
              <a
                href={BRAND.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-tile"
                aria-label={`View on Instagram: ${post.alt}`}
              >
                <img src={post.image} alt={post.alt} loading="lazy" decoding="async" />
              </a>
            </LuxuryReveal>
          ))}
        </div>

        <LuxuryReveal className="social-footer">
          <span className="social-handle">{BRAND.instagramHandle}</span>
          <a
            href={BRAND.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial"
          >
            Follow Us
            <span className="arrow" aria-hidden="true">
              <ArrowRight size={14} strokeWidth={1.5} />
            </span>
          </a>
        </LuxuryReveal>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -45) {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    } else if (info.offset.x > 45) {
      setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    }
  };

  return (
    <section className="section section--cream" aria-labelledby="testimonials-heading">
      <div className="container">
        <LuxuryReveal className="section-header section-header--center">
          <span className="eyebrow">Reflections</span>
          <h2 id="testimonials-heading" className="heading-editorial">
            What Our Clients Say
          </h2>
        </LuxuryReveal>

        {/* Desktop editorial row */}
        <div className="testimonials-desktop">
          {TESTIMONIALS.map((item, idx) => (
            <LuxuryReveal key={item.id} className="testimonial-entry" delay={idx * 0.1}>
              <span className="testimonial-mark" aria-hidden="true">
                “
              </span>
              <p className="testimonial-quote">{item.quote}</p>
              <span className="testimonial-author">{item.author}</span>
            </LuxuryReveal>
          ))}
        </div>

        {/* Mobile swipeable carousel */}
        <div className="testimonials-mobile">
          <div style={{ overflow: 'hidden', borderTop: '1px solid var(--line)', paddingTop: '2.25rem' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={TESTIMONIALS[activeIndex].id}
                className="testimonial-entry"
                style={{ textAlign: 'center', alignItems: 'center' }}
                drag={prefersReduced ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.42, ease: LUXURY_EASE }}
              >
                <span className="testimonial-mark" aria-hidden="true">
                  “
                </span>
                <p className="testimonial-quote" style={{ maxWidth: '38ch' }}>
                  {TESTIMONIALS[activeIndex].quote}
                </p>
                <span className="testimonial-author">{TESTIMONIALS[activeIndex].author}</span>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="testimonial-dots" role="tablist" aria-label="Select testimonial">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show quote ${idx + 1}`}
                className={`testimonial-dot ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactCtaSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <LuxuryReveal className="contact-cta">
          <span className="eyebrow">Visit Our Store</span>
          <h2 id="contact-heading" className="heading-editorial">
            Find Your Next
            <br />
            Signature Piece
          </h2>
          <p className="body-lead" style={{ maxWidth: '46ch' }}>
            Discover jewellery designed to become part of your story.
          </p>
          <div className="contact-cta__actions">
            <a
              href="#collections"
              className="btn-luxury"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#collections')?.scrollIntoView({
                  behavior: prefersReduced ? 'auto' : 'smooth',
                });
              }}
            >
              Explore Collection
            </a>
            <a
              href={buildWhatsAppUrl('Hello SRK Jewels, I would like to schedule a consultation or store visit.')}
              className="btn-luxury btn-luxury--outline"
              target={BRAND.contact.whatsappNumber.includes('X') ? undefined : '_blank'}
              rel={BRAND.contact.whatsappNumber.includes('X') ? undefined : 'noopener noreferrer'}
            >
              Contact Us
            </a>
          </div>

          <div className="store-info-grid">
            <div className="store-info-col">
              <span className="store-info-col__label">
                <MapPin size={13} strokeWidth={1.5} aria-hidden="true" />
                Address
              </span>
              <p className="store-info-col__value">
                {BRAND.contact.address}
                <br />
                {BRAND.contact.cityLine}
              </p>
            </div>
            <div className="store-info-col">
              <span className="store-info-col__label">
                <Phone size={13} strokeWidth={1.5} aria-hidden="true" />
                Phone & WhatsApp
              </span>
              <p className="store-info-col__value">
                <a href={BRAND.contact.phoneHref}>{BRAND.contact.phoneDisplay}</a>
              </p>
            </div>
            <div className="store-info-col">
              <span className="store-info-col__label">
                <Mail size={13} strokeWidth={1.5} aria-hidden="true" />
                Email
              </span>
              <p className="store-info-col__value">
                <a href={`mailto:${BRAND.contact.email}`}>{BRAND.contact.email}</a>
              </p>
            </div>
            <div className="store-info-col">
              <span className="store-info-col__label">
                <Clock size={13} strokeWidth={1.5} aria-hidden="true" />
                Opening Hours
              </span>
              <p className="store-info-col__value">{BRAND.contact.hours}</p>
            </div>
          </div>
        </LuxuryReveal>
      </div>
    </section>
  );
}
