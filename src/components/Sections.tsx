import Link from 'next/link';
import type { ReactNode } from 'react';
import { day } from '@/lib/site';
import Navbar from './Navbar';
import Footer from './Footer';

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);

export function Page({ current, title, intro, children }: { current: string; title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <Navbar current={current} />
      <main>
        <section className="pagehead">
          <div className="wrap rise"><h1>{title}</h1><p>{intro}</p></div>
          <svg className="ground" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20H1200" /></svg>
          <i className="walker" aria-hidden="true" />
        </section>
        {children}
      </main>
      <Footer />
    </>
  );
}

/** Étapes reliées par une ligne que le point parcourt. */
export function Track({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="track" data-view>
      {items.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
    </ol>
  );
}

export function Quality() {
  return (
    <section className="band quality">
      <div className="wrap">
        <div className="lead">
          <h2>Une bonne moyenne d’équipe peut cacher un vrai problème</h2>
          <p>Neuf personnes travaillent avec rigueur, la dixième force la main. La première semaine, la moyenne reste bonne. Les plaintes arrivent plus tard, et c’est votre image qui en souffre.</p>
        </div>
        <div className="ten" data-view role="img" aria-label="Dix points alignés : neuf verts et un rouge, entouré.">
          {Array.from({ length: 10 }, (_, i) => <i key={i} />)}<b />
        </div>
        <div className="three">
          <div><h3>Des écoutes sur le terrain</h3><p>Nous accompagnons chaque recruteur et notons ses échanges sur une grille.</p></div>
          <div><h3>Un point individuel par semaine</h3><p>Chaque personne est suivie pour elle-même, jamais seulement à travers l’équipe.</p></div>
          <div><h3>Une réaction au premier écart</h3><p>Nous corrigeons tout de suite, avant que le problème n’arrive jusqu’à vous.</p></div>
        </div>
      </div>
    </section>
  );
}

export function Day() {
  return (
    <section className="band day">
      <div className="wrap">
        <h2>Une journée sur le terrain</h2>
        <ol data-view>
          {day.map((d) => (
            <li key={d.time} style={{ '--at': `${d.at}%` } as React.CSSProperties}>
              <time>{d.time}</time><h3>{d.title}</h3><p>{d.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="closing">
      <Link href="/contact"><span><strong>Vous avez un projet</strong>Dites-nous qui vous voulez rencontrer, nous vous dirons comment nous ferions.</span><Arrow /></Link>
      <Link href="/careers"><span><strong>Vous cherchez un travail</strong>Pas besoin d’expérience : nous vous formons avant la première porte.</span><Arrow /></Link>
    </section>
  );
}
