import Link from 'next/link';
import { legal, nav, site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="foot" data-dark>
      <div className="wrap">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/engage-logo-dark.svg" alt="Engage." />
          <p>Marketing en face à face au Luxembourg et dans la Grande Région.</p>
        </div>
        <nav aria-label="Pied de page">{nav.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</nav>
        <address>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phoneHref}>{site.phone}</a>
          <span>{site.street}<br />{site.city}</span>
        </address>
        <div className="legal">
          <span>© {new Date().getFullYear()} Engage.</span>
          {legal.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          <a href={site.linkedin}>LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
