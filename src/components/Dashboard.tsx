import { useMemo, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { ui, type Lang } from '../i18n';

// Lectures mensuelles fictives (en dizaines de millions) : Web, Mobile, TV, Tablette
const donnees = [
  [42, 45, 50, 48, 55, 60, 52, 47, 58, 63, 66, 72],
  [35, 38, 36, 41, 43, 47, 45, 50, 52, 49, 55, 58],
  [22, 20, 25, 24, 27, 26, 30, 28, 31, 35, 34, 38],
  [30, 33, 31, 38, 41, 44, 49, 51, 46, 48, 53, 57],
];
const somme = (a: number[]) => a.reduce((x, y) => x + y, 0);

const R = 60;
const C = 2 * Math.PI * R;
const [X0, W, Y0, H] = [40, 560, 190, 170];

const liveRatio = (plateforme: number, mois: number) => {
  const base = [0.42, 0.38, 0.52, 0.45][plateforme];
  return Math.min(0.72, Math.max(0.28, base + ((mois + plateforme) % 5) * 0.02 - 0.04));
};

type Ventilation = 'device' | 'content';
type Tip = { mois: string; cat: string; val: number; totalMois: number; x: number; y: number };

function toggleSelection(selected: number[], index: number, count: number) {
  if (selected.length === count) return [index];
  if (selected.includes(index)) return selected.length > 1 ? selected.filter((x) => x !== index) : selected;
  return [...selected, index];
}

export default function Dashboard({ lang = 'fr' }: { lang?: Lang }) {
  const d = ui[lang].dash;
  const [plateformes, setPlateformes] = useState<number[]>([0, 1, 2, 3]);
  const [types, setTypes] = useState<number[]>([0, 1]);
  const [ventilation, setVentilation] = useState<Ventilation>('device');
  const [tip, setTip] = useState<Tip | null>(null);

  const showTip = (payload: Omit<Tip, 'x' | 'y'>, e: ReactMouseEvent) => {
    setTip({ ...payload, x: e.clientX, y: e.clientY });
  };
  const moveTip = (e: ReactMouseEvent) => {
    setTip((t) => (t ? { ...t, x: e.clientX, y: e.clientY } : null));
  };

  const fmt = (n: number) => Math.round(n * 0.1).toLocaleString(lang);
  const fmtK = (n: number) => Math.round(n * 100_000).toLocaleString(lang);

  const segments = useMemo(() => {
    const rows: { key: string; label: string; cls: string; total: number; monthly: number[] }[] = [];

    if (ventilation === 'device') {
      plateformes.forEach((p) => {
        const monthly = types.reduce(
          (acc, t) => {
            donnees[p].forEach((v, m) => {
              const live = v * liveRatio(p, m);
              acc[m] += t === 0 ? live : v - live;
            });
            return acc;
          },
          Array(12).fill(0) as number[],
        );
        rows.push({ key: `d${p}`, label: d.labels[p], cls: `p${p}`, total: somme(monthly), monthly });
      });
    } else {
      types.forEach((t) => {
        const monthly = Array(12).fill(0) as number[];
        plateformes.forEach((p) => {
          donnees[p].forEach((v, m) => {
            const live = v * liveRatio(p, m);
            monthly[m] += t === 0 ? live : v - live;
          });
        });
        rows.push({ key: `t${t}`, label: d.contentLabels[t], cls: t === 0 ? 'p0' : 'p2', total: somme(monthly), monthly });
      });
    }
    return rows;
  }, [ventilation, plateformes, types, d.labels, d.contentLabels]);

  const total = somme(segments.map((s) => s.total));
  const parMois = d.months.map((_, m) => somme(segments.map((s) => s.monthly[m])));
  const haut = Math.ceil(Math.max(...parMois, 1) / 30) * 30;

  let cumul = 0;
  const arcs = segments.map((s) => {
    const len = total > 0 ? (s.total / total) * C : 0;
    const arc = { len: Math.max(len - (segments.length > 1 ? 2 : 0), 0), offset: -cumul };
    cumul += len;
    return arc;
  });

  const legend = ventilation === 'device'
    ? plateformes.map((p) => ({ key: `d${p}`, label: d.labels[p], cls: `p${p}` }))
    : types.map((t) => ({ key: `t${t}`, label: d.contentLabels[t], cls: t === 0 ? 'p0' : 'p2' }));

  return (
    <div className="dash">
      <h3 className="dash-title">{d.analysisTitle}</h3>

      <div className="dash-filters">
        <div className="dash-filter-block">
          <span className="dash-filter-label">{d.platformFilter}</span>
          <div className="chips">
            {d.labels.map((nom, i) => (
              <button
                key={nom}
                type="button"
                aria-pressed={plateformes.includes(i)}
                onClick={() => setPlateformes((sel) => toggleSelection(sel, i, d.labels.length))}
              >
                <i className={`p${i}`} />
                {nom}
              </button>
            ))}
            <button type="button" className="chip-action" onClick={() => setPlateformes([0, 1, 2, 3])}>
              {d.all}
            </button>
            <button
              type="button"
              className="chip-action"
              onClick={() =>
                setPlateformes((sel) => {
                  const inv = [0, 1, 2, 3].filter((i) => !sel.includes(i));
                  return inv.length ? inv : sel;
                })
              }
            >
              {d.invert}
            </button>
          </div>
        </div>

        <div className="dash-filter-block">
          <span className="dash-filter-label">{d.contentFilter}</span>
          <div className="chips">
            {d.contentLabels.map((nom, i) => (
              <button
                key={nom}
                type="button"
                aria-pressed={types.includes(i)}
                onClick={() => setTypes((sel) => toggleSelection(sel, i, d.contentLabels.length))}
              >
                <i className={i === 0 ? 'p0' : 'p2'} />
                {nom}
              </button>
            ))}
            <button type="button" className="chip-action" onClick={() => setTypes([0, 1])}>
              {d.all}
            </button>
          </div>
        </div>
      </div>

      <div className="dash-ventilation">
        <p className="dash-ventilation-lead">{d.ventilateBy}</p>
        <div className="chips chips-segmented" role="group" aria-label={d.ventilateBy}>
          <button type="button" aria-pressed={ventilation === 'device'} onClick={() => setVentilation('device')}>
            {d.ventilateDevice}
          </button>
          <button type="button" aria-pressed={ventilation === 'content'} onClick={() => setVentilation('content')}>
            {d.ventilateContent}
          </button>
        </div>
      </div>

      {total > 0 && (
        <>
          <div className="dash-legend" aria-hidden={false}>
            {legend.map((item) => (
              <span key={item.key}>
                <i className={item.cls} />
                {item.label}
              </span>
            ))}
          </div>

          <div className="dash-body">
            <div className="dash-pie">
              <h4>{d.share}</h4>
              <svg viewBox="0 0 160 160" role="img" aria-label={d.share}>
                <g transform="rotate(-90 80 80)">
                  {arcs.map((a, i) => (
                    <circle
                      key={segments[i].key}
                      className={`seg ${segments[i].cls}`}
                      cx="80"
                      cy="80"
                      r={R}
                      strokeDasharray={`${a.len} ${C - a.len}`}
                      strokeDashoffset={a.offset}
                      style={{ opacity: segments[i].cls === 'p3' ? 0.6 : 1 }}
                      onMouseEnter={(e) =>
                        showTip(
                          {
                            mois: d.share,
                            cat: segments[i].label,
                            val: segments[i].total,
                            totalMois: total,
                          },
                          e,
                        )
                      }
                      onMouseMove={moveTip}
                      onMouseLeave={() => setTip(null)}
                    >
                      <title>{`${segments[i].label} : ${fmt(segments[i].total)} M`}</title>
                    </circle>
                  ))}
                </g>
                <text className="total" x="80" y="82" textAnchor="middle">
                  {fmt(total)} M
                </text>
                <text x="80" y="100" textAnchor="middle">
                  {d.kpi}
                </text>
              </svg>
            </div>

            <div className="dash-bars">
              <h4>{d.trend}</h4>
              <svg viewBox="0 0 600 210" role="img" aria-label={d.aria}>
                {[0, 1 / 3, 2 / 3, 1].map((f) => (
                  <g key={f}>
                    <line className="grid" x1={X0} x2={X0 + W} y1={Y0 - f * H} y2={Y0 - f * H} />
                    <text x={X0 - 8} y={Y0 - f * H + 4} textAnchor="end">
                      {fmt(haut * f)}
                    </text>
                  </g>
                ))}
                {d.months.map((mois, m) => {
                  let base = 0;
                  const totalMois = parMois[m];
                  return (
                    <g key={mois}>
                      {segments.map((seg) => {
                        const val = seg.monthly[m];
                        const h = (val / haut) * H;
                        const y = Y0 - base - h;
                        base += h;
                        return (
                          <rect
                            key={seg.key}
                            className={seg.cls}
                            x={X0 + m * (W / 12) + 6}
                            y={y}
                            width={W / 12 - 12}
                            height={h}
                            style={{ opacity: seg.cls === 'p3' ? 0.6 : 1 }}
                            onMouseEnter={(e) => showTip({ mois, cat: seg.label, val, totalMois }, e)}
                            onMouseMove={moveTip}
                            onMouseLeave={() => setTip(null)}
                          >
                            <title>{`${mois} · ${seg.label} · ${fmtK(val)} · ${d.tooltipMonthTotal} : ${fmtK(totalMois)}`}</title>
                          </rect>
                        );
                      })}
                      <text x={X0 + m * (W / 12) + W / 24} y={Y0 + 18} textAnchor="middle">
                        {mois}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </>
      )}

      {tip && (
        <div
          className="dash-float-tip"
          role="tooltip"
          style={{ left: tip.x, top: tip.y }}
        >
          <b>
            {tip.mois} · {tip.cat}
          </b>
          <span>
            {d.tooltipPlays} : {fmtK(tip.val)}
          </span>
          <span>
            {d.tooltipMonthTotal} : {fmtK(tip.totalMois)}
          </span>
        </div>
      )}

      <p className="note">{d.note}</p>
    </div>
  );
}