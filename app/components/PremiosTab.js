'use client';

import { useEffect, useState } from 'react';

export default function PremiosTab() {
  const [premios, setPremios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/premios')
      .then((r) => r.json())
      .then((d) => {
        if (active) {
          setPremios(d.premios || []);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <div className="state-msg">Cargando premios…</div>;
  }

  return (
    <div>
      <div className="premios-card">
        <h3>Premios de la polla</h3>
        {premios.length === 0 ? (
          <div className="empty">
            Aún no se han definido premios. El administrador los agregará pronto.
          </div>
        ) : (
          premios.map((p, i) => (
            <div key={p.id} className="premio-row">
              <span className="premio-num">{i + 1}</span>
              <div className="premio-text">
                <strong>{p.titulo}</strong>
                {p.descripcion && <p>{p.descripcion}</p>}
              </div>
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
        .premios-card {
          background: #fff;
          border: 1px solid var(--mes-border);
          border-radius: var(--mes-radius);
          padding: 20px;
        }
        .premios-card h3 {
          font-size: 15px;
          font-weight: 700;
          color: var(--mes-navy);
          margin: 0 0 14px;
        }
        .empty {
          text-align: center;
          padding: 40px 0;
          color: var(--mes-text-muted);
          font-size: 13px;
        }
        .premio-row {
          display: flex;
          gap: 14px;
          padding: 14px 0;
          border-bottom: 1px solid #f1f3f6;
        }
        .premio-row:last-child {
          border-bottom: none;
        }
        .premio-num {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: var(--mes-card-blue);
          color: var(--mes-blue-dark);
          font-weight: 700;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .premio-text strong {
          font-size: 14px;
          color: var(--mes-text);
        }
        .premio-text p {
          font-size: 12.5px;
          color: var(--mes-text-muted);
          margin: 4px 0 0;
        }
      `}</style>
    </div>
  );
}
