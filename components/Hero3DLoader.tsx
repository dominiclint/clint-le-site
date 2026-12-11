'use client';

export default function Hero3DLoader() {
  return (
    <style jsx global>{`
      /* Hide the 3D container and its parent right-hand column */
      .hero3d,
      .hero3d-fallback,
      *:has(> .hero3d),
      *:has(> .hero3d-fallback) {
        display: none !important;
      }

      /* Center the hero section content */
      main > section:first-of-type,
      main > section:first-of-type > div {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        text-align: center !important;
        margin-left: auto !important;
        margin-right: auto !important;
      }

      /* Center the CTA buttons and stats row inside the hero */
      main > section:first-of-type div:has(> a),
      main > section:first-of-type div:has(> button) {
        justify-content: center !important;
      }
    `}</style>
  );
}
