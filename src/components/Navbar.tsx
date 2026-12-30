import Link from 'next/link';
import { nav } from '@/lib/site';

/** Verre dépoli qui prend le ton de la section située dessous (classe `dark`, voir behaviour.ts). */
export default function Navbar({ current }: { current?: string }) {
  return (
    <header className="nav dark" data-nav>
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Engage, accueil">
          {/* eslint-disable @next/next/no-img-element */}
          <img src="/brand/engage-logo-dark.svg" alt="Engage." />
          <img src="/brand/engage-logo-light.svg" alt="" />
          {/* eslint-enable @next/next/no-img-element */}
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
