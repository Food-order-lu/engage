import Link from 'next/link';
import type { ReactNode } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import { skyline } from './Street';

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);

export function Page({ current, title, intro, children }: { current?: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <>
      <Navbar current={current} />
      <main>
        <section className="pagehead" data-dark>
          <svg viewBox="0 0 2200 336" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d={skyline} /></svg>
          <div className="wrap"><h1 data-title="now">{title}</h1>{intro && <p>{intro}</p>}</div>
        </section>
        {children}
      </main>
      <Footer />
    </>
  );
}

/** Titre fixe à gauche, étapes à droite, barre de progression liée au défilement. */
export function Method({ items }: { items: { title: string; text: string }[] }) {
  return (
    <section className="band soft">
      <div className="wrap method">
        <div className="stay"><h2 data-title>Une méthode en quatre étapes</h2><p data-in>Du premier échange au rapport hebdomadaire, vous savez toujours où en est votre campagne.</p></div>
        <ol data-progress>{items.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="band tight">
      <div className="wrap closing">
        <Link href="/contact" className="card" data-spot data-in><span><strong>Vous avez un projet</strong>Dites-nous qui vous voulez rencontrer, nous vous dirons comment nous ferions.</span><Arrow /></Link>
        <Link href="/careers" className="card" data-spot data-in><span><strong>Vous cherchez un emploi</strong>Aucune expérience n’est exigée : la formation est assurée.</span><Arrow /></Link>
      </div>
    </section>
  );
}
