/* Trois lieux, dessinés avec le même trait que les façades de l'accueil. */
const Door = () => (
  <svg viewBox="0 0 360 220" aria-hidden="true">
    <path className="w" d="M0 0h360v196H0z" /><path className="f" d="M0 40h360M0 74h360M0 108h360M0 142h360M60 0v40M190 0v40M300 0v40M24 40v34M110 40v34M320 40v34M64 74v34M330 108v34M20 108v34M310 142v34" />
    <path className="b" d="M126 26h108v170H126z" /><path className="k" d="M126 196V26h108v170M138 196V38h84v158M138 66h84M180 38v28" />
    <path className="a" d="M138 66h84v130h-84z" /><path className="o" d="M138 66l46 12v124l-46-6z" /><path className="f" d="M146 82l30 7v42l-30-6zM146 138l30 7v44l-30-6z" /><circle cx="178" cy="142" r="2.5" className="d" />
    <path className="b" d="M272 62h52v78h-52z" /><path className="k" d="M272 62h52v78h-52zM298 62v78M272 88h52M264 146h68M40 62h52v78H40zM66 62v78M40 88h52M32 146h68" />
    <path className="b" d="M112 196h136v10H112z" /><path className="k" d="M112 196h136v10H112zM0 206h360" />
  </svg>
);
const Fair = () => (
  <svg viewBox="0 0 360 220" aria-hidden="true">
    <path className="f" d="M18 206V118h54V92l28-20 28 20v26M232 118V84h46v34h64v88M36 134h16v20H36zM36 168h16v20H36zM304 134h18v20h-18zM304 168h18v20h-18z" />
    <path className="f" d="M0 34Q180 84 360 30" /><path className="f" d="M42 44l8 15 9-11M98 56l8 15 9-13M154 61l9 15 8-15M212 60l9 14 8-16M270 51l9 14 7-17M322 40l9 13 6-17" />
    <path className="b" d="M92 128h176v78H92z" /><path className="k" d="M92 206v-78M268 206v-78" />
    <path className="b" d="M104 84h152l22 32H82z" /><path className="a" d="M121 84h34l-8 32h-31zM205 84h-34l-3 32h30zM239 84h17l22 32h-32z" opacity=".9" /><path className="k" d="M104 84h152l22 32H82z" />
    <path className="b" d="M82 116h196q0 14-16 14t-16-14q0 14-16.500 14t-16.500-14q0 14-16.500 14t-16.500-14q0 14-16.500 14t-16.500-14q0 14-16 14t-16-14q0 14-16 14t-16-14z" /><path className="k" d="M82 116h196q0 14-16 14t-16-14q0 14-16.500 14t-16.500-14q0 14-16.500 14t-16.500-14q0 14-16.500 14t-16.500-14q0 14-16 14t-16-14q0 14-16 14t-16-14z" />
    <path className="b" d="M84 160h192v10H84zM94 170h172v36H94z" /><path className="k" d="M84 160h192v10H84zM94 170h172v36H94zM0 206h360" /><path className="k" d="M200 160v-15h22v15M206 145v-6h22v21" />
  </svg>
);
const Square = () => (
  <svg viewBox="0 0 360 220" aria-hidden="true">
    <path className="w" d="M0 74h78v132H0zM78 52l44-34 44 34v154H78zM166 84h86v122h-86zM252 40h108v166H252z" />
    <path className="f" d="M16 92h16v26H16zM46 92h16v26H46zM16 134h16v26H16zM46 134h16v26H46zM96 72h16v28H96zM132 72h16v28h-16zM96 118h16v28H96zM132 118h16v28h-16zM182 100h16v26h-16zM220 100h16v26h-16zM270 62h16v28h-16zM304 62h16v28h-16zM336 62h16v28h-16zM270 108h16v28h-16zM304 108h16v28h-16zM336 108h16v28h-16z" />
    <path className="k" d="M0 74h78M78 206V52l44-34 44 34v154M166 84h86M252 206V40h108" />
    <path className="b" d="M178 146h62v60h-62z" /><path className="a" d="M172 128h74l10 20h-94z" /><path className="k" d="M172 128h74l10 20h-94zM178 148v58M240 148v58M178 178h62" />
    <path className="b" d="M286 154h56v6h-56z" /><path className="k" d="M282 172h64M286 154h56v6h-56zM290 172v34M338 172v34M290 160v12M338 160v12" />
    <path className="k" d="M60 206V66M50 206h20M50 46h20l-4 20H54zM46 46h28L60 34z" /><path className="d" d="M52 48h16l-3 16H55z" /><path className="k" d="M0 206h360" />
  </svg>
);
const places = [
  { title: 'Porte-à-porte', text: 'Nous allons chez les habitants, quartier par quartier, et prenons le temps d’expliquer.', Art: Door },
  { title: 'Événements', text: 'Nous tenons votre stand sur les marchés, les fêtes et les salons.', Art: Fair },
  { title: 'Rue', text: 'Nous engageons la conversation dans les lieux de passage, sans insister.', Art: Square },
];

export default function Places() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 data-in>Nous rencontrons votre public là où il est</h2>
        <ul className="places">
          {places.map(({ title, text, Art }) => <li key={title} className="card" data-in><Art /><h3>{title}</h3><p>{text}</p></li>)}
        </ul>
      </div>
    </section>
  );
}
