import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from '../utils/motion';

/**
 * Calm, refined scroll reveal for typography and blocks.
 */
export function LuxuryReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  duration = 0.85,
  once = true,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 'some' }}
      transition={{
        duration,
        delay,
        ease: LUXURY_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial image reveal with subtle clip-path / scale settling.
 */
export function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  loading = 'lazy',
  parallax = false,
  scaleAmount = 1.06,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1.02, 1.0]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={prefersReduced ? false : { opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }}
      whileInView={prefersReduced ? {} : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 1.05, delay, ease: LUXURY_EASE }}
    >
      {parallax && !prefersReduced ? (
        <motion.img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className={imgClassName}
          style={{ y: yOffset, scale: imgScale }}
        />
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className={imgClassName}
          initial={prefersReduced ? false : { scale: scaleAmount }}
          whileInView={prefersReduced ? {} : { scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 1.35, delay, ease: LUXURY_EASE }}
        />
      )}
    </motion.div>
  );
}

/**
 * Hairline divider drawing gently from left to right.
 */
export function EditorialLine({ className = 'hairline', delay = 0 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className} aria-hidden="true" />;
  }

  return (
    <motion.div
      className={className}
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 1.0, delay, ease: LUXURY_EASE }}
      style={{ transformOrigin: 'left' }}
    />
  );
}
