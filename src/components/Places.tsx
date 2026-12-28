/* Les trois lieux de rencontre, dessinés dans le style de la rue d'accueil. */

function Person({ x, y = 262, coat, skin, hair, flip, team }: { x: number; y?: number; coat: string; skin: string; hair: string; flip?: boolean; team?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}`}>
      <ellipse cy="1" rx="25" ry="5" fill="#07131d" opacity=".28" />
      <path d="M-13-46h12V0h-14zM1-46h12l2 46H3z" fill={team ? '#22384a' : '#41505c'} />
      <path d="M-19-42v-46q0-20 19-20t19 20v46z" fill={coat} />
      <path d="M8-90q8 2 12 16l14 12-6 8-20-13z" fill={coat} />
      <circle cx="33" cy="-57" r="5.5" fill={skin} />
      {team && <><path d="M30-72l22-6 5 19-22 6z" fill="#dfeeea" /><circle cx="-7" cy="-80" r="4" fill="#2BC0A8" /></>}
      <path d="M-5-112h10v10H-5z" fill={skin} />
      <circle cy="-123" r="15" fill={skin} />
      <path d="M-16-121q-2-21 16-21t15 14q-12 0-18-3-5 4-6 12z" fill={hair} />
    </g>
  );
}

const Door = () => (
  <svg viewBox="0 0 400 300" aria-hidden="true">
    <path d="M0 0h400v300H0z" fill="#e9e2d3" />
    <path d="M340 0h60v300h-60z" fill="#d6cfc0" />
    <path d="M0 236h400v28H0z" fill="#cfc7b6" />
    <path d="M200 30h136v234H200z" fill="#b9a98c" />
    <path d="M212 42h112v222H212z" fill="#ffe3b0" />
    <path d="M212 42h26v222h-26z" fill="#f5c987" />
    <Person x={276} coat="#8c4636" skin="#e0ac8c" hair="#5b2f22" flip />
    <g className="swing"><path d="M212 42h112v222H212z" fill="#109485" /><path d="M228 60h80v76h-80zM228 154h80v92h-80z" fill="#fff" fillOpacity=".15" /><circle cx="312" cy="156" r="5" fill="#ffe3b0" /></g>
    <path d="M36 58h84v104H36z" fill="#b9a98c" /><path d="M45 67h66v86H45z" fill="#163647" /><path d="M45 128l50-61h16v18l-56 68H45z" fill="#24505f" /><path d="M78 67v86M45 100h66" stroke="#b9a98c" strokeWidth="5" />
    <path d="M28 162h100v10H28z" fill="#b9a98c" /><path d="M36 162q6-24 16-6 8-22 18-4 10-20 18 0 12-16 28 10z" fill="#d9674f" />
    <path d="M186 258h164v10H186z" fill="#eef1ec" /><path d="M0 268h400v32H0z" fill="#5d8286" />
    <Person x={160} y={280} coat="#0b1625" skin="#c98f6e" hair="#1a1f2b" team />
  </svg>
);

const Fair = () => (
  <svg viewBox="0 0 400 300" aria-hidden="true">
    <path d="M0 0h400v300H0z" fill="#8fd6ca" />
    <circle cx="336" cy="62" r="25" fill="#fff3d6" />
    <path d="M0 200q70-54 150-28t130-22 120 18v100H0z" fill="#5fb3a9" />
    <g className="sway"><path d="M-10 26Q200 84 410 22" fill="none" stroke="#0b1625" strokeWidth="2.5" />
      {[[30, 37], [78, 46], [126, 52], [174, 54], [222, 53], [270, 48], [318, 40], [366, 31]].map(([x, y], i) => <path key={x} d={`M${x - 13} ${y}h26l-13 26z`} fill={['#e0563f', '#fff', '#0c7468', '#ffe3b0'][i % 4]} />)}
    </g>
    <path d="M0 262h400v38H0z" fill="#3f8f82" />
    <path d="M62 132h8v132h-8zM250 132h8v132h-8z" fill="#0b1625" />
    <path d="M70 138h180v90H70z" fill="#0c5f58" />
    <Person x={158} y={284} coat="#0b1625" skin="#e6b99c" hair="#5b2f22" team />
    <path d="M160 76L276 126H44z" fill="#fff" /><path d="M160 76L276 126h-64z" fill="#dfeeea" />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${44 + i * 38.7} 126h38.7v12q-19 20-38.7 0z`} fill={i % 2 ? '#fff' : '#109485'} />)}
    <path d="M54 208h212v12H54z" fill="#ffe3b0" /><path d="M62 220h196v66H62z" fill="#0b1625" />
    <text x="160" y="261" textAnchor="middle" fontSize="25" fontWeight="800" letterSpacing="-.8" fill="#fff">Engage<tspan fill="#2BC0A8">.</tspan></text>
    <Person x={306} y={280} coat="#d9674f" skin="#8a5a44" hair="#16161f" flip />
    <Person x={362} y={286} coat="#f1ece0" skin="#e0ac8c" hair="#a8743c" flip />
  </svg>
);

const Square = () => (
  <svg viewBox="0 0 400 300" aria-hidden="true">
    <path d="M0 0h400v300H0z" fill="#174a57" />
    <path d="M0 74h92v190H0zM104 40l50-40 50 40v224H104zM216 86h96v178h-96zM324 52h76v212h-76z" fill="#22626a" />
    <path d="M92 74h12v190H92zM204 60h12v204h-12zM312 86h12v178h-12z" fill="#1b5460" />
    {[[20, 100], [56, 100], [124, 70], [164, 70], [124, 120], [164, 120], [232, 112], [272, 112], [342, 84], [374, 84]].map(([x, y], i) => <path key={i} d={`M${x} ${y}h20v30h-20z`} fill={i % 3 ? '#123c49' : '#ffdf9f'} />)}
    <path d="M216 176h96l12 26H204z" fill="#e0563f" /><path d="M240 176h24l0 26h-28zM288 176h24l12 26h-32z" fill="#fff" />
    <path d="M222 202h84v62h-84z" fill="#ffe3b0" />
    <path d="M0 262h400v38H0z" fill="#5d8286" />
    <path d="M58 60h7v206h-7zM50 256h23v10H50z" fill="#0b1625" /><path d="M46 28h31l-7 34H53z" fill="#ffe9c2" /><path d="M41 28h41L61 10z" fill="#0b1625" /><circle cx="61" cy="46" r="52" fill="#ffe3b0" opacity=".14" />
    <Person x={150} y={276} coat="#0b1625" skin="#8a5a44" hair="#16161f" team />
    <Person x={250} y={276} coat="#c99a7c" skin="#e6b99c" hair="#d9d5cd" flip />
  </svg>
);

const places = [
  { title: 'Porte-à-porte', text: 'Nous allons chez les habitants, quartier par quartier, et prenons le temps d’expliquer.', Art: Door },
  { title: 'Événements', text: 'Nous tenons votre stand sur les marchés, les fêtes et les salons, là où le public vient déjà à vous.', Art: Fair },
  { title: 'Rue', text: 'Nous engageons la conversation dans les lieux de passage, avec le sourire et sans insister.', Art: Square },
];

export default function Places() {
  return (
    <section className="band places">
      <div className="wrap">
        <h2>Nous rencontrons votre public là où il est</h2>
        <ul>
          {places.map(({ title, text, Art }) => (
            <li key={title} data-view><Art /><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
