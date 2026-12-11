import Link from 'next/link';
export default function NotFound() {
  return <section className="container page-hero"><div className="page-hero-copy"><span className="eyebrow">404</span><h1 className="display">This page took<br /><em>a wrong turn.</em></h1><p className="lead">Let&apos;s get you somewhere useful.</p><Link className="btn btn-lime" href="/">Back home</Link></div></section>;
}
