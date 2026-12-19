import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import Magnetic from './motion/Magnetic';
import { useReducedMotion } from '../motion/useReducedMotion';

export default function Hero() {
  const prefersReduced = useReducedMotion();

  // Refined editorial entrance transition (0.8s – 1.05s total sequence)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.12,
        delayChildren: prefersReduced ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReduced ? 0 : 0.65,
        ease: [0.16, 1, 0.3, 1] as const, // Editorial smooth cubic-bezier curve
      },
    },
  };

  return (
    <section
      id="hero"
      className="surface-dark data-grid-bg section-editorial"
      style={{
        position: 'relative',
        paddingTop: 'clamp(64px, 9vw, 112px)',
        paddingBottom: 'clamp(64px, 9vw, 112px)',
        overflow: 'hidden',
      }}
    >
      <div className="container-editorial" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* 1. Full-Width Editorial Masthead Bar */}
          <motion.div
            variants={itemVariants}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              paddingBottom: '18px',
              marginBottom: '36px',
              borderBottom: '1px solid var(--border-dark)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="mono-tag" style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: 600 }}>
                COMPUTER TECHNOLOGY · DATA &amp; AI
              </span>
              <span style={{ width: '28px', height: '1px', backgroundColor: 'var(--accent-subtle)' }} />
              <span className="mono-tag" style={{ fontSize: '11px', color: 'var(--accent-subtle)' }}>
                2026 EDITION
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent)',
                  display: 'inline-block',
                }}
                aria-hidden="true"
              />
              <span className="mono-tag" style={{ fontSize: '11px', color: 'var(--accent-subtle)' }}>
                DATA ANALYTICS · MACHINE LEARNING
              </span>
            </div>
          </motion.div>

          {/* 2. Wide Editorial Headline */}
          <motion.h1
            variants={itemVariants}
            className="serif-display"
            style={{
              fontSize: 'clamp(42px, 6.4vw, 84px)',
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: 'var(--text-light)',
              maxWidth: '980px',
              marginBottom: '40px',
            }}
          >
            Turning fragmented datasets into{' '}
            <em
              style={{
                fontStyle: 'italic',
                fontWeight: 300,
                color: 'var(--bg-surface)',
                display: 'inline-block',
                borderBottom: '2px solid var(--accent)',
                paddingBottom: '2px',
              }}
            >
              decisive intelligence.
            </em>
          </motion.h1>

          {/* 3. Anchored Split Footer: Narrative & Actions */}
          <motion.div
            variants={itemVariants}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '32px',
              paddingTop: '28px',
              borderTop: '1px solid var(--border-dark)',
            }}
          >
            <p
              style={{
                fontSize: 'clamp(15px, 1.35vw, 17.5px)',
                color: 'var(--border-light)',
                lineHeight: 1.65,
                fontWeight: 400,
                maxWidth: '560px',
                margin: 0,
              }}
            >
              I design reproducible SQL pipelines, predictive risk algorithms, and GenAI-powered automation agents that bridge mathematical modeling with executive enterprise outcomes.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <Magnetic strength={0.18}>
                <a href="#projects" className="btn-editorial-primary" aria-label="Explore Selected Projects">
                  EXPLORE SELECTED WORK <ArrowDownRight size={15} />
                </a>
              </Magnetic>

              <Magnetic strength={0.18}>
                <a href="#contact" className="btn-editorial-ghost-dark" aria-label="Navigate to Contact Section">
                  CONTACT ME <ArrowUpRight size={15} />
                </a>
              </Magnetic>

              <Magnetic strength={0.18}>
                <a
                  href={`${import.meta.env.BASE_URL}Richard_AT_Resume.pdf`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial-ghost-dark"
                  style={{ borderColor: 'var(--accent-subtle)' }}
                  aria-label="Download Verified Resume PDF"
                >
                  RESUME <Download size={14} />
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
