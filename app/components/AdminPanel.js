'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

function fmtDate(iso) {
  const [, m, d] = iso.split('-');
  return `${d} ${MESES[parseInt(m, 10) - 1]}`;
}

export default function AdminPanel({ adminPassword }) {
  const [matches, setMatches] = useState([]);
  const [premios, setPremios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [section, setSection] = useState('resultados');
  const [newTitulo, setNewTitulo] = useState('');
  const [newDescripcion, setNewDescripcion] = useState('');
  const [savingId, setSavingId] = useState(null);

  async function loadAll() {
    const [matchesRes, premiosRes] = await Promise.all([
      fetch('/api/matches').then((r) => r.json()),
      fetch('/api/premios').then((r) => r.json()),
    ]);
    setMatches(matchesRes.matches || []);
    setPremios(premiosRes.premios || []);
    setLoading(false);
  }

  useEffect(() => {
    loadAll();
  }, []);

  const groups = useMemo(() => {
    const byGroup = {};
    matches.forEach((m) => {
      if (!byGroup[m.grupo]) byGroup[m.grupo] = [];
      byGroup[m.grupo].push(m);
    });
    return byGroup;
  }, [matches]);

  async function handleResultChange(matchId, side, value) {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, [side]: value === '' ? null : Number(value) } : m))
    );
  }

  async function handleResultBlur(match) {
    setSavingId(match.id);
    await fetch('/api/matches/update', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: match.id,
        golesLocal: match.goles_local,
        golesVisita: match.goles_visita,
        adminPassword,
      }),
    });
    setSavingId(null);
  }

  async function handleAddPremio(e) {
    e.preventDefault();
    if (!newTitulo.trim()) return;
    await fetch('/api/premios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo: newTitulo, descripcion: newDescripcion, adminPassword }),
    });
    setNewTitulo('');
    setNewDescripcion('');
    loadAll();
  }

  async function handleDeletePremio(id) {
    await fetch(`/api/premios?id=${id}&adminPassword=${encodeURIComponent(adminPassword)}`, {
      method: 'DELETE',
    });
    loadAll();
  }

  if (loading) {
    return <div className="state-msg">Cargando panel…</div>;
  }

  const groupKeys = Object.keys(groups).sort();

  return (
    <div className="admin-wrap">
      <header className="admin-header">
        <div className="admin-header-inner">
          <div className="brand">
            <Image src="/logo-mes.jpg" alt="MES de Occidente" width={90} height={38} />
            <strong>Panel de administrador</strong>
          </div>
          <a href="/">← Ver la polla</a>
        </div>
      </header>

      <nav className="admin-tabs">
        <button
          className={section === 'resultados' ? 'active' : ''}
          onClick={() => setSection('resultados')}
        >
          Resultados
        </button>
        <button
          className={section === 'premios' ? 'active' : ''}
          onClick={() => setSection('premios')}
        >
          Premios
        </button>
      </nav>

      <main className="admin-main">
        {section === 'resultados' && (
          <>
            <p className="hint">
              Al guardar un resultado, los puntos de todos los participantes se recalculan
              automáticamente en la tabla de posiciones.
            </p>
            {groupKeys.map((g) => (
              <section key={g} className="group-card">
                <h3>Grupo {g}</h3>
                {groups[g].map((m) => (
                  <div key={m.id} className="match-row">
                    <span className="match-date">{fmtDate(m.fecha)}</span>
                    <span className="team team-left">{m.local}</span>
                    <input
                      type="number"
                      min="0"
                      max="20"
                      value={m.goles_local ?? ''}
                      onChange={(e) => handleResultChange(m.id, 'goles_local', e.target.value)}
                      onBlur={() => handleResultBlur(matches.find((x) => x.id === m.id))}
                      className="score-input"
                    />
                    <span className="vs">–</span>
                    <input
                      type="number"
                      min="0"
                      max="20"
                      value={m.goles_visita ?? ''}
                      onChange={(e) => handleResultChange(m.id, 'goles_visita', e.target.value)}
                      onBlur={() => handleResultBlur(matches.find((x) => x.id === m.id))}
                      className="score-input"
                    />
                    <span className="team team-right">{m.visita}</span>
                    {savingId === m.id && <span className="saving-tag">guardando…</span>}
                  </div>
                ))}
              </section>
            ))}
          </>
        )}

        {section === 'premios' && (
          <div className="premios-section">
            <div className="group-card">
              {premios.length === 0 && <p className="empty">Todavía no hay premios.</p>}
              {premios.map((p) => (
                <div key={p.id} className="premio-row">
                  <div>
                    <strong>{p.titulo}</strong>
                    {p.descripcion && <p>{p.descripcion}</p>}
                  </div>
                  <button onClick={() => handleDeletePremio(p.id)} className="delete-btn">
                    eliminar
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddPremio} className="group-card add-form">
              <h3>Agregar premio</h3>
              <input
                type="text"
                placeholder="Título del premio"
                value={newTitulo}
                onChange={(e) => setNewTitulo(e.target.value)}
              />
              <input
                type="text"
                placeholder="Descripción (opcional)"
                value={newDescripcion}
                onChange={(e) => setNewDescripcion(e.target.value)}
              />
              <button type="submit">Agregar premio</button>
            </form>
          </div>
        )}
      </main>

      <style jsx>{`
        .state-msg {
          text-align: center;
          color: var(--mes-text-muted);
          padding: 60px 0;
          font-size: 14px;
        }
        .admin-wrap {
          min-height: 100vh;
          background: var(--mes-bg);
        }
        .admin-header {
          background: var(--mes-navy);
          color: #fff;
        }
        .admin-header-inner {
          max-width: 880px;
          margin: 0 auto;
          padding: 14px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .brand :global(img) {
          width: 70px;
          height: auto;
          border-radius: 4px;
        }
        .brand strong {
          font-size: 14px;
        }
        .admin-header-inner a {
          font-size: 12px;
          color: #c7d6ea;
        }
        .admin-tabs {
          max-width: 880px;
          margin: 0 auto;
          display: flex;
          gap: 8px;
          padding: 16px 20px 0;
        }
        .admin-tabs button {
          background: #fff;
          border: 1px solid var(--mes-border);
          border-radius: 999px;
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 600;
          color: var(--mes-text-muted);
        }
        .admin-tabs button.active {
          background: var(--mes-blue);
          color: #fff;
          border-color: var(--mes-blue);
        }
        .admin-main {
          max-width: 880px;
          margin: 0 auto;
          padding: 18px 20px 60px;
        }
        .hint {
          font-size: 13px;
          color: var(--mes-text-muted);
          margin: 0 0 16px;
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
        .vs {
          color: #b6bfca;
          font-size: 12px;
        }
        .saving-tag {
          position: absolute;
          right: 0;
          top: -10px;
          font-size: 10px;
          color: var(--mes-blue);
        }
        .premios-section {
          display: flex;
          flex-direction: column;
        }
        .empty {
          font-size: 13px;
          color: var(--mes-text-muted);
          padding: 10px 0;
        }
        .premio-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 0;
          border-bottom: 1px solid #f1f3f6;
        }
        .premio-row:last-child {
          border-bottom: none;
        }
        .premio-row strong {
          font-size: 14px;
        }
        .premio-row p {
          font-size: 12px;
          color: var(--mes-text-muted);
          margin: 4px 0 0;
        }
        .delete-btn {
          background: transparent;
          border: none;
          color: #dc2626;
          font-size: 12px;
          font-weight: 600;
          flex-shrink: 0;
        }
        .add-form {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .add-form input {
          height: 42px;
          border-radius: 8px;
          border: 1.5px solid var(--mes-border);
          padding: 0 14px;
          font-size: 13px;
        }
        .add-form button {
          height: 42px;
          border-radius: 8px;
          border: none;
          background: var(--mes-gold-dark);
          color: #fff;
          font-weight: 700;
          font-size: 13px;
        }
      `}</style>
    </div>
  );
}
