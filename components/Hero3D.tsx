'use client';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const EXTRA_CARDS = [
  { label: 'Node.js', style: { top: '16%', left: '8%' } },
  { label: 'TypeScript', style: { top: '20%', right: '8%' } },
  { label: 'React', style: { bottom: '18%', left: '10%' } },
  { label: 'Three.js', style: { bottom: '16%', right: '10%' } },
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 11.5);

    const group = new THREE.Group();
    scene.add(group);

    // Hero shape: iridescent torus knot
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x8a63ff,
      metalness: 0.55,
      roughness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      iridescence: 1,
      iridescenceIOR: 1.6,
      iridescenceThicknessRange: new Array(200, 700) as [number, number],
      envMapIntensity: 1.5,
    });
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.35, 0.46, 320, 48, 2, 3), knotMat);
    group.add(knot);

    // Lime core glow
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 48, 48),
      new THREE.MeshStandardMaterial({ color: 0xc6ff4d, emissive: 0xc6ff4d, emissiveIntensity: 1.4, roughness: 0.3 }),
    );
    group.add(core);

    // Orbit rings
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xc6ff4d, transparent: true, opacity: 0.5 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.012, 8, 220), ringMat);
    ring1.rotation.set(Math.PI / 2.4, 0.3, 0);
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.15, 0.01, 8, 220),
      new THREE.MeshBasicMaterial({ color: 0x9b72ff, transparent: true, opacity: 0.6 }),
    );
    ring2.rotation.set(Math.PI / 3, -0.7, 0.4);
    group.add(ring1, ring2);

    // Floating satellites
    const sats: { m: THREE.Mesh; r: number; s: number; o: number; y: number }[] = [];
    const geos = [
      new THREE.OctahedronGeometry(0.2),
      new THREE.IcosahedronGeometry(0.17),
      new THREE.TetrahedronGeometry(0.22),
      new THREE.BoxGeometry(0.2, 0.2, 0.2),
    ];
    for (let i = 0; i < 9; i++) {
      const lime = i % 2 === 0;
      const m = new THREE.Mesh(
        geos[i % geos.length],
        new THREE.MeshPhysicalMaterial({
          color: lime ? 0xc6ff4d : 0xb79cff,
          metalness: 0.4,
          roughness: 0.18,
          clearcoat: 1,
          envMapIntensity: 1.3,
        }),
      );
      group.add(m);
      sats.push({
        m,
        r: 2.6 + Math.random() * 1.3,
        s: 0.2 + Math.random() * 0.35,
        o: Math.random() * Math.PI * 2,
        y: (Math.random() - 0.5) * 3,
      });
    }

    // Stars spread across full width
    const starGeo = new THREE.BufferGeometry();
    const pts = new Float32Array(320 * 3);
    for (let i = 0; i < 320; i++) {
      pts[i * 3] = (Math.random() - 0.5) * 22;
      pts[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pts[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xdfe3ff, size: 0.035, transparent: true, opacity: 0.7 }),
    );
    scene.add(stars);

    // Lights
    const l1 = new THREE.PointLight(0xc6ff4d, 60, 20);
    l1.position.set(4, 3, 4);
    const l2 = new THREE.PointLight(0x8a63ff, 80, 20);
    l2.position.set(-5, -2, 3);
    const l3 = new THREE.DirectionalLight(0xffffff, 1.2);
    l3.position.set(0, 5, 5);
    scene.add(l1, l2, l3);

    const resize = () => {
      const w = el.clientWidth || 1,
        h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 15 : w < 1024 ? 12.5 : 11;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = { x: 0, y: 0 },
      cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove);

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = reduce ? 0 : clock.getElapsedTime();
      cur.x += (target.x - cur.x) * 0.05;
      cur.y += (target.y - cur.y) * 0.05;
      group.rotation.y = cur.x * 0.5 + t * 0.12;
      group.rotation.x = cur.y * 0.3;
      knot.rotation.x = t * 0.25;
      knot.rotation.y = t * 0.18;
      core.scale.setScalar(1 + Math.sin(t * 2) * 0.08);
      ring1.rotation.z = t * 0.2;
      ring2.rotation.z = -t * 0.15;
      sats.forEach((s) => {
        const a = t * s.s + s.o;
        s.m.position.set(Math.cos(a) * s.r, s.y + Math.sin(t * 0.7 + s.o) * 0.3, Math.sin(a) * s.r);
        s.m.rotation.x = t * 0.8 + s.o;
        s.m.rotation.y = t * 0.6;
      });
      stars.rotation.y = t * 0.015;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose?.();
      });
      envTex.dispose();
      pmrem.dispose();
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
        {EXTRA_CARDS.map((card) => (
          <span key={card.label} className="hero3d-badge" style={card.style}>
            {card.label}
          </span>
        ))}
      </div>
    </>
  );
}
