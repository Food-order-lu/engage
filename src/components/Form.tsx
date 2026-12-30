import Link from 'next/link';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { site } from '@/lib/site';
import { Arrow } from './Sections';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; wide?: boolean; rows?: number };

/** Champ avec son message d'erreur, rempli par src/lib/behaviour.ts. */
export function Field({ id, label, wide, rows, ...input }: FieldProps) {
  const common = { id, 'aria-describedby': `${id}-error` };
  return (
    <div className={wide ? 'field full' : 'field'}>
      <label htmlFor={id}>{label}{!input.required && <small> (facultatif)</small>}</label>
      {rows ? <textarea {...common} name={input.name} required={input.required} rows={rows} maxLength={5000} /> : <input {...common} maxLength={200} {...input} />}
      <p className="error" id={`${id}-error`} data-error hidden />
    </div>
  );
}

/** Formulaire envoyé à /api/contact/. */
export default function Form({ kind, button, children }: { kind: 'contact' | 'candidature'; button: string; children: ReactNode }) {
  return (
    <form className="card" data-form method="post" action="/api/contact/" encType="multipart/form-data" noValidate>
      <input type="hidden" name="kind" value={kind} />
      <label className="trap" aria-hidden="true">Ne pas remplir<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {children}
      <p className="full small">Vos données servent uniquement à répondre à votre demande. <Link href="/confidentialite">En savoir plus</Link></p>
      <button className="btn" type="submit"><span>{button}</span><Arrow /></button>
      <p className="full result" role="status" hidden data-ok="Merci, votre message est bien envoyé. Nous vous répondrons à l’adresse indiquée." data-ko={`L’envoi n’a pas abouti. Réessayez ou écrivez à ${site.email}.`} />
    </form>
  );
}
