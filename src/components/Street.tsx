/* Façades luxembourgeoises en dessin au trait, une seule porte éclairée. Image fixe. */

const G = 330; // sol
const LINE = '#7fa9ad';
const NIGHT = '#0b1625';
type House = { x: number; w: number; h: number; roof: 'pitch' | 'gable' | 'mansard'; door: number; cols: number };

const houses: House[] = [
  { x: 0, w: 222, h: 188, roof: 'pitch', door: 2, cols: 3 },
  { x: 222, w: 196, h: 214, roof: 'mansard', door: 0, cols: 3 },
  { x: 418, w: 178, h: 186, roof: 'gable', door: 1, cols: 2 },
  { x: 596, w: 288, h: 222, roof: 'pitch', door: 2, cols: 4 },
  { x: 884, w: 184, h: 192, roof: 'gable', door: 0, cols: 2 },
  { x: 1068, w: 226, h: 212, roof: 'mansard', door: 2, cols: 3 },
  { x: 1294, w: 306, h: 184, roof: 'pitch', door: 1, cols: 4 },
];
const LIT = 3;

function Facade({ x, w, h, roof, door, cols, lit }: House & { lit: boolean }) {
  const t = G - h;
  const step = w / cols;
  const at = (c: number) => x + step * (c + 0.5);
  const roofLine =
    roof === 'gable' ? `M${x} ${t}L${x + w / 2} ${t - 88}L${x + w} ${t}z`
    : roof === 'mansard' ? `M${x} ${t}L${x + 14} ${t - 58}H${x + w - 14}L${x + w} ${t}zM${x + 14} ${t - 58}L${x + 34} ${t - 74}H${x + w - 34}L${x + w - 14} ${t - 58}`
    : `M${x} ${t}L${x + 26} ${t - 64}H${x + w - 26}L${x + w} ${t}z`;
  return (
    <g>
      {roof === 'pitch' && <path d={`M${x + w - 74} ${t - 60}v-34h24v34M${x + w - 78} ${t - 94}h32`} />}
      <path d={roofLine} fill={NIGHT} />
      <path d={`M${x} ${t}h${w}v${h}H${x}z`} fill={NIGHT} />
      <path d={`M${x} ${t + 7}h${w}M${x} ${G - 104}h${w}M${x} ${G - 14}h${w}`} opacity=".5" />
      {roof === 'gable' && <circle cx={x + w / 2} cy={t - 32} r="11" />}
      {roof === 'mansard' && [0.28, 0.72].map((p) => (
        <path key={p} d={`M${x + w * p - 14} ${t - 8}v-30q14-16 28 0v30zM${x + w * p} ${t - 8}v-38`} fill={NIGHT} />
      ))}
      {Array.from({ length: cols }, (_, c) => {
        const cx = at(c);
        const top = t + 24;
        const tall = h - 104 - 24 - 14;
        return (
          <g key={c}>
            <path d={`M${cx - 15} ${top}h30v${tall}h-30zM${cx} ${top}v${tall}M${cx - 15} ${top + 20}h30M${cx - 20} ${top + tall + 5}h40`} />
            {c === door ? (
              <>
                <path d={`M${cx - 26} ${G}v-96h52v96`} />
                <path d={`M${cx - 19} ${G}v-89h38v89z`} fill={lit ? '#2bc0a8' : NIGHT} stroke={lit ? '#2bc0a8' : LINE} />
                {!lit && <path d={`M${cx - 19} ${G - 70}h38M${cx - 11} ${G - 60}h22v20h-22zM${cx - 11} ${G - 32}h22v22h-22z`} opacity=".6" />}
              </>
            ) : (
              <path d={`M${cx - 15} ${G - 84}h30v50h-30zM${cx} ${G - 84}v50M${cx - 15} ${G - 65}h30M${cx - 20} ${G - 29}h40`} />
            )}
          </g>
        );
      })}
    </g>
  );
}

export default function Street() {
  const h = houses[LIT];
  const cx = h.x + (h.w / h.cols) * (h.door + 0.5);
  return (
    <div className="street">
      <svg viewBox="0 0 1600 380" role="img" aria-label="Dessin au trait d’une rue luxembourgeoise. Une seule porte est éclairée." fill="none" stroke={LINE} strokeWidth="1.5" strokeLinejoin="round">
        {houses.map((o, i) => <Facade key={o.x} {...o} lit={i === LIT} />)}
        <path d={`M${cx - 19} ${G}h38l34 50H${cx - 53}z`} fill="#2bc0a8" fillOpacity=".22" stroke="none" />
        <path d={`M0 ${G}H1600`} />
      </svg>
    </div>
  );
}
