import Link from 'next/link';
import { ArrowUpRight, ArrowDown, Check } from 'lucide-react';
import Hero3DLoader from '@/components/Hero3DLoader';
import Reveal from '@/components/Reveal';
import { ConceptWindow } from '@/components/ConceptPreview';
import { ServiceIllo } from '@/components/Illustrations';
import { CTA, Marquee, SectionHead, ServiceIcon } from '@/components/Bits';
import { principles, processSteps, projects, services } from '@/lib/data';

export default function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <span className="eyebrow"><i className="status-dot" /> INDEPENDENT WEB DESIGNER &amp; DIGITAL CREATIVE</span>
          <h1 className="display hero-title">I make the internet look <em>extraordinary.</em></h1>
          <p className="lead">I design bold, beautiful websites that give ambitious brands a sharper digital presence, and turn attention into action.</p>
          <div className="hero-actions">
            <Link className="btn btn-lime" href="/contact">Start a project <ArrowUpRight size={18} /></Link>
            <Link className="btn btn-ghost" href="/work">See the work</Link>
          </div>
          <dl className="hero-stats">
            <div><dt>6</dt><dd>Core services</dd></div>
            <div><dt>2–4</dt><dd>Weeks to launch</dd></div>
            <div><dt>100%</dt><dd>Mobile-first</dd></div>
          </dl>
        </div>
        <div className="hero-stage">
          <Hero3DLoader />
          <span className="stage-tag t1">UI / UX</span>
          <span className="stage-tag t2">Next.js</span>
          <span className="stage-tag t3">Brand</span>
        </div>
        <div className="hero-bottom"><span>STRATEGY · DESIGN · DEVELOPMENT</span><span>SCROLL <ArrowDown size={12} /></span></div>
      </section>

      <Marquee items={['Business websites', 'Landing pages', 'E-commerce', 'Portfolios', 'WordPress', 'Redesigns', 'Next.js builds']} />

      <section className="section container" id="work">
        <Reveal><SectionHead eyebrow="01 / SELECTED CONCEPTS" title="Good ideas." accent="Beautifully built." text="Every pixel has a purpose. Three concept projects, each with the brief, the thinking, the features and the design system behind it." /></Reveal>
        <div className="feature-list">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <article className={`feature ${i % 2 ? 'flip' : ''}`}>
                <Link href={`/work/${p.slug}`} className={`project-visual ${p.color}`} aria-label={`View ${p.name} case study`}>
                  <span className="project-tag">{p.tag} / CONCEPT</span>
                  <ConceptWindow p={p} />
                </Link>
                <div className="feature-info">
                  <span className="mono">{p.no} — {p.type}</span>
                  <h3 className="display">{p.name}</h3>
                  <p className="feature-brief">{p.brief}</p>
                  <div className="chips">{p.role.map(r => <span key={r}>{r}</span>)}</div>
                  <ul className="mini-features">
                    {p.features.slice(0, 3).map(f => <li key={f.title}><Check size={15} /><div><b>{f.title}</b><span>{f.text}</span></div></li>)}
                  </ul>
                  <div className="goal-row">{p.goals.map(g => <div key={g.label}><b>{g.value}</b><span>{g.label}</span></div>)}</div>
                  <div className="feature-foot">
                    <span className="mono">{p.timeline} · {p.stack.slice(0, 2).join(' · ')}</span>
                    <Link className="btn btn-ghost sm" href={`/work/${p.slug}`}>Read case study <ArrowUpRight size={16} /></Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="concept-note">* These are visual portfolio concepts created to demonstrate design direction, not commissioned client projects.</p>
      </section>

      <section className="section dark" id="services">
        <div className="container">
          <Reveal><SectionHead eyebrow="02 / WHAT I DO" title="Digital, with" accent="a difference." text="From the first idea to the final click, I create digital experiences that look distinctive and work hard for your business." /></Reveal>
          <div className="service-cards">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 70}>
                <Link href={`/services#${s.slug}`} className="service-card">
                  <div className="service-card-art"><ServiceIllo kind={s.illo} /></div>
                  <div className="service-card-body">
                    <div className="service-top"><span className="service-icon"><ServiceIcon kind={s.icon} /></span><span>0{i + 1}</span></div>
                    <h3>{s.title}</h3>
                    <p>{s.blurb}</p>
                    <ul>{s.deliverables.slice(0, 3).map(d => <li key={d}>{d}</li>)}</ul>
                    <div className="service-card-foot"><span>{s.timeline}</span><span className="arrow-circle"><ArrowUpRight size={16} /></span></div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <Reveal><SectionHead eyebrow="03 / HOW I WORK" title="Strong opinions," accent="softly held." text="Four principles shape every project, from the first call to launch day." /></Reveal>
        <div className="principle-grid">
          {principles.map((p, i) => <Reveal key={p.title} delay={i * 70}><div className="principle"><span className="mono">0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></div></Reveal>)}
        </div>
      </section>

      <section className="section container tight">
        <Reveal><SectionHead eyebrow="04 / THE PROCESS" title="Clear process." accent="Great outcome." text="Four steps, fixed scope, no surprises." /></Reveal>
        <div className="process-grid">
          {processSteps.map((s, i) => <Reveal key={s.n} delay={i * 70}><div className="process-card"><span className="mono">{s.n} · {s.time}</span><h3>{s.title}</h3><p>{s.text}</p></div></Reveal>)}
        </div>
        <Link className="text-link" href="/process">See the full process <ArrowUpRight size={17} /></Link>
      </section>

      <CTA />
    </>
  );
}
