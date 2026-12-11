import Link from 'next/link';
import { ArrowUpRight, Globe, Zap, ShoppingBag, Layers, Code2, Sparkles } from 'lucide-react';
import type { Service } from '@/lib/data';
import { waLink } from '@/lib/site';

export const ServiceIcon = ({ kind, size = 22 }: { kind: Service['icon']; size?: number }) => {
  const m = { globe: Globe, zap: Zap, bag: ShoppingBag, layers: Layers, code: Code2, spark: Sparkles }[kind];
  const I = m; return <I size={size} />;
};

export function PageHero({ eyebrow, title, accent, text, children }: { eyebrow: string; title: React.ReactNode; accent?: React.ReactNode; text: string; children?: React.ReactNode }) {
  return (
    <section className="page-hero container">
      <div className="page-hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display">{title}{accent && <><br /><em>{accent}</em></>}</h1>
        <p className="lead">{text}</p>
      </div>
      {children && <div className="page-hero-art">{children}</div>}
    </section>
  );
}

export function SectionHead({ eyebrow, title, accent, text }: { eyebrow: string; title: React.ReactNode; accent?: React.ReactNode; text?: string }) {
  return (
    <div className="section-heading">
      <div><span className="eyebrow">{eyebrow}</span><h2 className="display">{title}{accent && <><br /><em>{accent}</em></>}</h2></div>
      {text && <p>{text}</p>}
    </div>
  );
}

export function CTA({ title = 'Have a good idea?', accent = "Let's make it real." }: { title?: string; accent?: string }) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <span className="eyebrow">YOUR NEXT MOVE</span>
        <h2 className="display">{title}<br /><em>{accent}</em></h2>
        <p>Tell me what you&apos;re building. I&apos;ll help you turn it into a website worth remembering.</p>
        <div className="cta-actions">
          <Link className="btn btn-lime" href="/contact">Start a project <ArrowUpRight size={18} /></Link>
          <a className="btn btn-ghost" href={waLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true"><div className="marquee-track">{row.map((t, i) => <span key={i}>{t}<i>✳</i></span>)}</div></div>
  );
}
