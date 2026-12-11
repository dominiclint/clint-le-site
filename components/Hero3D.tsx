'use client';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const TECH_CARDS = [
  { label: 'Node.js', style: { top: '12%', left: '8%' } },
  { label: 'Next.js', style: { top: '14%', right: '8%' } },
  { label: 'TypeScript', style: { top: '46%', left: '5%' } },
  { label: 'React', style: { top: '48%', right: '5%' } },
];

export default function Hero3D() {
  const mount = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFailed(true);
      return;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 1.35, 8.2);
    camera.lookAt(0, 1.0, 0);

    const globeGroup = new THREE.Group();
    // Position so the Northern Hemisphere crown sits right behind the headline & tagline
    globeGroup.position.set(0, -1.15, 0);
    globeGroup.rotation.x = 0.18;
    scene.add(globeGroup);

    const radius = 3.1;

    // 1. Northern Hemisphere Wireframe Grid (cuts off just below the equator)
    const wireGeo = new THREE.SphereGeometry(radius, 40, 18, 0, Math.PI * 2, 0, Math.PI * 0.54);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x8a63ff,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 2. Digital Dotted World Map on Northern Hemisphere Only (y >= -0.15)
    const dotPositions: number[] = [];
    const totalSamples = 3200;
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalSamples; i++) {
      const y = 1 - (i / (totalSamples - 1)) * 2;
      if (y < -0.12) continue; // Cut off southern hemisphere

      const rAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      const lat = Math.asin(y);
      const lon = theta % (Math.PI * 2);

      // Organic continent dot density
      const mask =
        Math.sin(lat * 3.4 + 0.4) * Math.cos(lon * 2.2) +
        Math.sin(lat * 5.8 - lon * 3.1) * 0.45;
      if (mask < -0.35) continue;

      dotPositions.push(
        Math.cos(theta) * rAtY * radius,
        y * radius,
        Math.sin(theta) * rAtY * radius,
      );
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(dotPositions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: 0xb79cff,
      size: 0.042,
      transparent: true,
      opacity: 0.42,
    });
    globeGroup.add(new THREE.Points(dotGeo, dotMat));

    // 3. Glowing Network Nodes on Northern Hemisphere
    const nodeCoords: THREE.Vector3[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.055, 10, 10);

    for (let i = 0; i < 18; i++) {
      const u = Math.random();
      // Restrict polar angle p to [0.15, PI * 0.52] so all nodes sit on Northern Hemisphere
      const p = 0.15 + Math.random() * (Math.PI * 0.48);
      const theta = 2 * Math.PI * u;

      const pos = new THREE.Vector3(
        radius * Math.sin(p) * Math.cos(theta),
        radius * Math.cos(p),
        radius * Math.sin(p) * Math.sin(theta),
      );
      nodeCoords.push(pos);

      const nodeMesh = new THREE.Mesh(
        nodeGeo,
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0xc6ff4d : 0x9b72ff,
          transparent: true,
          opacity: 0.85,
        }),
      );
      nodeMesh.position.copy(pos);
      globeGroup.add(nodeMesh);
    }

    // 4. Curved Network Connection Arcs across the Northern Hemisphere
    for (let i = 0; i < nodeCoords.length; i++) {
      const start = nodeCoords[i];
      const end = nodeCoords[(i + 3) % nodeCoords.length];
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(radius + dist * 0.2);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
      const arcMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0xc6ff4d : 0x8a63ff,
        transparent: true,
        opacity: 0.26,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));
    }

    // 5. Equator Horizon Glow Ring
    const eqGeo = new THREE.RingGeometry(radius * 0.995, radius * 1.02, 96);
    const eqMat = new THREE.MeshBasicMaterial({
      color: 0x8a63ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.22,
    });
    const equatorRing = new THREE.Mesh(eqGeo, eqMat);
    equatorRing.rotation.x = Math.PI / 2;
    globeGroup.add(equatorRing);

    const resize = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.max(Math.round(rect.width), window.innerWidth);
      const h = Math.max(Math.round(rect.height), 480);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Normal, balanced globe framing across mobile, tablet, and desktop
      camera.position.z = w < 640 ? 9.6 : w < 1024 ? 8.4 : 7.8;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    window.addEventListener('resize', resize);

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / (r.width || 1) - 0.5) * 2;
      target.y = ((e.clientY - r.top) / (r.height || 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = reduce ? 0 : clock.getElapsedTime();
      cur.x += (target.x - cur.x) * 0.04;
      cur.y += (target.y - cur.y) * 0.04;

      globeGroup.rotation.y = t * 0.14 + cur.x * 0.3;
      globeGroup.rotation.x = 0.18 + cur.y * 0.12;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      scene.traverse((o) => {
        const obj = o as THREE.Mesh;
        obj.geometry?.dispose?.();
        const mat = obj.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose?.();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <>
      {failed ? (
        <div className="hero3d-fallback" aria-hidden="true">
          <div className="art-sphere" />
        </div>
      ) : (
        <div ref={mount} className="hero3d" aria-hidden="true" />
      )}
      <div className="hero3d-badges" aria-hidden="true">
        {TECH_CARDS.map((card) => (
          <span key={card.label} className="hero3d-badge" style={card.style}>
            {card.label}
          </span>
        ))}
      </div>
    </>
  );
            }
      
