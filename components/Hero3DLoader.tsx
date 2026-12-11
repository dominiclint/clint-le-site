'use client';
import dynamic from 'next/dynamic';

const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false });

export default function Hero3DLoader() {
  return (
    <>
      <style jsx global>{`
        /* Stack hero section cleanly and remove top dead space */
        main > section:first-of-type {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          text-align: center !important;
          padding-top: clamp(2.5rem, 6vw, 4.5rem) !important;
          padding-bottom: 0 !important;
          overflow-x: hidden !important;
        }

        /* Text column sits first and centered */
        main > section:first-of-type > div:has(h1) {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          text-align: center !important;
          max-width: 820px !important;
          margin: 0 auto !important;
          order: 1 !important;
          z-index: 2 !important;
        }

        /* Center CTA buttons and stats row */
        main > section:first-of-type div:has(> a),
        main > section:first-of-type div:has(> button) {
          justify-content: center !important;
        }

        /* Visual wrapper below text, full width */
        main > section:first-of-type > div:not(:has(h1)),
        .hero3d-stage {
          position: relative !important;
          order: 2 !important;
          width: 100vw !important;
          max-width: 100vw !important;
          min-height: clamp(340px, 50vw, 560px) !important;
          height: clamp(340px, 50vw, 560px) !important;
          margin-left: calc(50% - 50vw) !important;
          margin-right: calc(50% - 50vw) !important;
          margin-top: 1.5rem !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }

        /* Keep existing UI/UX, BRAND, NEXT.JS pills from wrapping vertically */
        main > section:first-of-type > div:not(:has(h1)) span,
        main > section:first-of-type > div:not(:has(h1)) div[class*="pill"],
        main > section:first-of-type > div:not(:has(h1)) div[class*="badge"],
        main > section:first-of-type > div:not(:has(h1)) div[class*="card"],
        .hero3d-badge {
          white-space: nowrap !important;
          width: max-content !important;
          z-index: 3 !important;
        }

        .hero3d,
        .hero3d-fallback {
          position: absolute !important;
          inset: 0 !important;
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          z-index: 1 !important;
        }

        .hero3d-badges {
          position: absolute;
          inset: 0;
          pointer-events: none;
          max-width: 1100px;
          margin: 0 auto;
          z-index: 3;
        }

        .hero3d-badge {
          position: absolute;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.45rem 0.95rem;
          border-radius: 9999px;
          background: rgba(16, 16, 22, 0.78);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #f4f6ff;
          font-size: clamp(0.7rem, 1.6vw, 0.82rem);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.45);
          animation: heroFloat 5s ease-in-out infinite;
        }

        .hero3d-badge::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #c6ff4d;
        }

        .hero3d-badge:nth-child(even)::before {
          background: #9b72ff;
        }

        .hero3d-badge:nth-child(2) { animation-delay: -1.3s; }
        .hero3d-badge:nth-child(3) { animation-delay: -2.6s; }
        .hero3d-badge:nth-child(4) { animation-delay: -3.8s; }

        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
      `}</style>
      <div className="hero3d-stage">
        <Hero3D />
      </div>
    </>
  );
}
