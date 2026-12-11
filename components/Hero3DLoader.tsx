'use client';

export default function Hero3DLoader() {
  return (
    <style jsx global>{`
      /* Single unified hero section */
      main > section:first-of-type {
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

      /* Flatten any intermediate grid/flex wrapper so text and globe share the exact same box */
      main > section:first-of-type > div:has(h1):has(.hero3d),
      main > section:first-of-type > div:has(h1):has(.hero3d-fallback) {
        position: static !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        width: 100% !important;
        max-width: 820px !important;
        margin: 0 auto !important;
      }

      /* Text block sits ON TOP of the globe */
      main > section:first-of-type div:has(> h1) {
        position: relative !important;
        z-index: 10 !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        text-align: center !important;
        max-width: 800px !important;
        width: 100% !important;
        margin: 0 auto !important;
      }

      /* Center CTA buttons and stats row */
      main > section:first-of-type div:has(> a),
      main > section:first-of-type div:has(> button) {
        position: relative !important;
        z-index: 10 !important;
        justify-content: center !important;
      }

      /* Pull the 3D wrapper out of document flow so it NEVER pushes below the text */
      main > section:first-of-type div:has(> .hero3d),
      main > section:first-of-type div:has(> .hero3d-fallback) {
        position: absolute !important;
        top: 0 !important;
        left: 50% !important;
        transform: translateX(-50%) !important;
        width: 100vw !important;
        max-width: 100vw !important;
        height: 100% !important;
        min-height: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        z-index: 1 !important;
        pointer-events: none !important;
        opacity: 0.45 !important;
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

      /* Smooth bottom fade so the Northern Hemisphere horizon dissolves cleanly */
      main > section:first-of-type::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
          to bottom,
          rgba(10, 10, 14, 0.15) 0%,
          rgba(10, 10, 14, 0.35) 55%,
          rgba(10, 10, 14, 0.96) 100%
        );
        z-index: 2;
        pointer-events: none;
      }

      /* Floating tech cards framed gently around the globe */
      .hero3d-badges {
        position: absolute;
        inset: 0;
        max-width: 1140px;
        width: 100%;
        margin: 0 auto;
        z-index: 4;
        pointer-events: none;
      }

      .hero3d-badge {
        position: absolute;
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.35rem 0.8rem;
        border-radius: 9999px;
        background: rgba(16, 16, 22, 0.7);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: rgba(244, 246, 255, 0.85);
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

      /* Keep bottom hero ticker cleanly spaced at the bottom of the same section */
      main > section:first-of-type > div:last-child:not(:has(h1)):not(:has(.hero3d)) {
        position: relative !important;
        z-index: 10 !important;
        width: 100% !important;
        margin-top: 2.5rem !important;
        gap: 1.5rem !important;
        justify-content: center !important;
      }

      @media (max-width: 640px) {
        .hero3d-badge:nth-child(3),
        .hero3d-badge:nth-child(4) {
          display: none;
        }
      }
    `}</style>
  );
}
