import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { Arrow, Closing, Quality, Track } from '@/components/Sections';
import Places from '@/components/Places';
import Street from '@/components/Street';
import { audiences, steps } from '@/lib/site';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flow">
        <section className="hero">
          <div className="wrap">
            <h1>Nous portons votre message, porte après porte</h1>
            <p>Porte-à-porte, événements et rue : Engage rencontre le public pour les associations, les entreprises et les institutions, au Luxembourg et dans la Grande Région.</p>
            <div className="acts">
              <Link href="/contact" className="btn">Parler de votre projet <Arrow /></Link>
              <Link href="/careers" className="btn ghost">Rejoindre l’équipe</Link>
            </div>
          </div>
          <Street />
        </section>

        <Places />

        <section className="band">
          <div className="wrap">
            <h2>Pour qui nous travaillons</h2>
            <div className="rows">
              {audiences.map((a) => (
                <Link key={a.title} href="/services"><h3>{a.title}</h3><p>{a.text}</p><Arrow /></Link>
              ))}
            </div>
          </div>
        </section>

        <section className="band refusal">
          <div className="wrap">
            <div>
              <h2>Un refus respecté protège votre image autant qu’une signature</h2>
              <p>Nous formons nos équipes autant à recevoir un « non » qu’à expliquer clairement ce qu’implique un « oui ».</p>
            </div>
            <dl>
              <div><dt>Si la personne dit non</dt><dd>Nous la remercions et l’échange s’arrête là. Elle garde une bonne image de vous.</dd></div>
              <div><dt>Si la personne dit oui</dt><dd>Nous expliquons le montant, la durée et la façon d’arrêter. Elle sait exactement ce qu’elle signe.</dd></div>
            </dl>
          </div>
        </section>

        <Quality />

        <section className="band steps">
          <div className="wrap"><h2>De votre brief aux premières portes</h2><Track items={steps} /></div>
        </section>
        <Closing />
      </main>
      <Footer />
    </>
  );
}
