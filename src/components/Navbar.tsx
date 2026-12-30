import Link from 'next/link';
import { nav } from '@/lib/site';

export default function Navbar({ current, dark }: { current?: string; dark?: boolean }) {
  return (
    <header className={`nav${dark ? ' dark' : ''}`} data-nav>
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Engage, accueil">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/brand/engage-logo-${dark ? 'dark' : 'light'}.svg`} alt="Engage." />
        </Link>
        <button className="burger" type="button" aria-expanded="false" aria-controls="menu" data-burger>
          <span className="sr">Menu</span><i /><i />
        </button>
        <nav id="menu" aria-label="Navigation principale">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current === l.href ? 'page' : undefined}>{l.label}</Link>
          ))}
          {current !== '/contact' && <Link href="/contact" className="btn small">Parler de votre projet</Link>}
        </nav>
      </div>
    </header>
  );
}
