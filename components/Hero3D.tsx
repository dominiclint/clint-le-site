'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3D() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;pointer-events:none';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 1.35, 8.2);
    camera.lookAt(0, 1.1, 0);

    const globeGroup = new THREE.Group();
    // Positioned high so the Northern Hemisphere crown sits right behind the raised headline
    globeGroup.position.set(0, -0.55, 0);
    globeGroup.rotation.x = 0.18;
    scene.add(globeGroup);

    const radius = 3.1;

    // 1. Northern Hemisphere Wireframe Grid
    const wireGeo = new THREE.SphereGeometry(radius, 40, 18, 0, Math.PI * 2, 0, Math.PI * 0.54);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x8a63ff,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 2. Digital Dotted World Map on Northern Hemisphere Only (y >= -0.12)
    const dotPositions: number[] = [];
    const totalSamples = 3200;
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalSamples; i++) {
      const y = 1 - (i / (totalSamples - 1)) * 2;
      if (y < -0.12) continue;

      const rAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      const lat = Math.asin(y);
      const lon = theta % (Math.PI * 2);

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

    const resize = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.max(Math.round(rect.width), window.innerWidth);
      const h = Math.max(Math.round(rect.height), 430);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 9.6 : w < 1024 ? 8.4 : 7.8;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = reduce ? 0 : clock.getElapsedTime();

      // Autonomous rotation only
      globeGroup.rotation.y = t * 0.14;
      globeGroup.rotation.x = 0.18;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', resize);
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

  return <div ref={mount} className="hero3d" aria-hidden="true" />;
      }
