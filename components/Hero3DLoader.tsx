'use client';

import { useEffect, useRef } from 'react';

/**
 * Self-contained hero headline + interactive dotted globe.
 * Replace the previous Hero3DLoader.tsx with this file.
 */
export default function Hero3DLoader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, velocityX: 0, velocityY: 0 });
  const rotationRef = useRef({ x: -0.18, y: 0.25 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let raf = 0;
    const points: { x: number; y: number; z: number }[] = [];
    const rows = 31;
    const cols = 58;

    // Evenly distributed points on a sphere using a Fibonacci-like layout.
    const total = rows * cols;
    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      points.push({ x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius });
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);
      const { x: rotX, y: rotY } = rotationRef.current;
      const radius = Math.min(width * 0.39, height * 0.43, 230);
      const cx = width / 2;
      const cy = height / 2;
      const sinX = Math.sin(rotX);
      const cosX = Math.cos(rotX);
      const sinY = Math.sin(rotY);
      const cosY = Math.cos(rotY);

      // A very faint white outline gives the dotted sphere a clean silhouette.
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.045)';
      ctx.lineWidth = 1;
      ctx.stroke();

      for (const point of points) {
        const x1 = point.x * cosY - point.z * sinY;
        const z1 = point.x * sinY + point.z * cosY;
        const y2 = point.y * cosX - z1 * sinX;
        const z2 = point.y * sinX + z1 * cosX;
        const perspective = 1.18 / (1.18 - z2 * 0.22);
        const px = cx + x1 * radius * perspective;
        const py = cy + y2 * radius * perspective;
        const depth = (z2 + 1) / 2;
        const alpha = 0.13 + depth * 0.48;
        const dot = 0.55 + depth * 1.05;
        ctx.beginPath();
        ctx.arc(px, py, dot, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,248,255,${alpha})`;
        ctx.fill();
      }

      const drag = dragRef.current;
      if (!drag.active) {
        rotationRef.current.y += 0.0027 + drag.velocityX * 0.00008;
        rotationRef.current.x += drag.velocityY * 0.00006;
        drag.velocityX *= 0.96;
        drag.velocityY *= 0.96;
      }
      raf = requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const dx = e.clientX - drag.lastX;
    const dy = e.clientY - drag.lastY;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    drag.velocityX = dx;
    drag.velocityY = dy;
    rotationRef.current.y += dx * 0.008;
    rotationRef.current.x += dy * 0.008;
  };

  const onPointerUp = () => { dragRef.current.active = false; };

  return (
    <section className="clint-hero-visual" aria-label="Clint-Le-Site introduction">
      <h1 className="clint-hero-heading">
        Digital experiences<br />
        <span>designed to move you.</span>
      </h1>
      <div className="clint-globe-wrap">
        <canvas
          ref={canvasRef}
          className="clint-dotted-globe"
          aria-label="Interactive rotating dotted globe. Drag or touch to rotate."
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />
      </div>
      <style jsx>{`
        .clint-hero-visual {
          width: 100%;
          min-height: 590px;
          padding: clamp(54px, 8vw, 100px) 20px 34px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: transparent;
          color: #f7f8fb;
          text-align: center;
        }
        .clint-hero-heading {
          position: relative;
          z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
          font-family: var(--font-syne), 'Syne', sans-serif;
          font-size: clamp(3rem, 8.3vw, 7.5rem);
          font-weight: 800;
          line-height: 0.98;
          letter-spacing: -0.065em;
          text-wrap: balance;
        }
        .clint-hero-heading span { color: rgba(247, 248, 251, 0.78); }
        .clint-globe-wrap {
          width: min(100%, 560px);
          height: clamp(290px, 43vw, 480px);
          margin: 20px auto 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .clint-dotted-globe {
          display: block;
          width: 100%;
          height: 100%;
          cursor: grab;
          touch-action: none;
          user-select: none;
          -webkit-user-select: none;
          outline: none;
        }
        .clint-dotted-globe:active { cursor: grabbing; }
        @media (max-width: 640px) {
          .clint-hero-visual { min-height: 480px; padding-top: 62px; }
          .clint-hero-heading { font-size: clamp(2.65rem, 12vw, 4.3rem); }
          .clint-globe-wrap { height: 320px; margin-top: 10px; }
        }
      `}</style>
    </section>
  );
}
