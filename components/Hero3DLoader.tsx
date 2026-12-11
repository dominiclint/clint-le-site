'use client';
import dynamic from 'next/dynamic';
const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false, loading: () => <div className="hero3d-fallback" aria-hidden="true"><div className="art-sphere" /></div> });
export default function Hero3DLoader() { return <Hero3D />; }
