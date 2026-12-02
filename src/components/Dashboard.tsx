import { useState } from 'react';
import { ui, type Lang } from '../i18n';

// Lectures mensuelles fictives (en dizaines de millions) : Web, Mobile, TV, Tablette
const donnees = [
  [42, 45, 50, 48, 55, 60, 52, 47, 58, 63, 66, 72],
  [35, 38, 36, 41, 43, 47, 45, 50, 52, 49, 55, 58],
  [22, 20, 25, 24, 27, 26, 30, 28, 31, 35, 34, 38],
  [30, 33, 31, 38, 41, 44, 49, 51, 46, 48, 53, 57],
];
const somme = (a: number[]) => a.reduce((x, y) => x + y, 0);
const totaux = donnees.map(somme);

const R = 60;
const C = 2 * Math.PI * R;
const [X0, W, Y0, H] = [40, 560, 190, 170];

export default function Dashboard({ lang = 'fr' }: { lang?: Lang }) {
  const d = ui[lang].dash;
  const [actifs, setActifs] = useState([0, 1, 2, 3]);
  const [survol, setSurvol] = useState<number | null>(null);

  const toggle = (i: number) =>
    setActifs((a) => (a.includes(i) ? (a.length > 1 ? a.filter((x) => x !== i) : a) : [...a, i]));

  const total = somme(actifs.map((i) => totaux[i]));
  const parMois = d.months.map((_, m) => somme(actifs.map((i) => donnees[i][m])));
  const haut = Math.ceil(Math.max(...parMois) / 30) * 30;
  const fmt = (n: number) => Math.round(n * 0.1).toLocaleString(lang);
  const faded = (i: number) => (survol !== null && survol !== i ? 0.25 : 1);

  let cumul = 0;
  const arcs = donnees.map((_, i) => {
    const len = actifs.includes(i) ? (totaux[i] / total) * C : 0;
    const arc = { len: Math.max(len - 2, 0), offset: -cumul };
    cumul += len;
    return arc;
  });

  return (
    <div className="dash">
      <div className="dash-head">
        <div className="chips">
          {d.labels.map((nom, i) => (
            <button
              key={nom}
              aria-pressed={actifs.includes(i)}
              onClick={() => toggle(i)}
              onMouseEnter={() => setSurvol(i)}
              onMouseLeave={() => setSurvol(null)}
            >
              <i className={`p${i}`} />
              {nom}
              <small>{actifs.includes(i) ? `${Math.round((totaux[i] / total) * 100)} %` : '–'}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="dash-body">
        <div className="dash-pie">
          <h4>{d.share}</h4>
          <svg viewBox="0 0 160 160" role="img" aria-label={d.share}>
            <g transform="rotate(-90 80 80)">
              {arcs.map((a, i) => (
                <circle key={i} className={`seg p${i}`} cx="80" cy="80" r={R} strokeDasharray={`${a.len} ${C - a.len}`} strokeDashoffset={a.offset} style={{ opacity: faded(i) * (i === 3 ? 0.6 : 1) }}>
                  <title>{`${d.labels[i]} : ${fmt(totaux[i])} M`}</title>
                </circle>
              ))}
            </g>
            <text className="total" x="80" y="82" textAnchor="middle">{fmt(total)} M</text>
            <text x="80" y="100" textAnchor="middle">{d.kpi}</text>
          </svg>
        </div>

        <div className="dash-bars">
          <h4>{d.trend}</h4>
          <svg viewBox="0 0 600 210" role="img" aria-label={d.aria}>
            {[0, 1 / 3, 2 / 3, 1].map((f) => (
              <g key={f}>
                <line className="grid" x1={X0} x2={X0 + W} y1={Y0 - f * H} y2={Y0 - f * H} />
                <text x={X0 - 8} y={Y0 - f * H + 4} textAnchor="end">{fmt(haut * f)}</text>
              </g>
            ))}
            {d.months.map((mois, m) => {
              let base = 0;
              return (
                <g key={mois}>
                  {donnees.map((serie, i) => {
                    const h = actifs.includes(i) ? (serie[m] / haut) * H : 0;
                    const y = Y0 - base - h;
                    base += h;
                    return (
                      <rect key={i} className={`p${i}`} x={X0 + m * (W / 12) + 6} y={y} width={W / 12 - 12} height={h} style={{ opacity: faded(i) * (i === 3 ? 0.6 : 1) }}>
                        <title>{`${mois} · ${d.labels[i]} : ${(serie[m] * 0.1).toLocaleString(lang, { maximumFractionDigits: 1 })} M`}</title>
                      </rect>
                    );
                  })}
                  <text x={X0 + m * (W / 12) + W / 24} y={Y0 + 18} textAnchor="middle">{mois}</text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
      <p className="note">{d.note}</p>
    </div>
  );
}
