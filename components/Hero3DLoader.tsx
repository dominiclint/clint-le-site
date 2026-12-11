'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';

const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false });

const FLOATING_CARDS = [
  { label: 'Node.js', style: { top: '6%', left: '6%' } },
  { label: 'Next.js', style: { top: '8%', right: '6%' } },
  { label: 'TypeScript', style: { top: '42%', left: '3%' } },
  { label: 'React', style: { top: '44%', right: '3%' } },
  { label: 'UI / UX', style: { bottom: '12%', left: '10%' } },
  { label: 'Three.js', style: { bottom: '10%', right: '10%' } },
];

export default function Hero3DLoader() {
  const [heroEl, setHeroEl] = useState<HTMLElement | null>(null);
  const [bgLayer, setBgLayer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const h1 = document.querySelector('h1');
    if (!h1) return;

    const hero = (h1.closest('section') || h1.parentElement?.parentElement) as HTMLElement | null;
    if (!hero) return;

    hero.setAttribute('data-hero-root', 'true');

    // Remove top spacing from <main> and every wrapper between hero and h1
    const main = hero.closest('main') as HTMLElement | null;
    if (main) {
      main.style.setProperty('padding-top', '0px', 'important');
      main.style.setProperty('margin-top', '0px', 'important');
    }

    let cur: HTMLElement | null = h1.parentElement;
    while (cur && cur !== hero) {
      cur.style.setProperty('padding-top', '0px', 'important');
      cur.style.setProperty('margin-top', '0px', 'important');
      cur = cur.parentElement;
    }

    // Create dedicated faint background layer for the globe
    let layer = hero.querySelector('.hero3d-bg-layer') as HTMLElement | null;
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'hero3d-bg-layer';
      hero.prepend(layer);
    }

    setHeroEl(hero);
    setBgLayer(layer);
  }, []);

  return (
    <>
      <style>{`
        /* Eliminate top gap between menu bar and hero section */
        main {
          padding-top: 0 !important;
          margin-top: 0 !important;
        }

        [data-hero-root="true"],
        section:has(h1) {
          position: relative !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: flex-start !important;
          text-align: center !important;
          min-height: clamp(430px, 62vh, 620px) !important;
          margin-top: 0 !important;
          padding-top: 0.75rem !important;
          padding-bottom: clamp(2rem, 4vh, 3rem) !important;
          overflow: hidden !important;
        }

        /* Keep headline, eyebrow, tagline, CTAs, and stats tightly at the top */
        [data-hero-root="true"] > div:not(.hero3d-bg-layer):not(.hero3d-cards-layer),
        section:has(h1) > div:not(.hero3d-bg-layer):not(.hero3d-cards-layer) {
          position: relative !important;
          z-index: 10 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          text-align: center !important;
          width: 100% !important;
          max-width: 820px !important;
          margin: 0 auto !important;
          padding-top: 0 !important;
        }

        /* Hide the old static visual box (which held UI/UX, BRAND, NEXT.JS & glowing orb) */
        [data-hero-root="true"] div:not(:has(h1)):not(:has(a)):not(:has(button)):not(.hero3d-bg-layer):not(.hero3d):not(.hero3d-cards-layer):not(.hero3d-card-slot),
        section:has(h1) > div > div:not(:has(h1)):not(:has(a)):not(:has(button)) {
          display: none !important;
        }

        /* Center CTA buttons and stats row */
        [data-hero-root="true"] div:has(> a),
        [data-hero-root="true"] div:has(> button),
        section:has(h1) div:has(> a),
        section:has(h1) div:has(> button) {
          justify-content: center !important;
        }

        /* Faint full-bleed globe layer behind the text */
        .hero3d-bg-layer {
          position: absolute !important;
          top: 0 !important;
          bottom: 0 !important;
          left: 50% !important;
          transform: translateX(-50%) !important;
          width: 100vw !important;
          height: 100% !important;
          z-index: 1 !important;
          pointer-events: none !important;
          user-select: none !important;
          touch-action: auto !important;
          opacity: 0.4 !important;
        }

        /* Smooth bottom horizon fade */
        .hero3d-bg-layer::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(10, 10, 14, 0.05) 0%,
            rgba(10, 10, 14, 0.25) 55%,
            rgba(10, 10, 14, 0.96) 100%
          );
          z-index: 2;
          pointer-events: none;
        }

        .hero3d,
        .hero3d canvas {
          position: absolute !important;
          inset: 0 !important;
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          pointer-events: none !important;
          touch-action: auto !important;
        }

        /* Crisp floating cards scattered around the globe (100% bright, never rotates) */
        .hero3d-cards-layer {
          position: absolute !important;
          inset: 0 !important;
          max-width: 1160px !important;
          width: 100% !important;
          margin: 0 auto !important;
          z-index: 6 !important;
          pointer-events: none !important;
          opacity: 1 !important;
        }

        .hero3d-card-slot {
          position: absolute;
        }

        .hero3d-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.42rem 0.92rem;
          border-radius: 9999px;
          background: rgba(20, 20, 30, 0.92);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #ffffff;
          font-size: clamp(0.68rem, 1.3vw, 0.8rem);
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          white-space: nowrap;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
          animation: heroBob 4s ease-in-out infinite;
        }

        .hero3d-badge::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #c6ff4d;
        }

        .hero3d-card-slot:nth-child(even) .hero3d-badge::before {
          background: #9b72ff;
        }

        .hero3d-card-slot:nth-child(2) .hero3d-badge { animation-delay: -1.1s; }
        .hero3d-card-slot:nth-child(3) .hero3d-badge { animation-delay: -2.2s; }
        .hero3d-card-slot:nth-child(4) .hero3d-badge { animation-delay: -3.3s; }
        .hero3d-card-slot:nth-child(5) .hero3d-badge { animation-delay: -0.7s; }
        .hero3d-card-slot:nth-child(6) .hero3d-badge { animation-delay: -1.9s; }

        @keyframes heroBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }

        @media (max-width: 640px) {
          .hero3d-card-slot:nth-child(3),
          .hero3d-card-slot:nth-child(4) {
            display: none;
          }
        }
      `}</style>

      {bgLayer ? createPortal(<Hero3D />, bgLayer) : null}

      {heroEl
        ? createPortal(
            <div className="hero3d-cards-layer" aria-hidden="true">
              {FLOATING_CARDS.map((card) => (
                <div key={card.label} className="hero3d-card-slot" style={card.style}>
                  <span className="hero3d-badge">{card.label}</span>
                </div>
              ))}
            </div>,
            heroEl,
          )
        : null}
    </>
  );
}
