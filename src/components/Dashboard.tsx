import { useState } from 'react';

const mois = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
const donnees: Record<string, number[]> = {
  Web: [42, 45, 50, 48, 55, 60, 52, 47, 58, 63, 66, 72],
  Mobile: [30, 33, 31, 38, 41, 44, 49, 51, 46, 48, 53, 57],
  TV: [22, 20, 25, 24, 27, 26, 30, 28, 31, 35, 34, 38],
  Tablette: [35, 38, 36, 41, 43, 47, 45, 50, 52, 49, 55, 58],
};
const regions = Object.keys(donnees);

export default function Dashboard() {
  const [actives, setActives] = useState<string[]>(regions);
  const serie = mois.map((_, i) => actives.reduce((s, r) => s + donnees[r][i], 0));
  const total = serie.reduce((a, b) => a + b, 0);
  const max = 260;

  const toggle = (r: string) =>
    setActives((a) => (a.includes(r) ? (a.length > 1 ? a.filter((x) => x !== r) : a) : [...a, r]));

  return (
    <div className="dash">
      <div className="dash-head">
        <div className="kpi">
          <b>{total.toLocaleString('fr-FR')} M</b>
          <span>Lectures vidéo sur l'année</span>
        </div>
        <div className="chips">
          {regions.map((r) => (
            <button key={r} aria-pressed={actives.includes(r)} onClick={() => toggle(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 600 200" role="img" aria-label="Lectures vidéo mensuelles">
        {serie.map((v, i) => {
          const h = (v / max) * 170;
          return (
            <g key={mois[i]}>
              <rect x={i * 50 + 10} y={175 - h} width={30} height={h}>
                <title>{`${mois[i]} : ${v} M`}</title>
              </rect>
              <text x={i * 50 + 25} y={193} textAnchor="middle">{mois[i]}</text>
            </g>
          );
        })}
      </svg>
      <p className="note">Données fictives, à titre de démonstration. Cliquez sur les supports pour filtrer.</p>
    </div>
  );
}
