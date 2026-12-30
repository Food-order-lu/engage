import type { CSSProperties } from 'react';

/* Rangée de façades en couches : arêtes, menuiseries, matière. Le tracé se dessine
   au chargement depuis la porte centrale, puis la porte et trois fenêtres s'allument. */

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

function Facade({ x, w, h, roof, door, cols, warm, shutters, lit, n }: House & { lit: boolean; n: number }) {
  const t = G - h;
  const step = w / cols;
  const pitch = `M${x} ${t}L${x + 24} ${t - 62}H${x + w - 24}L${x + w} ${t}`;
  const gable = `M${x} ${t}L${x + w / 2} ${t - 80}L${x + w} ${t}`;
  const mansard = `M${x} ${t}L${x + 12} ${t - 52}L${x + 32} ${t - 68}H${x + w - 32}L${x + w - 12} ${t - 52}L${x + w} ${t}`;
  const outline = { pitch, gable, mansard }[roof];
  const slates = [14, 28, 42].map((d) => {
    const inset = roof === 'gable' ? (d / 80) * (w / 2) : roof === 'pitch' ? (d / 62) * 24 : (d / 52) * 12;
    return `M${x + inset + 3} ${t - d}H${x + w - inset - 3}`;
  }).join('');
  const wait = { '--d': `${Math.abs(n - LIT) * 90}ms` } as CSSProperties;
  return (
    <g style={wait}>
      {roof === 'pitch' && <path className="ln edge" pathLength={1} d={`M${x + w - 66} ${t - 62}v-26h20v26M${x + w - 70} ${t - 88}h28`} />}
      <path d={`${outline}z`} fill="#0b1625" /><path d={`${outline}z`} fill="#fff" fillOpacity=".045" />
      <path d={`M${x} ${t}h${w}v${h}H${x}z`} fill="#0b1625" /><path d={`M${x} ${t}h${w}v${h}H${x}z`} fill="url(#wall)" opacity={n % 2 ? 1 : 0.55} />
      <path d={`M${x + w - 9} ${t}h9v${h}h-9z`} fill="#000" fillOpacity=".16" />
      <path className="fine" d={slates} />
      <path className="ln edge" pathLength={1} d={`M${x} ${G}V${t}${outline.slice(1 + `${x} ${t}`.length)}V${G}`} />
      <path className="ln edge" pathLength={1} d={`M${x} ${t}h${w}`} />
      <path className="fine" d={`M${x} ${t + 6}h${w}M${x} ${G - 106}h${w}M${x} ${G - 102}h${w}M${x} ${G - 13}h${w}`} />
      {roof === 'gable' && <path className="ln part" pathLength={1} d={`M${x + w / 2 - 9} ${t - 18}v-15q9-10 18 0v15zM${x + w / 2} ${t - 18}v-19`} />}
      {roof === 'mansard' && [0.29, 0.71].map((p) => (
        <g key={p}><path d={`M${x + w * p - 13} ${t - 6}v-28q13-14 26 0v28z`} fill="#0b1625" /><path className="ln part" pathLength={1} d={`M${x + w * p - 13} ${t - 6}v-28q13-14 26 0v28zM${x + w * p} ${t - 6}v-34`} /></g>
      ))}
      {Array.from({ length: cols }, (_, c) => {
        const cx = x + step * (c + 0.5);
        const top = t + 22;
        const tall = h - 106 - 22 - 15;
        const b = top + tall;
        return (
          <g key={c}>
            {warm === c && <path className="glow" d={`M${cx - 13} ${top}h26v${tall}h-26z`} fill="url(#warm)" />}
            <path className="ln part" pathLength={1} d={`M${cx - 13} ${top}h26v${tall}h-26zM${cx} ${top}v${tall}M${cx - 13} ${top + tall * 0.32}h26`} />
            <path className="fine" d={`M${cx - 17} ${top - 4}h34M${cx - 18} ${b + 4}h36${shutters ? `M${cx - 27} ${top}h10v${tall}h-10zM${cx + 17} ${top}h10v${tall}h-10zM${cx - 27} ${top + tall / 2}h10M${cx + 17} ${top + tall / 2}h10` : ''}`} />
            {c === door ? (
              <>
                {lit && <path className="glow first" d={`M${cx - 17} ${G}v-86h34v86z`} fill="url(#open)" />}
                <path className="ln part" pathLength={1} d={`M${cx - 23} ${G}v-94h46v94M${cx - 17} ${G}v-86h34v86`} />
                {!lit && <path className="fine" d={`M${cx - 17} ${G - 68}h34M${cx - 11} ${G - 60}h22v20h-22zM${cx - 11} ${G - 33}h22v22h-22z`} />}
              </>
            ) : (
              <>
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

export default function Street() {
  return (
    <div className="street">
      <svg viewBox="0 0 2200 370" role="img" aria-label="Dessin de façades luxembourgeoises le soir. La porte du centre est éclairée." fill="none">
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".055" /><stop offset="1" stopColor="#fff" stopOpacity=".012" /></linearGradient>
          <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9bf" stopOpacity=".9" /><stop offset="1" stopColor="#f2cf8d" stopOpacity=".6" /></linearGradient>
          <linearGradient id="open" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fe9d6" /><stop offset="1" stopColor="#2bc0a8" /></linearGradient>
          <linearGradient id="spill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2bc0a8" stopOpacity=".42" /><stop offset="1" stopColor="#2bc0a8" stopOpacity="0" /></linearGradient>
          <radialGradient id="halo"><stop offset="0" stopColor="#2bc0a8" stopOpacity=".3" /><stop offset=".45" stopColor="#2bc0a8" stopOpacity=".09" /><stop offset="1" stopColor="#2bc0a8" stopOpacity="0" /></radialGradient>
        </defs>
        <g transform={`translate(${shift} 0)`}>{houses.map((o, i) => <Facade key={o.x} {...o} n={i} lit={i === LIT} />)}</g>
        <circle className="glow first" cx={MID} cy={G - 44} r="230" fill="url(#halo)" />
        <path className="glow first" d={`M${MID - 17} ${G}h34l28 34H${MID - 45}z`} fill="url(#spill)" />
        <path className="ln edge" pathLength={1} d={`M${MID} ${G}H0M${MID} ${G}H2200`} />
      </svg>
    </div>
  );
}
