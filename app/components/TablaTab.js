'use client';

import { useEffect, useState } from 'react';

export default function TablaTab({ userName }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/leaderboard')
      .then((r) => r.json())
      .then((d) => {
        if (active) {
          setData(d);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading || !data) {
    return <div className="state-msg">Cargando tabla…</div>;
  }

  const { leaderboard, totalMatches, playedCount } = data;
  const progress = totalMatches ? Math.round((playedCount / totalMatches) * 100) : 0;

  return (
    <div>
      <div className="progress-card">
        <div className="progress-top">
          <span>Avance del torneo</span>
          <strong>
            {playedCount} / {totalMatches} partidos jugados
          </strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="metric-grid">
        <div className="metric-card">
          <span>Participantes</span>
          <strong>{leaderboard.length}</strong>
        </div>
        <div className="metric-card">
          <span>Líder actual</span>
          <strong className="metric-leader">{leaderboard[0]?.userName || '—'}</strong>
        </div>
      </div>

      <div className="board-card">
        {leaderboard.length === 0 ? (
          <div className="empty">Todavía nadie ha hecho pronósticos. ¡Sé el primero!</div>
        ) : (
          leaderboard.map((row, i) => (
            <div
              key={row.userName}
              className={`board-row ${i === 0 ? 'top1' : ''} ${
                row.userName === userName ? 'is-me' : ''
              }`}
            >
              <span className="pos">{i + 1}</span>
              <span className="name">
                {row.userName}
                {row.userName === userName && <span className="me-tag">tú</span>}
              </span>
              <span className="stats">
                {row.exactos} exactos · {row.aciertos} aciertos
              </span>
              <span className="pts">{row.total} pts</span>
            </div>
          ))
        )}
      </div>

      <style jsx>{`
        .state-msg {
          text-align: center;
          color: var(--mes-text-muted);
          padding: 60px 0;
          font-size: 14px;
        }
        .progress-card {
          background: linear-gradient(135deg, var(--mes-navy), var(--mes-blue-dark));
          border-radius: var(--mes-radius);
          padding: 18px 20px;
          margin-bottom: 16px;
          color: #fff;
        }
        .progress-top {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 10px;
          font-size: 12px;
        }
        .progress-top span {
          color: #c7d6ea;
        }
        .progress-top strong {
          font-size: 14px;
        }
        .progress-track {
          height: 8px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.18);
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: var(--mes-gold-dark);
          border-radius: 999px;
          transition: width 0.4s ease;
        }
        .metric-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 16px;
        }
        .metric-card {
          background: var(--mes-card-blue);
          border-radius: var(--mes-radius-sm);
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .metric-card span {
          font-size: 12px;
          color: var(--mes-blue-dark);
        }
        .metric-card strong {
          font-size: 19px;
          color: var(--mes-navy);
        }
        .metric-leader {
          font-size: 16px !important;
        }
        .board-card {
          background: #fff;
          border: 1px solid var(--mes-border);
          border-radius: var(--mes-radius);
          padding: 6px 18px;
        }
        .empty {
          text-align: center;
          padding: 40px 0;
          color: var(--mes-text-muted);
          font-size: 13px;
        }
        .board-row {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 0;
          border-bottom: 1px solid #f1f3f6;
        }
        .board-row:last-child {
          border-bottom: none;
        }
        .pos {
          width: 22px;
          font-size: 14px;
          font-weight: 700;
          color: var(--mes-text-muted);
          text-align: center;
        }
        .top1 .pos {
          color: var(--mes-gold-dark);
        }
        .name {
          flex: 1;
          font-size: 14px;
          font-weight: 600;
          color: var(--mes-text);
        }
        .is-me {
          background: #fafdff;
        }
        .me-tag {
          margin-left: 8px;
          font-size: 10px;
          font-weight: 700;
          color: var(--mes-blue);
          background: var(--mes-card-blue);
          padding: 2px 7px;
          border-radius: 999px;
        }
        .stats {
          font-size: 11px;
          color: var(--mes-text-muted);
          display: none;
        }
        @media (min-width: 480px) {
          .stats {
            display: inline;
          }
        }
        .pts {
          font-size: 15px;
          font-weight: 700;
          color: var(--mes-blue-dark);
          min-width: 56px;
          text-align: right;
        }
      `}</style>
    </div>
  );
}
