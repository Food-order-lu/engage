import { Page } from '@/components/Sections';
import { site } from '@/lib/site';

export const metadata = { title: 'Confidentialité et RGPD | Engage', robots: { index: false } };

export default function PrivacyPage() {
  return (
    <Page title="Confidentialité et RGPD" intro="Ce que nous faisons des données que vous nous confiez sur ce site.">
      <section className="band first">
        <div className="wrap text">
          <h2>Responsable du traitement</h2>
          <p>Engage, <mark>dénomination et siège à compléter</mark>. Pour toute question : <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <h2>Données et usage</h2>
          <p>Nous recevons uniquement ce que vous écrivez dans les formulaires : vos coordonnées, votre message et, pour une candidature, votre CV si vous le joignez. Ces données servent à répondre à votre demande ou à étudier votre candidature.</p>
          <p>Le traitement repose sur les démarches que vous engagez vous-même auprès de nous avant un éventuel contrat, et sur notre intérêt légitime à répondre aux messages reçus.</p>
          <h2>Destinataires</h2>
          <p>Votre message est lu par l’équipe d’Engage. Deux prestataires interviennent techniquement : Vercel pour l’hébergement du site et Resend pour l’envoi de l’e-mail. Ils peuvent traiter des données aux États-Unis.</p>
          <h2>Durée de conservation</h2>
          <p><mark>Durées à valider pour les messages et pour les candidatures.</mark></p>
          <h2>Cookies</h2>
          <p>Ce site ne dépose pas de cookie de mesure d’audience ni de publicité.</p>
          <h2>Vos droits</h2>
          <p>Vous pouvez demander l’accès à vos données, leur correction, leur effacement ou la limitation de leur usage, et vous opposer à leur traitement, en écrivant à l’adresse ci-dessus. Vous pouvez aussi déposer une réclamation auprès de la Commission nationale pour la protection des données (cnpd.public.lu).</p>
        </div>
      </section>
    </Page>
  );
}
