'use client';

export default function Hero3DLoader() {
  return (
    <style jsx global>{`
      /* Stack hero section vertically and center-align text */
      main > section:first-of-type {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        text-align: center !important;
        overflow-x: hidden !important;
        padding-bottom: 0 !important;
      }

      /* Ensure text wrapper sits on top and is centered */
      main > section:first-of-type > div:first-child {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        text-align: center !important;
        max-width: 820px !important;
        margin-left: auto !important;
        margin-right: auto !important;
        z-index: 2 !important;
      }

      /* Center CTA buttons and stats rows */
      main > section:first-of-type div:has(> a),
      main > section:first-of-type div:has(> button) {
        justify-content: center !important;
      }

      /* Make the 3D container full-width underneath the text */
      *:has(> .hero3d),
      *:has(> .hero3d-fallback),
      .hero3d-wrapper {
        position: relative !important;
        width: 100vw !important;
        max-width: 100vw !important;
        margin-left: calc(50% - 50vw) !important;
        margin-right: calc(50% - 50vw) !important;
        margin-top: 2rem !important;
        height: clamp(360px, 55vw, 620px) !important;
        display: block !important;
        order: 2 !important;
      }

      .hero3d,
      .hero3d-fallback {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
      }

      /* Floating tech stack cards over the globe */
      .hero3d-badges {
        position: absolute;
        inset: 0;
        pointer-events: none;
        max-width: 1200px;
        margin: 0 auto;
      }

      .hero3d-badge {
        position: absolute;
        padding: 0.45rem 0.9rem;
        border-radius: 9999px;
        background: rgba(18, 18, 28, 0.72);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(198, 255, 77, 0.35);
        color: #f4f6ff;
        font-size: clamp(0.72rem, 1.8vw, 0.88rem);
        font-weight: 500;
        white-space: nowrap;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        animation: heroFloat 5s ease-in-out infinite;
      }

      .hero3d-badge:nth-child(2) { animation-delay: -1.2s; border-color: rgba(138, 99, 255, 0.5); }
      .hero3d-badge:nth-child(3) { animation-delay: -2.4s; }
      .hero3d-badge:nth-child(4) { animation-delay: -3.6s; border-color: rgba(138, 99, 255, 0.5); }
      .hero3d-badge:nth-child(5) { animation-delay: -0.8s; }
      .hero3d-badge:nth-child(6) { animation-delay: -2.9s; border-color: rgba(138, 99, 255, 0.5); }

      @keyframes heroFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-8px); }
      }

      /* Responsive positioning for small screens */
      @media (max-width: 640px) {
        .hero3d-badge {
          padding: 0.32rem 0.65rem;
        }
      }
    `}</style>
  );
}
