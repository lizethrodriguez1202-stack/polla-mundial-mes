'use client';

import { useEffect, useMemo, useState } from 'react';

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

function fmtDate(iso) {
  const [, m, d] = iso.split('-');
  return `${d} ${MESES[parseInt(m, 10) - 1]}`;
}

function pointsFor(pred, match) {
  if (match.goles_local === null || match.goles_local === undefined) return null;
  if (!pred || pred.goles_local === null || pred.goles_local === undefined) return null;
  if (pred.goles_visita === null || pred.goles_visita === undefined) return null;

  const realGL = match.goles_local;
  const realGV = match.goles_visita;
  const predGL = pred.goles_local;
  const predGV = pred.goles_visita;

  if (predGL === realGL && predGV === realGV) return 5;

  const realRes = realGL > realGV ? 1 : realGL < realGV ? -1 : 0;
  const predRes = predGL > predGV ? 1 : predGL < predGV ? -1 : 0;

  if (realRes === predRes) return 2;
  return 0;
}

export default function PronosticosTab({ userName }) {
  const [matches, setMatches] = useState([]);
  const [predictions, setPredictions] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      const [matchesRes, predsRes] = await Promise.all([
        fetch('/api/matches').then((r) => r.json()),
        fetch(`/api/predictions?user=${encodeURIComponent(userName)}`).then((r) => r.json()),
      ]);
      if (!active) return;
      setMatches(matchesRes.matches || []);
      const predMap = {};
      (predsRes.predictions || []).forEach((p) => {
        predMap[p.match_id] = p;
      });
      setPredictions(predMap);
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, [userName]);

  const groups = useMemo(() => {
    const byGroup = {};
    matches.forEach((m) => {
      if (!byGroup[m.grupo]) byGroup[m.grupo] = [];
      byGroup[m.grupo].push(m);
    });
    return byGroup;
  }, [matches]);

  async function handleChange(matchId, side, value) {
    const current = predictions[matchId] || { goles_local: null, goles_visita: null };
    const updated = {
      ...current,
      [side]: value === '' ? null : Number(value),
    };
    setPredictions((prev) => ({ ...prev, [matchId]: updated }));
    setSavingId(matchId);

    await fetch('/api/predictions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName,
        matchId,
        golesLocal: updated.goles_local,
        golesVisita: updated.goles_visita,
      }),
    });
    setSavingId(null);
  }

  if (loading) {
    return <div className="state-msg">Cargando partidos…</div>;
  }

  const groupKeys = Object.keys(groups).sort();

  return (
    <div>
      <div className="rules-banner">
        <div>
          <strong>Resultado exacto</strong>
          <span>5 puntos</span>
        </div>
        <div className="divider" />
        <div>
          <strong>Aciertas el ganador</strong>
          <span>2 puntos</span>
        </div>
      </div>

      {groupKeys.map((g) => (
        <section key={g} className="group-card">
          <h3>Grupo {g}</h3>
          {groups[g].map((m) => {
            const pred = predictions[m.id] || {};
            const played = m.goles_local !== null && m.goles_local !== undefined;
            const pts = played ? pointsFor(pred, m) : null;
            return (
              <div key={m.id} className="match-row">
                <span className="match-date">{fmtDate(m.fecha)}</span>
                <span className="team team-left">{m.local}</span>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={pred.goles_local ?? ''}
                  onChange={(e) => handleChange(m.id, 'goles_local', e.target.value)}
                  className="score-input"
                />
                <span className="vs">–</span>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={pred.goles_visita ?? ''}
                  onChange={(e) => handleChange(m.id, 'goles_visita', e.target.value)}
                  className="score-input"
                />
                <span className="team team-right">{m.visita}</span>
                {played ? (
                  <span className={pts > 0 ? 'badge badge-won' : 'badge badge-zero'}>
                    {m.goles_local}-{m.goles_visita}
                    {pts !== null ? ` · +${pts}p` : ''}
                  </span>
                ) : (
                  <span className="badge badge-pending">por jugar</span>
                )}
                {savingId === m.id && <span className="saving-dot" />}
              </div>
            );
          })}
        </section>
      ))}

      <style jsx>{`
        .state-msg {
          text-align: center;
          color: var(--mes-text-muted);
          padding: 60px 0;
          font-size: 14px;
        }
        .rules-banner {
          display: flex;
          align-items: center;
          gap: 16px;
          background: var(--mes-card-blue);
          border-radius: var(--mes-radius-sm);
          padding: 14px 18px;
          margin-bottom: 20px;
        }
        .rules-banner > div {
          display: flex;
          flex-direction: column;
          font-size: 12px;
        }
        .rules-banner strong {
          color: var(--mes-navy);
          font-size: 13px;
        }
        .rules-banner span {
          color: var(--mes-blue);
          font-weight: 700;
        }
        .divider {
          width: 1px;
          height: 28px;
          background: #cdd9e8;
        }
        .group-card {
          background: #fff;
          border: 1px solid var(--mes-border);
          border-radius: var(--mes-radius);
          padding: 18px 18px 8px;
          margin-bottom: 16px;
        }
        .group-card h3 {
          font-size: 13px;
          font-weight: 700;
          color: var(--mes-blue-dark);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          margin: 0 0 10px;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--mes-border);
        }
        .match-row {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 0;
          border-bottom: 1px solid #f1f3f6;
          position: relative;
        }
        .match-row:last-child {
          border-bottom: none;
        }
        .match-date {
          font-size: 11px;
          color: var(--mes-text-muted);
          min-width: 48px;
          text-align: center;
        }
        .team {
          flex: 1;
          font-size: 13.5px;
          font-weight: 500;
          color: var(--mes-text);
        }
        .team-left {
          text-align: right;
        }
        .score-input {
          width: 36px;
          height: 32px;
          text-align: center;
          border: 1.5px solid var(--mes-border);
          border-radius: 6px;
          font-size: 14px;
          font-weight: 700;
          color: var(--mes-blue-dark);
        }
        .score-input:focus {
          outline: none;
          border-color: var(--mes-blue);
        }
        .vs {
          color: #b6bfca;
          font-size: 12px;
        }
        .badge {
          font-size: 11px;
          font-weight: 700;
          padding: 4px 9px;
          border-radius: 999px;
          min-width: 76px;
          text-align: center;
        }
        .badge-won {
          background: var(--mes-success-bg);
          color: var(--mes-success);
        }
        .badge-zero {
          background: #f1f3f6;
          color: var(--mes-text-muted);
        }
        .badge-pending {
          background: #fdf3e3;
          color: var(--mes-gold-dark);
        }
        .saving-dot {
          position: absolute;
          right: -4px;
          top: 4px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--mes-blue);
        }
      `}</style>
    </div>
  );
}
