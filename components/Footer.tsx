import Link from 'next/link';
import { ArrowUpRight, Instagram, Linkedin, Dribbble } from 'lucide-react';
import { site, waLink } from '@/lib/site';
import { projects, services } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <h2 className="display">Got a project?<br /><em>Say hello.</em></h2>
          <a className="btn btn-lime" href={waLink()} target="_blank" rel="noreferrer">Start on WhatsApp <ArrowUpRight size={18} /></a>
        </div>
        <div className="footer-cols">
          <div>
            <Link className="brand" href="/"><span className="brand-mark">C<span>.</span></span><span>CLINT-LE-SITE</span></Link>
            <p className="footer-blurb">Independent web designer and digital creative. Bold, fast, beautifully built websites for ambitious brands.</p>
          </div>
          <div><h4>Pages</h4><Link href="/work">Work</Link><Link href="/services">Services</Link><Link href="/process">Process</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div>
          <div><h4>Work</h4>{projects.map(p => <Link key={p.slug} href={`/work/${p.slug}`}>{p.short}</Link>)}</div>
          <div><h4>Services</h4>{services.slice(0, 4).map(s => <Link key={s.slug} href={`/services#${s.slug}`}>{s.title}</Link>)}</div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 CLINT-LE-SITE · DESIGNED WITH INTENT. BUILT FOR IMPACT.</span>
          <div className="socials">
            <a href={site.instagram} aria-label="Instagram"><Instagram size={17} /></a>
            <a href={site.linkedin} aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a href={site.dribbble} aria-label="Dribbble"><Dribbble size={17} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
