'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';

const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false });

export default function Hero3DLoader() {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const h1 = document.querySelector('h1');
    if (!h1) return;

    // Find the hero container holding the main headline
    const hero = (h1.closest('section') || h1.closest('header') || h1.parentElement?.parentElement) as HTMLElement | null;
    if (!hero) return;

    hero.setAttribute('data-hero-root', 'true');

    // Inject the full-bleed background globe layer right inside the same hero container
    let layer = hero.querySelector('.hero3d-bg-layer') as HTMLElement | null;
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'hero3d-bg-layer';
      hero.prepend(layer);
    }
    setTarget(layer);
  }, []);

  return (
    <>
      <style>{`
        /* Target the exact hero section containing h1 */
        section:has(h1),
        header:has(h1),
        [data-hero-root="true"] {
          position: relative !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          text-align: center !important;
          min-height: clamp(540px, 78vh, 780px) !important;
          padding-top: clamp(4.5rem, 9vh, 7rem) !important;
          padding-bottom: clamp(3rem, 6vh, 4.5rem) !important;
          overflow: hidden !important;
        }

        /* Flatten any 2-column grid wrapper so text & globe overlap in the same box */
        [data-hero-root="true"] > div:not(.hero3d-bg-layer),
        section:has(h1) > div:not(.hero3d-bg-layer) {
          position: relative !important;
          z-index: 10 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          text-align: center !important;
          width: 100% !important;
          max-width: 820px !important;
          margin: 0 auto !important;
        }

        /* Collapse the empty right-hand visual box that pushed the headline down */
        [data-hero-root="true"] div:not(:has(h1)):not(:has(a)):not(:has(button)):not(:has(span)):not(.hero3d-bg-layer):not(.hero3d):not(.hero3d-badges),
        section:has(h1) > div > div:not(:has(h1)):not(:has(a)):not(:has(button)) {
          position: static !important;
          height: 0 !important;
          min-height: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        /* Fix squished UI / UX pill and keep floating badges crisp */
        [data-hero-root="true"] span,
        section:has(h1) span {
          white-space: nowrap !important;
        }

        /* Center CTA buttons and stats row */
        [data-hero-root="true"] div:has(> a),
        [data-hero-root="true"] div:has(> button),
        section:has(h1) div:has(> a),
        section:has(h1) div:has(> button) {
          justify-content: center !important;
        }

        /* Faint full-bleed globe layer behind the headline and tagline */
        .hero3d-bg-layer {
          position: absolute !important;
          inset: 0 !important;
          width: 100vw !important;
          height: 100% !important;
          left: 50% !important;
          transform: translateX(-50%) !important;
          z-index: 1 !important;
          pointer-events: none !important;
          opacity: 0.45 !important;
        }

        /* Bottom fade so the Northern Hemisphere horizon dissolves smoothly */
        .hero3d-bg-layer::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(10, 10, 14, 0.1) 0%,
            rgba(10, 10, 14, 0.3) 55%,
            rgba(10, 10, 14, 0.96) 100%
          );
          z-index: 2;
          pointer-events: none;
        }

        .hero3d,
        .hero3d-fallback,
        .hero3d canvas {
          position: absolute !important;
          inset: 0 !important;
          display: block !important;
          width: 100% !important;
          height: 100% !important;
        }

        /* Floating tech cards framed around the edges */
        .hero3d-badges {
          position: absolute;
          inset: 0;
          max-width: 1140px;
          width: 100%;
          margin: 0 auto;
          z-index: 3;
          pointer-events: none;
        }

        .hero3d-badge {
          position: absolute;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.35rem 0.8rem;
          border-radius: 9999px;
          background: rgba(16, 16, 22, 0.72);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: rgba(244, 246, 255, 0.88);
          font-size: clamp(0.64rem, 1.3vw, 0.76rem);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          white-space: nowrap;
          animation: heroFloat 5s ease-in-out infinite;
        }

        .hero3d-badge::before {
          content: '';
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #c6ff4d;
        }

        .hero3d-badge:nth-child(even)::before {
          background: #9b72ff;
        }

        .hero3d-badge:nth-child(2) { animation-delay: -1.4s; }
        .hero3d-badge:nth-child(3) { animation-delay: -2.7s; }
        .hero3d-badge:nth-child(4) { animation-delay: -3.9s; }

        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }

        @media (max-width: 640px) {
          .hero3d-badge:nth-child(3),
          .hero3d-badge:nth-child(4) {
            display: none;
          }
        }
      `}</style>
      {target ? createPortal(<Hero3D />, target) : null}
    </>
  );
}
