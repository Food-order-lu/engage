import { site } from '@/lib/site';

/* Reçoit les formulaires Contact et Carrières et les transmet par e-mail via Resend.
   Variables d'environnement : RESEND_API_KEY, et CONTACT_FROM (expéditeur sur un domaine vérifié). */

const fields = {
  contact: ['Nom', 'Organisation', 'E-mail', 'Téléphone', 'Profil', 'Message'],
  candidature: ['Prénom', 'Nom', 'E-mail', 'Téléphone', 'Langues', 'Message'],
} as const;
const required = { contact: ['Nom', 'E-mail', 'Message'], candidature: ['Prénom', 'Nom', 'E-mail', 'Téléphone'] };
const MAX_FILE = 4_000_000;

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const data = await request.formData().catch(() => null);
  const kind = data?.get('kind');
  if (!data || (kind !== 'contact' && kind !== 'candidature')) return fail('Formulaire invalide.', 400);
  if (data.get('website')) return Response.json({ ok: true }); // piège à robots

  const value = (name: string) => data.getAll(name).map(String).join(', ').trim().slice(0, name === 'Message' ? 5000 : 200);
  if (required[kind].some((name) => !value(name))) return fail('Complétez les champs obligatoires.', 400);
  const email = value('E-mail');
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return fail('L’adresse e-mail n’est pas valide.', 400);

  const attachments: { filename: string; content: string }[] = [];
  const cv = data.get('CV');
  if (kind === 'candidature' && cv instanceof File && cv.size > 0) {
    if (cv.size > MAX_FILE) return fail('Le fichier dépasse 4 Mo.', 413);
    const bytes = Buffer.from(await cv.arrayBuffer());
    if (bytes.subarray(0, 5).toString('latin1') !== '%PDF-') return fail('Le CV doit être un fichier PDF.', 415);
    attachments.push({ filename: 'CV.pdf', content: bytes.toString('base64') });
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) {
    console.error('Formulaire : RESEND_API_KEY ou CONTACT_FROM manquant');
    return fail(`L’envoi est indisponible. Écrivez à ${site.email}.`, 503);
  }

  const name = [kind === 'candidature' && value('Prénom'), value('Nom')].filter(Boolean).join(' ').replace(/[\r\n]+/g, ' ');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [site.email],
      reply_to: email,
      subject: `${kind === 'candidature' ? 'Candidature' : 'Projet'} : ${name}`,
      text: fields[kind].map((f) => `${f} : ${value(f) || '-'}`).join('\n'),
      attachments,
    }),
  }).catch(() => null);
  if (!res?.ok) {
    console.error('Formulaire : échec Resend', res?.status);
    return fail(`L’envoi n’a pas abouti. Écrivez à ${site.email}.`, 502);
  }
  return Response.json({ ok: true });
}
