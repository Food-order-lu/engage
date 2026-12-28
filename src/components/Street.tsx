import { greetings } from '@/lib/site';

/* La rue : cinq portes, cinq langues. Le point du logo va de porte en porte
   (animation dans src/lib/motion.ts). Sans JavaScript, la deuxième porte est ouverte. */

const G = 365; // ligne du trottoir
type House = { x: number; w: number; h: number; wall: string; shade: string; trim: string; door: string; roof: 'pitch' | 'gable' | 'mansard'; doorAt: number; shutters?: string };

const houses: House[] = [
  { x: -60, w: 250, h: 196, wall: '#2f6a6c', shade: '#27595d', trim: '#9cc4bd', door: '#0f2f3a', roof: 'pitch', doorAt: 0.7 },
  { x: 190, w: 226, h: 218, wall: '#e9e2d3', shade: '#cfc9bc', trim: '#b9a98c', door: '#109485', roof: 'mansard', doorAt: 0.27, shutters: '#2b7f7a' },
  { x: 416, w: 214, h: 200, wall: '#7fb3aa', shade: '#6b9d96', trim: '#e6efe9', door: '#14384a', roof: 'gable', doorAt: 0.7 },
  { x: 630, w: 268, h: 232, wall: '#d5e2dc', shade: '#bccdc6', trim: '#8fa9a3', door: '#b4553f', roof: 'pitch', doorAt: 0.5, shutters: '#4b7f86' },
  { x: 898, w: 216, h: 204, wall: '#c99a7c', shade: '#b3866a', trim: '#f0e0cf', door: '#0f4c52', roof: 'gable', doorAt: 0.3 },
  { x: 1114, w: 248, h: 214, wall: '#f1ece0', shade: '#d8d2c5', trim: '#a9b9ae', door: '#1b3f63', roof: 'mansard', doorAt: 0.7, shutters: '#109485' },
  { x: 1362, w: 300, h: 194, wall: '#3c7a78', shade: '#326a69', trim: '#a9cfc7', door: '#0f2f3a', roof: 'pitch', doorAt: 0.5 },
];
const DW = 44;
const DH = 88;

function Roof({ x, w, h, roof }: House) {
  const t = G - h;
  if (roof === 'gable')
    return (
      <>
        <path d={`M${x - 6} ${t + 2}L${x + w / 2} ${t - 82}L${x + w + 6} ${t + 2}z`} fill="#1b3442" />
        <path d={`M${x + w / 2} ${t - 82}L${x + w + 6} ${t + 2}H${x + w / 2 + 26}z`} fill="#142a37" />
        <circle cx={x + w / 2} cy={t - 26} r="11" fill="#0e2230" stroke="#6f97a0" strokeWidth="3" />
      </>
    );
  if (roof === 'mansard')
    return (
      <>
        <path d={`M${x - 5} ${t + 2}L${x + 14} ${t - 56}H${x + w - 14}L${x + w + 5} ${t + 2}z`} fill="#21404e" />
        <path d={`M${x + 14} ${t - 56}L${x + 36} ${t - 72}H${x + w - 36}L${x + w - 14} ${t - 56}z`} fill="#16303d" />
        {[0.27, 0.73].map((p) => (
          <g key={p} transform={`translate(${x + w * p} ${t - 46})`}>
            <path d="M-17 40V6Q0-12 17 6V40z" fill="#dfe8e2" />
            <path d="M-11 38V9Q0-3 11 9V38z" fill={p < 0.5 ? '#ffe3b0' : '#123040'} />
            <path d="M0 2V38M-11 22H11" stroke="#dfe8e2" strokeWidth="2.5" />
          </g>
        ))}
      </>
    );
  return (
    <>
      <path d={`M${x + w * 0.76} ${t - 74}h22v46h-22z`} fill="#8f5a48" />
      <path d={`M${x + w * 0.76 - 3} ${t - 78}h28v7h-28z`} fill="#6f4437" />
      <path d={`M${x - 7} ${t + 2}L${x + 26} ${t - 60}H${x + w - 26}L${x + w + 7} ${t + 2}z`} fill="#1d3947" />
      <path d={`M${x + 26} ${t - 60}H${x + w - 26}l4 8H${x + 22}z`} fill="#2c5160" />
    </>
  );
}

function Window({ x, y, lit, trim, shutters, box }: { x: number; y: number; lit: boolean; trim: string; shutters?: string; box?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {shutters && <path d="M-33-1h13v52h-13zM20-1h13v52H20z" fill={shutters} />}
      <path d="M-19-5h38v60h-38z" fill={trim} />
      <path d="M-14 0h28v50h-28z" fill={lit ? '#ffdf9f' : '#163647'} />
      {lit ? <path d="M-14 0h9q1 26-9 40zM14 0H5q-1 26 9 40z" fill="#fff3d6" /> : <path d="M-14 34L8 0h6v8L-14 50z" fill="#24505f" />}
      <path d="M0 0v50M-14 18h28" stroke={trim} strokeWidth="3" />
      <path d="M-23 54h46v6h-46z" fill={trim} />
      {box && <path d="M-18 54q3-12 8-3 4-11 9-2 5-10 9 1 6-8 10 4z" fill="#d9674f" />}
    </g>
  );
}

function HouseShape({ house, i }: { house: House; i: number }) {
  const { x, w, h, wall, shade, trim, door, doorAt, shutters } = house;
  const t = G - h;
  const cx = x + w * doorAt;
  const k = i - 1;
  const g = greetings[k];
  const up = w > 240 ? [0.2, 0.5, 0.8] : [0.27, 0.73];
  const down = up.filter((p) => Math.abs(x + w * p - cx) > 60);
  return (
    <g className={g ? `house${k === 1 ? ' open' : ''}` : 'house'} data-door={g ? k : undefined} data-x={g ? cx : undefined}>
      <Roof {...house} />
      <path d={`M${x} ${t}h${w}v${h}H${x}z`} fill={wall} />
      <path d={`M${x + w - 16} ${t}h16v${h}h-16z`} fill={shade} />
      <path d={`M${x - 4} ${t - 3}h${w + 8}v8h${-w - 8}z`} fill={trim} />
      <path d={`M${x} ${t + 5}h${w}v6H${x}z`} fill={shade} />
      <path d={`M${x} ${G - 18}h${w}v18H${x}z`} fill={shade} />
      {up.map((p, n) => (
        <Window key={p} x={x + w * p} y={t + 26} lit={(i * 2 + n) % 3 === 0} trim={trim} shutters={shutters} box={i % 2 === 1} />
      ))}
      {down.map((p, n) => (
        <Window key={p} x={x + w * p} y={G - 86} lit={(i + n) % 2 === 0} trim={trim} />
      ))}
      <g transform={`translate(${cx} ${G})`}>
        <path d={`M${-DW / 2 - 8} 0V${-DH - 8}h${DW + 16}V0z`} fill={trim} />
        <path d={`M${-DW / 2} 0v${-DH}h${DW}V0z`} fill="#ffe3b0" />
        <path d={`M${-DW / 2} 0v${-DH}h12V0zM${-DW / 2} 0h${DW}v-6h${-DW}z`} fill="#f5c987" />
        {g && (
          <g fill={['#24505f', '#8c4636', '#2b6f6a', '#3b4f73', '#7b5a35'][k]}>
            <circle cx="4" cy="-57" r="9.5" fill={['#8a5a44', '#e0ac8c', '#c98f6e', '#6e4535', '#e6b99c'][k]} />
            <path d={['M-6-59q0-12 10-12t10 12q-10-7-20 0z', 'M-7-52q-2-18 11-18t11 18q-3-10-11-10t-11 10z', 'M-6-59q1-11 10-11t10 11q-10-4-20 0z', 'M-7-50q-3-20 11-20t11 20q-2-11-11-11t-11 11z', 'M-6-60q2-9 10-9t10 9q-10-3-20 0z'][k]} fill={['#1a1f2b', '#5b2f22', '#d9d5cd', '#16161f', '#a8743c'][k]} />
            <path d="M-11-6v-28q0-12 15-12t15 12v28z" />
          </g>
        )}
        <g className="leaf">
          <path d={`M${-DW / 2} 0v${-DH}h${DW}V0z`} fill={door} />
          <path d="M-15-80h30v28h-30zM-15-44h30v34h-30z" fill="#fff" fillOpacity=".13" />
          <circle cx="15" cy="-46" r="2.6" fill="#ffe3b0" />
        </g>
        <path d={`M${-DW / 2 - 14} 0h${DW + 28}v7h${-DW - 28}z`} fill="#c7d3cf" />
      </g>
      {g && <path className="hit" d={`M${x} ${t}h${w}v${h}H${x}z`} fill="transparent" />}
    </g>
  );
}

function Bubble({ i }: { i: number }) {
  const house = houses[i + 1];
  const g = greetings[i];
  const cx = house.x + house.w * house.doorAt;
  const w = Math.max(118, g.hello.length * 17 + 40);
  return (
    <g transform={`translate(${cx} ${G - DH - 22})`}>
      <g className={`bubble${i === 1 ? ' open' : ''}`} data-bubble={i}>
        <path d="M-10-14L0 4 12-14z" fill="#fff" />
        <rect x={-w / 2} y="-78" width={w} height="66" rx="18" fill="#fff" />
        <text y="-46" textAnchor="middle" fontSize="25" fontWeight="800" fill="#0B1625" lang={g.code}>{g.hello}</text>
        <text y="-25" textAnchor="middle" fontSize="14" fontWeight="600" fill="#0c7468">{g.lang}</text>
      </g>
    </g>
  );
}

export default function Street() {
  return (
    <div className="street" data-street>
      <svg viewBox="0 0 1600 440" role="img" aria-label="Une rue au Luxembourg le soir. Le point vert du logo Engage va de porte en porte et chaque porte s’ouvre dans une langue différente : luxembourgeois, français, allemand, portugais et anglais.">
        <defs>
          <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c5a63" /><stop offset="1" stopColor="#2b7f7e" /></linearGradient>
          <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a3a48" /><stop offset="1" stopColor="#0f2532" /></linearGradient>
        </defs>
        {/* Au loin : plateau, flèches et pont */}
        <path d="M0 200Q200 130 420 158T860 120 1240 132 1600 96V380H0z" fill="url(#far)" opacity=".55" />
        <g fill="#17505a">
          <path d="M560 160V84l12-44 12 44v76zM606 160V96l10-38 10 38v64zM540 160v-34h104v34z" />
          <path d="M1290 150V78l11-46 11 46v72zM1270 150v-30h72v30z" />
        </g>
        <circle cx="1010" cy="42" r="19" fill="#eaf7f1" />
        {houses.map((h, i) => <HouseShape key={h.x} house={h} i={i} />)}
        <path d="M-40 365H1640V388H-40z" fill="#5d8286" />
        <path d="M-40 388H1640V395H-40z" fill="#3e6269" />
        <path d="M-40 395H1640V460H-40z" fill="url(#road)" />
        <g>
          {greetings.map((g, i) => {
            const h = houses[i + 1];
            return <path key={g.code} className={`spill${i === 1 ? ' open' : ''}`} data-spill={i} transform={`translate(${h.x + h.w * h.doorAt} ${G})`} d="M-30 7H30L74 75H-58z" fill="#ffe3b0" />;
          })}
        </g>
        {[400, 1106].map((x) => (
          <g key={x} transform={`translate(${x} 384)`}>
            <path d="M-3 0V-190h6V0zM-9 0h18v-10H-9z" fill="#0b1c28" />
            <path d="M-13-220h26l-6 32H-7z" fill="#ffe9c2" /><path d="M-17-220h34L0-236z" fill="#0b1c28" />
            <circle cy="-204" r="46" fill="#ffe3b0" opacity=".13" />
          </g>
        ))}
        {greetings.map((g, i) => <Bubble key={g.code} i={i} />)}
        <g data-dot transform="translate(566 378)">
          <ellipse data-shadow cx="0" cy="13" rx="15" ry="4" fill="#07131d" opacity=".5" />
          <g data-ball><circle r="15" fill="#2BC0A8" /><circle cx="-5" cy="-5" r="4.5" fill="#a5f0e2" /></g>
        </g>
      </svg>
    </div>
  );
}
