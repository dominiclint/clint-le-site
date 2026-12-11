'use client';

export default function Hero3DLoader() {
  return (
    <style jsx global>{`
      /* Single hero section containing both the overlapped globe and centered text */
      main > section:first-of-type {
        position: relative !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        text-align: center !important;
        min-height: clamp(580px, 85vh, 860px) !important;
        padding-top: clamp(5rem, 10vh, 7.5rem) !important;
        padding-bottom: clamp(3rem, 6vh, 5rem) !important;
        overflow: hidden !important;
      }

      /* Hero text content sits ON TOP of the globe */
      main > section:first-of-type > div:has(h1) {
        position: relative !important;
        z-index: 5 !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        text-align: center !important;
        max-width: 820px !important;
        width: 100% !important;
        margin: 0 auto !important;
      }

      /* Center CTA buttons and stats row */
      main > section:first-of-type div:has(> a),
      main > section:first-of-type div:has(> button) {
        justify-content: center !important;
      }

      /* Make the 3D globe wrapper stretch full-bleed BEHIND the text in the same section */
      main > section:first-of-type > div:has(.hero3d),
      main > section:first-of-type > div:has(.hero3d-fallback) {
        position: absolute !important;
        inset: 0 !important;
        width: 100vw !important;
        max-width: 100vw !important;
        height: 100% !important;
        margin-left: calc(50% - 50vw) !important;
        margin-right: calc(50% - 50vw) !important;
        z-index: 1 !important;
        pointer-events: none !important;
        opacity: 0.65 !important;
      }

      /* Soft dark radial vignette behind text so headline remains high-contrast */
      main > section:first-of-type > div:has(.hero3d)::after {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(
          circle at 50% 48%,
          rgba(10, 10, 14, 0.55) 0%,
          rgba(10, 10, 14, 0.2) 55%,
          rgba(10, 10, 14, 0.85) 100%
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

      /* Floating tech cards framed around the edges so they don't cover the headline */
      .hero3d-badges {
        position: absolute;
        inset: 0;
        max-width: 1200px;
        width: 100%;
        margin: 0 auto;
        z-index: 3;
        pointer-events: none;
      }

      .hero3d-badge {
        position: absolute;
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.38rem 0.85rem;
        border-radius: 9999px;
        background: rgba(16, 16, 22, 0.65);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: rgba(244, 246, 255, 0.85);
        font-size: clamp(0.65rem, 1.4vw, 0.78rem);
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

      .hero3d-badge:nth-child(2) { animation-delay: -1.3s; }
      .hero3d-badge:nth-child(3) { animation-delay: -2.6s; }
      .hero3d-badge:nth-child(4) { animation-delay: -3.8s; }
      .hero3d-badge:nth-child(5) { animation-delay: -0.9s; }
      .hero3d-badge:nth-child(6) { animation-delay: -2.1s; }

      @keyframes heroFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-6px); }
      }

      /* Keep bottom hero bar cleanly spaced */
      main > section:first-of-type > div:last-child:not(:has(h1)):not(:has(.hero3d)) {
        position: relative !important;
        z-index: 5 !important;
        width: 100% !important;
        margin-top: 2.5rem !important;
        gap: 1.5rem !important;
        justify-content: center !important;
      }

      /* Mobile: keep side badges tucked near top/bottom corners away from center headline */
      @media (max-width: 640px) {
        .hero3d-badge:nth-child(3),
        .hero3d-badge:nth-child(4) {
          display: none;
        }
      }
    `}</style>
  );
}

