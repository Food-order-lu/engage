import Link from 'next/link';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';
import { Arrow } from './Sections';

/** Formulaire envoyé à /api/contact/ (voir src/lib/behaviour.ts). */
export default function Form({ kind, button, children }: { kind: 'contact' | 'candidature'; button: string; children: ReactNode }) {
  return (
    <form className="card" data-form method="post" action="/api/contact/" encType="multipart/form-data">
      <input type="hidden" name="kind" value={kind} />
      <label className="trap" aria-hidden="true">Ne pas remplir<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {children}
      <p className="full small">Vos données servent uniquement à répondre à votre demande. <Link href="/confidentialite">En savoir plus</Link></p>
      <button className="btn" type="submit"><span>{button}</span><Arrow /></button>
      <p className="full result" role="status" hidden data-ok="Merci, votre message est bien envoyé. Nous vous répondrons à l’adresse indiquée." data-ko={`L’envoi n’a pas abouti. Réessayez ou écrivez à ${site.email}.`} />
    </form>
  );
}
