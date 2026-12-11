import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check, Clock, Users } from 'lucide-react';
import { CTA, PageHero, SectionHead, ServiceIcon } from '@/components/Bits';
import { ServiceIllo } from '@/components/Illustrations';
import Reveal from '@/components/Reveal';
import { faqs, packages, services } from '@/lib/data';

export const metadata: Metadata = { title: 'Services', description: 'Business websites, landing pages, e-commerce, portfolios, WordPress and redesigns.' };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="WHAT I DO" title="Digital, with" accent="a difference." text="Six ways I help businesses and creators show up online with confidence. Every one includes design, build, launch and a handover you can actually use." />
      <div className="container"><nav className="anchor-nav" aria-label="Services">{services.map(s => <a key={s.slug} href={`#${s.slug}`}><ServiceIcon kind={s.icon} size={16} />{s.title}</a>)}</nav></div>

      <section className="container service-list">
        {services.map((s, i) => (
          <Reveal key={s.slug}>
            <article id={s.slug} className={`service-block ${i % 2 ? 'flip' : ''}`}>
              <div className="service-block-art"><ServiceIllo kind={s.illo} /></div>
              <div className="service-block-info">
                <span className="mono">0{i + 1} / SERVICE</span>
                <h2 className="display">{s.title}</h2>
                <p className="lead">{s.detail}</p>
                <ul className="check-list">{s.deliverables.map(d => <li key={d}><Check size={16} />{d}</li>)}</ul>
                <div className="info-pills">
                  <span><Users size={15} /> {s.idealFor}</span>
                  <span><Clock size={15} /> {s.timeline}</span>
                </div>
                <Link className="btn btn-ghost sm" href="/contact">Ask about this <ArrowUpRight size={16} /></Link>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="section dark" id="packages">
        <div className="container">
          <Reveal><SectionHead eyebrow="PACKAGES" title="Simple scopes," accent="clear outcomes." text="Pick a starting point. Every project gets a written proposal with fixed scope and a fair quote." /></Reveal>
          <div className="package-grid">
            {packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 70}>
                <div className={`package ${p.featured ? 'featured' : ''}`}>
                  {p.featured && <span className="badge">MOST POPULAR</span>}
                  <span className="mono">{p.tag}</span>
                  <h3 className="display">{p.name}</h3>
                  <div className="price">{p.price}</div>
                  <ul>{p.points.map(pt => <li key={pt}><Check size={15} />{pt}</li>)}</ul>
                  <Link className={`btn ${p.featured ? 'btn-lime' : 'btn-ghost'}`} href="/contact">Get a quote <ArrowUpRight size={16} /></Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container section" id="faq">
        <Reveal><SectionHead eyebrow="FAQ" title="Questions," accent="answered." text="The things people ask before we start." /></Reveal>
        <div className="faq">
          {faqs.map(f => <details key={f.q}><summary>{f.q}<span className="plus" /></summary><p>{f.a}</p></details>)}
        </div>
      </section>
      <CTA />
    </>
  );
}
