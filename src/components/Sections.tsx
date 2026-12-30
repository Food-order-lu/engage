import Link from 'next/link';
import type { ReactNode } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);

export function Page({ current, title, intro, children }: { current?: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <>
      <Navbar current={current} />
      <main>
        <section className="pagehead"><div className="wrap"><h1>{title}</h1>{intro && <p>{intro}</p>}</div></section>
        {children}
      </main>
      <Footer />
    </>
  );
}

/** Étapes reliées par une ligne. */
export function Track({ items }: { items: { title: string; text: string }[] }) {
  return <ol className="track">{items.map((s) => <li key={s.title} data-in><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>;
}

export function Closing() {
  return (
    <section className="band tight">
      <div className="wrap closing">
        <Link href="/contact" className="card" data-in><span><strong>Vous avez un projet</strong>Dites-nous qui vous voulez rencontrer, nous vous dirons comment nous ferions.</span><Arrow /></Link>
        <Link href="/careers" className="card" data-in><span><strong>Vous cherchez un emploi</strong>Aucune expérience n’est exigée : la formation est assurée.</span><Arrow /></Link>
      </div>
    </section>
  );
}
