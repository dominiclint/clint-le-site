import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { ConceptWindow, PhoneMock } from '@/components/ConceptPreview';
import { CTA } from '@/components/Bits';
import Reveal from '@/components/Reveal';
import { projects } from '@/lib/data';

export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projects.find(x => x.slug === params.slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const idx = projects.findIndex(x => x.slug === params.slug);
  if (idx < 0) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  return (
    <>
      <section className="container case-hero">
        <Link href="/work" className="back"><ArrowLeft size={16} /> All work</Link>
        <span className="eyebrow">{p.no} / {p.tag} CONCEPT</span>
        <h1 className="display">{p.name}</h1>
        <p className="lead">{p.description}</p>
        <dl className="meta-grid">
          <div><dt>Type</dt><dd>{p.type}</dd></div>
          <div><dt>Role</dt><dd>{p.role.join(', ')}</dd></div>
          <div><dt>Timeline</dt><dd>{p.timeline}</dd></div>
          <div><dt>Stack</dt><dd>{p.stack.join(', ')}</dd></div>
        </dl>
      </section>

      <section className="container">
        <div className={`project-visual case-visual ${p.color}`}>
          <span className="project-tag">{p.tag} / CONCEPT</span>
          <ConceptWindow p={p} />
          <div className="phone-float"><PhoneMock p={p} /></div>
        </div>
      </section>

      <section className="container case-split">
        <Reveal><div><span className="eyebrow">THE BRIEF</span><h2 className="display sm">What it needed to do</h2></div></Reveal>
        <Reveal delay={80}><div className="prose"><p className="big">{p.brief}</p><h3>The challenge</h3><p>{p.challenge}</p></div></Reveal>
      </section>

      <section className="container case-split">
        <Reveal><div><span className="eyebrow">THE APPROACH</span><h2 className="display sm">How I solved it</h2></div></Reveal>
        <div className="approach">{p.approach.map((a, i) => <Reveal key={i} delay={i * 60}><div className="approach-item"><span className="mono">0{i + 1}</span><p>{a}</p></div></Reveal>)}</div>
      </section>

      <section className="section dark">
        <div className="container">
          <Reveal><div className="section-heading"><div><span className="eyebrow">KEY FEATURES</span><h2 className="display">What&apos;s inside</h2></div><p>The pieces that make the experience work, from first impression to final action.</p></div></Reveal>
          <div className="feature-grid">
            {p.features.map((f, i) => <Reveal key={f.title} delay={(i % 3) * 60}><div className="feature-tile"><span className="tile-check"><Check size={16} /></span><h3>{f.title}</h3><p>{f.text}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="design-sys">
          <Reveal><div><span className="eyebrow">DESIGN SYSTEM</span><h2 className="display sm">Colour &amp; type</h2>
            <div className="swatches">{p.palette.map(c => <div key={c.hex} className="swatch"><i style={{ background: c.hex }} /><b>{c.name}</b><span>{c.hex}</span></div>)}</div>
          </div></Reveal>
          <Reveal delay={80}><div className="type-card">
            <span className="mono">TYPOGRAPHY</span>
            <div className="type-sample">Aa</div>
            <p><b>Headings:</b> {p.type_pair.heading}</p>
            <p><b>Body:</b> {p.type_pair.body}</p>
          </div></Reveal>
        </div>
      </section>

      <section className="container section tight">
        <Reveal><div className="section-heading"><div><span className="eyebrow">SITEMAP</span><h2 className="display sm">Pages designed</h2></div></div></Reveal>
        <div className="chips big">{p.pages.map(pg => <span key={pg}>{pg}</span>)}</div>
        <div className="goal-row wide">{p.goals.map(g => <div key={g.label}><b>{g.value}</b><span>{g.label}</span></div>)}</div>
        <p className="concept-note">* Design goals, not measured results. This is a concept created to demonstrate direction, not a commissioned client project.</p>
      </section>

      <Link href={`/work/${next.slug}`} className="next-project">
        <span className="mono">NEXT PROJECT</span>
        <h2 className="display">{next.name}</h2>
        <span className="arrow-circle big"><ArrowUpRight /></span>
      </Link>
      <CTA />
    </>
  );
}
