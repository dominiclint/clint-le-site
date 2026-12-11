'use client';

import { useEffect, useRef } from 'react';

export default function Hero3DLoader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, velocityX: 0, velocityY: 0 });
  const rotationRef = useRef({ x: -0.22, y: 0.35 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    const points: { x: number; y: number; z: number; accent: boolean }[] = [];
    const total = 1500;

    // Evenly distributed points on a sphere using a Fibonacci layout
    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        accent: i % 19 === 0, // Subtle lime-green highlight nodes
      });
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
      ctx.clearRect(0, 0, width, height);
      const { x: rotX, y: rotY } = rotationRef.current;
      const radius = Math.min(width, height) * 0.42;
      const cx = width / 2;
      const cy = height / 2;

      if (radius <= 0) {
        raf = requestAnimationFrame(render);
        return;
      }

      // Soft ambient radial glow behind the globe
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.15);
      glow.addColorStop(0, 'rgba(200, 255, 0, 0.08)');
      glow.addColorStop(0.6, 'rgba(200, 255, 0, 0.02)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Clean outer silhouette ring
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(200, 255, 0, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const sinX = Math.sin(rotX);
      const cosX = Math.cos(rotX);
      const sinY = Math.sin(rotY);
      const cosY = Math.cos(rotY);

      for (const point of points) {
        const x1 = point.x * cosY - point.z * sinY;
        const z1 = point.x * sinY + point.z * cosY;
        const y2 = point.y * cosX - z1 * sinX;
        const z2 = point.y * sinX + z1 * cosX;

        const perspective = 1.25 / (1.25 - z2 * 0.25);
        const px = cx + x1 * radius * perspective;
        const py = cy + y2 * radius * perspective;
        const depth = (z2 + 1) / 2;

        ctx.beginPath();
        if (point.accent && depth > 0.45) {
          ctx.arc(px, py, 1.3 + depth * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200, 255, 0, ${0.35 + depth * 0.65})`;
        } else {
          ctx.arc(px, py, 0.6 + depth * 1.0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 248, 255, ${0.12 + depth * 0.55})`;
        }
        ctx.fill();
      }

      const drag = dragRef.current;
      if (!drag.active) {
        rotationRef.current.y += 0.0025 + drag.velocityX * 0.00008;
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

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '420px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive rotating 3D globe. Drag or touch to rotate."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          cursor: 'grab',
          touchAction: 'none',
          userSelect: 'none',
        }}
      />
    </div>
  );
}
