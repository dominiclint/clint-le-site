import type { Metadata } from 'next';
import { Clock, Mail, MessageCircle, Sparkles } from 'lucide-react';
import { PageHero } from '@/components/Bits';
import { site, waLink } from '@/lib/site';
import ContactForm from './ContactForm';

export const metadata: Metadata = { title: 'Contact', description: 'Start a website project with Clint. Tell me what you are building.' };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="YOUR NEXT MOVE" title="Have a good idea?" accent="Let's make it real." text="Tell me what you're building. I'll reply within one working day with questions, ideas and a clear next step." />
      <section className="container contact-grid">
        <ContactForm />
        <aside className="contact-side">
          <div className="side-card">
            <h3>Prefer to chat?</h3>
            <a href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
            <a href={`mailto:${site.email}`}><Mail size={18} /> {site.email}</a>
          </div>
          <div className="side-card">
            <h3>What happens next</h3>
            <ol>
              <li><b>I reply</b><span>Within one working day.</span></li>
              <li><b>We talk</b><span>A short call or chat about goals.</span></li>
              <li><b>You get a proposal</b><span>Scope, timeline and quote in writing.</span></li>
            </ol>
          </div>
          <div className="side-card mini"><Clock size={18} /><span>Typical launch: 2 to 4 weeks</span></div>
          <div className="side-card mini"><Sparkles size={18} /><span>Currently booking new projects</span></div>
        </aside>
      </section>
    </>
  );
}
