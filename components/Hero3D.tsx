'use client';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const TECH_CARDS = [
  { label: 'Node.js', style: { top: '14%', left: '7%' } },
  { label: 'Next.js', style: { top: '18%', right: '8%' } },
  { label: 'TypeScript', style: { top: '52%', left: '4%' } },
  { label: 'React', style: { top: '56%', right: '5%' } },
  { label: 'UI / UX', style: { bottom: '14%', left: '12%' } },
  { label: 'Three.js', style: { bottom: '12%', right: '11%' } },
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
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0.4, 9.5);

    const globeGroup = new THREE.Group();
    // Tilt slightly like a digital world horizon
    globeGroup.rotation.x = 0.25;
    globeGroup.rotation.z = -0.12;
    scene.add(globeGroup);

    const radius = 3.6;

    // 1. Faint Wireframe Latitude/Longitude Grid
    const wireGeo = new THREE.SphereGeometry(radius, 36, 24);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x8a63ff,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const wireSphere = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wireSphere);

    // 2. Digital Dotted Map Surface (Fibonacci Sphere Points)
    const dotCount = 2400;
    const dotPositions = new Float32Array(dotCount * 3);
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dotCount; i++) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      // Create organic continent-like clustering using trig wave mask
      const lat = Math.asin(y);
      const lon = theta % (Math.PI * 2);
      const mask =
        Math.sin(lat * 3.2 + 0.5) * Math.cos(lon * 2.1) +
        Math.sin(lat * 5.5 - lon * 3.0) * 0.5;
      const scale = mask > -0.15 ? radius : radius * 0.995;

      dotPositions[i * 3] = Math.cos(theta) * rAtY * scale;
      dotPositions[i * 3 + 1] = y * scale;
      dotPositions[i * 3 + 2] = Math.sin(theta) * rAtY * scale;
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: 0xb79cff,
      size: 0.045,
      transparent: true,
      opacity: 0.34,
    });
    const dotGlobe = new THREE.Points(dotGeo, dotMat);
    globeGroup.add(dotGlobe);

    // 3. Glowing Network Nodes on the Globe
    const nodeCoords: THREE.Vector3[] = [];
    const nodeCount = 22;
    const nodeGeo = new THREE.SphereGeometry(0.065, 12, 12);

    for (let i = 0; i < nodeCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const p = Math.acos(2 * v - 1);
      const pos = new THREE.Vector3(
        radius * Math.sin(p) * Math.cos(theta),
        radius * Math.cos(p),
        radius * Math.sin(p) * Math.sin(theta),
      );
      nodeCoords.push(pos);

      const isLime = i % 2 === 0;
      const nodeMesh = new THREE.Mesh(
        nodeGeo,
        new THREE.MeshBasicMaterial({
          color: isLime ? 0xc6ff4d : 0x9b72ff,
          transparent: true,
          opacity: 0.75,
        }),
      );
      nodeMesh.position.copy(pos);
      globeGroup.add(nodeMesh);
    }

    // 4. Curved Network Arcs Connecting Nodes
    for (let i = 0; i < nodeCoords.length; i++) {
      const start = nodeCoords[i];
      const end = nodeCoords[(i + 3) % nodeCoords.length];
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(radius + dist * 0.22);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const curvePts = curve.getPoints(36);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(curvePts);
      const arcMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0xc6ff4d : 0x8a63ff,
        transparent: true,
        opacity: 0.22,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));
    }

    // 5. Outer Atmospheric Horizon Halo Ring
    const haloGeo = new THREE.RingGeometry(radius * 1.03, radius * 1.06, 96);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x8a63ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.14,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    scene.add(halo);

    // 6. Subtle Ambient Star Dust
    const starGeo = new THREE.BufferGeometry();
    const starPts = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i++) {
      starPts[i * 3] = (Math.random() - 0.5) * 18;
      starPts[i * 3 + 1] = (Math.random() - 0.5) * 10;
      starPts[i * 3 + 2] = (Math.random() - 0.5) * 6 - 3;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPts, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.03, transparent: true, opacity: 0.25 }),
    );
    scene.add(stars);

    const resize = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.max(Math.round(rect.width), window.innerWidth);
      const h = Math.max(Math.round(rect.height), 480);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Keep the globe large and immersive behind text across all viewports
      camera.position.z = w < 640 ? 9.8 : w < 1024 ? 8.6 : 7.8;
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

      // Smooth continuous spin + subtle pointer tilt
      globeGroup.rotation.y = t * 0.14 + cur.x * 0.35;
      globeGroup.rotation.x = 0.25 + cur.y * 0.2;
      stars.rotation.y = t * 0.01;
      halo.lookAt(camera.position);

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

