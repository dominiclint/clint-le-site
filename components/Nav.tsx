'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/about', label: 'About' },
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav container">
        <Link className="brand" href="/" aria-label="Clint-Le-Site home"><span className="brand-mark">C<span>.</span></span><span>CLINT-LE-SITE</span></Link>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(l => <Link key={l.href} href={l.href} className={path.startsWith(l.href) ? 'active' : ''}>{l.label}</Link>)}
          <Link className="nav-cta" href="/contact">Let&apos;s talk <ArrowUpRight size={16} /></Link>
        </div>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      </nav>
    </header>
  );
}
