import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CTA, PageHero, SectionHead } from '@/components/Bits';
import { AboutIllo } from '@/components/Illustrations';
import Reveal from '@/components/Reveal';
import { principles } from '@/lib/data';

export const metadata: Metadata = { title: 'About', description: 'Meet Clint, an independent web designer who brings creative direction, design and development together.' };

const tools = ['Figma', 'Next.js', 'React', 'TypeScript', 'WordPress', 'Tailwind / CSS', 'Vercel', 'Paystack & Stripe'];
const offer = [
  ['Creative direction', 'A clear visual idea before a single page is built.'],
  ['Design', 'Interfaces that are simple to use and hard to forget.'],
  ['Development', 'Fast, responsive code that works on every device.'],
  ['Launch & support', 'Domain, hosting, handover and help when you need it.'],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="A LITTLE ABOUT ME" title="Not just a website." accent="A first impression that lasts." text="I'm Clint, an independent web designer with a love for strong visuals, thoughtful details, and digital experiences that feel a little different from the rest.">
        <AboutIllo />
      </PageHero>

      <section className="container case-split">
        <Reveal><div><span className="eyebrow">THE SHORT STORY</span><h2 className="display sm">One person.<br />Every stage.</h2></div></Reveal>
        <Reveal delay={80}><div className="prose">
          <p className="big">I bring creative direction, design, and development together to help businesses and creators show up online with confidence.</p>
          <p>Working solo means you talk to the person who designs and builds your site, with no hand-offs and no lost messages. Decisions are quick, feedback goes straight to the source, and the finished website looks like what we agreed on.</p>
          <p>I care about the parts most people skip: the spacing between lines, the way a button responds, how fast a page loads on a patchy mobile connection. Those details are the difference between a site that exists and a site that works.</p>
        </div></Reveal>
      </section>

      <section className="section dark">
        <div className="container">
          <Reveal><SectionHead eyebrow="WHAT YOU GET" title="Four disciplines," accent="one collaborator." /></Reveal>
          <div className="principle-grid">{offer.map(([t, d], i) => <Reveal key={t} delay={i * 70}><div className="principle"><span className="mono">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
        </div>
      </section>

      <section className="container section">
        <Reveal><SectionHead eyebrow="HOW I THINK" title="Principles" accent="I design by." /></Reveal>
        <div className="value-list">{principles.map((p, i) => <Reveal key={p.title}><div className="value"><span className="mono">0{i + 1}</span><h3 className="display">{p.title}</h3><p>{p.text}</p></div></Reveal>)}</div>
      </section>

      <section className="container section tight">
        <Reveal><SectionHead eyebrow="TOOLBOX" title="What I build" accent="with." /></Reveal>
        <div className="chips big">{tools.map(t => <span key={t}>{t}</span>)}</div>
        <Link className="text-link" href="/work">See it in action <ArrowUpRight size={17} /></Link>
      </section>
      <CTA title="Have a project in mind?" accent="Let's talk." />
    </>
  );
}
