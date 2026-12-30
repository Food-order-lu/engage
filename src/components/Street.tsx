import type { CSSProperties } from 'react';

/* Signature animée de l'accueil, en trois couches : toits lointains, façades, lumière.
   Tracé puis allumage en CSS ; la parallaxe du curseur vient de src/lib/behaviour.ts. */

const G = 336;
const MID = 1100;
type Roof = 'pitch' | 'gable' | 'mansard';
type House = { x: number; w: number; h: number; roof: Roof; door: number; cols: number; warm?: number; shutters?: boolean };

const rows: Omit<House, 'x'>[] = [
  { w: 214, h: 190, roof: 'pitch', door: 0, cols: 3 },
  { w: 176, h: 210, roof: 'gable', door: 1, cols: 2 },
  { w: 212, h: 206, roof: 'mansard', door: 2, cols: 3, shutters: true },
  { w: 178, h: 188, roof: 'gable', door: 0, cols: 2, warm: 1 },
  { w: 184, h: 218, roof: 'mansard', door: 2, cols: 3 },
  { w: 272, h: 230, roof: 'pitch', door: 1, cols: 3, shutters: true },
  { w: 184, h: 200, roof: 'gable', door: 1, cols: 2, warm: 0 },
  { w: 216, h: 216, roof: 'mansard', door: 0, cols: 3, warm: 2 },
  { w: 176, h: 186, roof: 'pitch', door: 1, cols: 2 },
  { w: 178, h: 210, roof: 'gable', door: 0, cols: 2 },
  { w: 210, h: 194, roof: 'mansard', door: 2, cols: 3, shutters: true },
];
const LIT = 5;
const houses: House[] = rows.reduce<House[]>((all, r) => {
  const last = all[all.length - 1];
  return [...all, { ...r, x: last ? last.x + last.w : 0 }];
}, []);
const shift = MID - (houses[LIT].x + houses[LIT].w / 2);

function Facade({ x, w, h, roof, door, cols, warm, shutters, n }: House & { n: number }) {
  const t = G - h;
  const lit = n === LIT;
  const step = w / cols;
  const outline = {
    pitch: `M${x} ${t}L${x + 24} ${t - 62}H${x + w - 24}L${x + w} ${t}`,
    gable: `M${x} ${t}L${x + w / 2} ${t - 80}L${x + w} ${t}`,
    mansard: `M${x} ${t}L${x + 12} ${t - 52}L${x + 32} ${t - 68}H${x + w - 32}L${x + w - 12} ${t - 52}L${x + w} ${t}`,
  }[roof];
  const slates = [12, 24, 36, 48].map((d) => {
    const inset = roof === 'gable' ? (d / 80) * (w / 2) : roof === 'pitch' ? (d / 62) * 24 : (d / 52) * 12;
    return `M${x + inset + 3} ${t - d}H${x + w - inset - 3}`;
  }).join('');
  // La façade reçoit la lumière de la porte du côté tourné vers elle
  const near = Math.abs(n - LIT) === 1;
  return (
    <g style={{ '--d': `${Math.abs(n - LIT) * 45}ms` } as CSSProperties}>
      {roof === 'pitch' && <><path d={`M${x + w - 66} ${t - 50}v-38h20v38z`} fill="#15263a" /><path className="ln edge" pathLength={1} d={`M${x + w - 66} ${t - 62}v-26h20v26M${x + w - 70} ${t - 88}h28`} /></>}
      <path d={`${outline}z`} fill="url(#tile)" />
      <path d={`M${x} ${t}h${w}v${h}H${x}z`} fill={n % 2 ? 'url(#wallA)' : 'url(#wallB)'} />
      <path d={`M${x} ${t}h${w}v11H${x}z`} fill="#050b13" fillOpacity=".38" />
      <path d={`M${x + w - 12} ${t}h12v${h}h-12z`} fill="#050b13" fillOpacity=".3" />
      {near && <path className="glow first" d={`M${x} ${t}h${w}v${h}H${x}z`} fill={n < LIT ? 'url(#sideL)' : 'url(#sideR)'} />}
      <path className="fine" d={slates} />
      <path className="fine" d={`M${x} ${t + 6}h${w}M${x} ${G - 106}h${w}M${x} ${G - 102}h${w}M${x} ${G - 13}h${w}`} />
      <path className="ln edge" pathLength={1} d={`M${x} ${G}V${t}${outline.slice(`M${x} ${t}`.length)}V${G}M${x} ${t}h${w}`} />
      {roof === 'gable' && <path className="ln part" pathLength={1} d={`M${x + w / 2 - 9} ${t - 18}v-15q9-10 18 0v15zM${x + w / 2} ${t - 18}v-19`} fill="#0a1522" />}
      {roof === 'mansard' && [0.29, 0.71].map((p) => <path key={p} className="ln part" pathLength={1} d={`M${x + w * p - 13} ${t - 6}v-28q13-14 26 0v28zM${x + w * p} ${t - 6}v-34`} fill="#0a1522" />)}
      {Array.from({ length: cols }, (_, c) => {
        const cx = x + step * (c + 0.5);
        const top = t + 22;
        const tall = h - 106 - 22 - 15;
        const b = top + tall;
        return (
          <g key={c}>
            <path d={`M${cx - 13} ${top}h26v${tall}h-26z`} fill="url(#pane)" />
            {warm === c && (
              <g className="glow warm" style={{ '--n': n } as CSSProperties}>
                <ellipse cx={cx} cy={top + tall / 2} rx="58" ry={tall * 0.95} fill="url(#lamp)" />
                <path d={`M${cx - 13} ${top}h26v${tall}h-26z`} fill="url(#warm)" />
                <path d={`M${cx - 13} ${top}h9q1 ${tall * 0.55}-9 ${tall * 0.82}zM${cx + 13} ${top}h-9q-1 ${tall * 0.55} 9 ${tall * 0.82}z`} fill="#fff4dc" fillOpacity=".5" />
              </g>
            )}
            <path className="ln part" pathLength={1} d={`M${cx - 13} ${top}h26v${tall}h-26zM${cx} ${top}v${tall}M${cx - 13} ${top + tall * 0.32}h26`} />
            <path className="fine" d={`M${cx - 17} ${top - 4}h34M${cx - 18} ${b + 4}h36M${cx - 16} ${b + 7}h32${shutters ? `M${cx - 27} ${top}h10v${tall}h-10zM${cx + 17} ${top}h10v${tall}h-10zM${cx - 27} ${top + tall / 2}h10M${cx + 17} ${top + tall / 2}h10` : ''}`} />
            {c === door ? (
              <>
                <path d={`M${cx - 17} ${G}v-86h34v86z`} fill="#0a1522" />
                {lit && <path className="glow first" d={`M${cx - 17} ${G}v-86h34v86z`} fill="url(#open)" />}
                <path className="ln part" pathLength={1} d={`M${cx - 23} ${G}v-94h46v94M${cx - 17} ${G}v-86h34v86`} />
                {!lit && <path className="fine" d={`M${cx - 17} ${G - 68}h34M${cx - 11} ${G - 60}h22v20h-22zM${cx - 11} ${G - 33}h22v22h-22z`} />}
              </>
            ) : (
              <>
                <path d={`M${cx - 13} ${G - 86}h26v48h-26z`} fill="url(#pane)" />
                <path className="ln part" pathLength={1} d={`M${cx - 13} ${G - 86}h26v48h-26zM${cx} ${G - 86}v48M${cx - 13} ${G - 70}h26`} />
                <path className="fine" d={`M${cx - 18} ${G - 34}h36`} />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Ligne de toits lointaine, reprise en tête des pages intérieures. */
export const skyline = 'M-40 336V176l46-44 46 44h34v-34h70v34l22-60 22 60h60l54-52 54 52v-26h92v26h40l14-96 14 96h26l12-128 12 128h26l14-96 14 96h52v-30l40-40 40 40v30h86l60-50 60 50h30v-40h110v40h44l52-58 52 58h70v-28h66v28l30-34 30 34h62l16-104 16 104h48v-42h96v42l48-46 48 46h70v-30h84v30h40l46-50 46 50v160z';

export default function Street() {
  return (
    <div className="street">
      <svg viewBox="0 0 2200 420" role="img" aria-label="Façades luxembourgeoises le soir. La porte du centre est ouverte et éclairée." fill="none">
        <defs>
          <linearGradient id="wallA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2d41" /><stop offset="1" stopColor="#0e1b2b" /></linearGradient>
          <linearGradient id="wallB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16273a" /><stop offset="1" stopColor="#0c1827" /></linearGradient>
          <linearGradient id="tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#203349" /><stop offset="1" stopColor="#101e2f" /></linearGradient>
          <linearGradient id="pane" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#24394f" /><stop offset=".5" stopColor="#0c1826" /></linearGradient>
          <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6b5" /><stop offset="1" stopColor="#dba85c" /></linearGradient>
          <radialGradient id="lamp"><stop offset="0" stopColor="#f3c67c" stopOpacity=".36" /><stop offset="1" stopColor="#f3c67c" stopOpacity="0" /></radialGradient>
          <linearGradient id="open" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b5f6ea" /><stop offset=".5" stopColor="#5fdcc7" /><stop offset="1" stopColor="#2bc0a8" /></linearGradient>
          <linearGradient id="sideL"><stop offset=".3" stopColor="#2bc0a8" stopOpacity="0" /><stop offset="1" stopColor="#2bc0a8" stopOpacity=".13" /></linearGradient>
          <linearGradient id="sideR"><stop offset="0" stopColor="#2bc0a8" stopOpacity=".13" /><stop offset=".7" stopColor="#2bc0a8" stopOpacity="0" /></linearGradient>
          <radialGradient id="halo"><stop offset="0" stopColor="#5fdcc7" stopOpacity=".42" /><stop offset=".4" stopColor="#2bc0a8" stopOpacity=".13" /><stop offset="1" stopColor="#2bc0a8" stopOpacity="0" /></radialGradient>
          <radialGradient id="floor"><stop offset="0" stopColor="#7fe9d6" stopOpacity=".6" /><stop offset=".45" stopColor="#2bc0a8" stopOpacity=".2" /><stop offset="1" stopColor="#2bc0a8" stopOpacity="0" /></radialGradient>
          <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#13243a" /><stop offset="1" stopColor="#0b1625" /></linearGradient>
          <clipPath id="ground"><path d={`M0 ${G}h2200v84H0z`} /></clipPath>
        </defs>
        <g className="far"><path d={skyline} transform="translate(-30 -62) scale(1.04 1)" fill="#fff" fillOpacity=".025" stroke="#fff" strokeOpacity=".1" /></g>
        <g className="mid">
          <path d={`M-40 ${G}h2280v84H-40z`} fill="url(#road)" />
          <g transform={`translate(${shift} 0)`}>{houses.map((o, i) => <Facade key={o.x} {...o} n={i} />)}</g>
          <g className="door">
            <circle className="glow first" cx={MID} cy={G - 44} r="250" fill="url(#halo)" />
            <g clipPath="url(#ground)"><ellipse className="glow first" cx={MID} cy={G} rx="210" ry="66" fill="url(#floor)" /></g>
            <path className="glow first" d={`M${MID - 26} ${G}h52v5h-52zM${MID - 32} ${G + 5}h64v5h-64z`} fill="#8feedd" fillOpacity=".4" />
          </g>
          <path className="ln edge" pathLength={1} d={`M${MID} ${G}H-40M${MID} ${G}H2240`} />
          <path className="fine" d={`M-40 ${G + 26}H2240`} />
        </g>
      </svg>
    </div>
  );
}
