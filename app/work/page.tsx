import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ConceptWindow, PhoneMock } from '@/components/ConceptPreview';
import { CTA, PageHero, SectionHead } from '@/components/Bits';
import Reveal from '@/components/Reveal';
import { projects } from '@/lib/data';

export const metadata: Metadata = { title: 'Work', description: 'Concept projects showing design direction, UX thinking and front-end craft.' };

export default function Work() {
  return (
    <>
      <PageHero eyebrow="SELECTED CONCEPTS" title="Work that" accent="earns a second look." text="Three concept builds across fintech, e-commerce and architecture. Each one starts with a brief, then shows the decisions, features and design system behind the pixels." />
      <section className="container work-index">
        {projects.map(p => (
          <Reveal key={p.slug}>
            <Link href={`/work/${p.slug}`} className="work-row">
              <div className={`project-visual ${p.color}`}>
                <span className="project-tag">{p.tag} / CONCEPT</span>
                <ConceptWindow p={p} />
                <div className="phone-float"><PhoneMock p={p} /></div>
              </div>
              <div className="work-row-info">
                <span className="mono">{p.no} — {p.type}</span>
                <h2 className="display">{p.name}</h2>
                <p>{p.brief}</p>
                <div className="chips">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
                <div className="work-row-foot"><span className="mono">{p.pages.length} PAGES · {p.timeline.toUpperCase()}</span><span className="arrow-circle big"><ArrowUpRight /></span></div>
              </div>
            </Link>
          </Reveal>
        ))}
        <p className="concept-note">* These are visual portfolio concepts created to demonstrate design direction, not commissioned client projects.</p>
      </section>
      <section className="section dark">
        <div className="container">
          <SectionHead eyebrow="WHAT EVERY BUILD INCLUDES" title="The standard," accent="not the upgrade." text="Whatever the project, these come built in." />
          <div className="principle-grid">
            {[['Mobile-first layouts', 'Designed on a phone screen first, then expanded.'], ['Fast by default', 'Optimised images, lean code and static generation where possible.'], ['Accessible type & colour', 'Readable sizes and strong contrast on every page.'], ['SEO groundwork', 'Titles, descriptions, headings and share cards set up properly.']].map(([t, d], i) => (
              <div className="principle" key={t}><span className="mono">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
