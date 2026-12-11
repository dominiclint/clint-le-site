import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { CTA, PageHero, SectionHead } from '@/components/Bits';
import { StepIllo } from '@/components/Illustrations';
import Reveal from '@/components/Reveal';
import { processSteps } from '@/lib/data';

export const metadata: Metadata = { title: 'Process', description: 'How a project runs from first call to launch: Discover, Design, Build, Launch.' };

const needs = ['Your logo and brand colours (if you have them)', 'A short description of your business and audience', 'Photos, text or product details you want to include', 'Examples of websites you like and dislike', 'A decision-maker available for feedback', 'Your domain and hosting details, or a plan to set them up'];

export default function Process() {
  return (
    <>
      <PageHero eyebrow="HOW WE MAKE IT HAPPEN" title="Clear process." accent="Great outcome." text="A typical website goes live in about 30 days. Here is exactly what happens at each stage, what I need from you, and what you get at the end of it." />

      <section className="container timeline-bar">
        {processSteps.map(s => <a key={s.n} href={`#step-${s.n}`}><span className="mono">{s.n}</span><b>{s.title}</b><small>{s.time}</small></a>)}
      </section>

      <section className="container step-list">
        {processSteps.map((s, i) => (
          <Reveal key={s.n}>
            <article id={`step-${s.n}`} className={`step ${i % 2 ? 'flip' : ''}`}>
              <div className="step-art"><StepIllo n={(i + 1) as 1 | 2 | 3 | 4} /></div>
              <div className="step-info">
                <span className="mono">{s.n} · {s.time.toUpperCase()}</span>
                <h2 className="display">{s.title}</h2>
                <p className="lead">{s.text}</p>
                <ul className="check-list">{s.points.map(p => <li key={p}><Check size={16} />{p}</li>)}</ul>
                <div className="you-get"><span className="mono">YOU GET</span><b>{s.youGet}</b></div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="section dark">
        <div className="container needs">
          <Reveal><SectionHead eyebrow="BEFORE WE START" title="What I need" accent="from you." text="Don't worry if you don't have everything. I'll guide you on what to prepare." /></Reveal>
          <div className="need-grid">{needs.map((n, i) => <Reveal key={n} delay={(i % 3) * 60}><div className="need"><span className="mono">0{i + 1}</span><p>{n}</p></div></Reveal>)}</div>
          <Link className="text-link" href="/services#faq">More questions? Read the FAQ <ArrowUpRight size={17} /></Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
