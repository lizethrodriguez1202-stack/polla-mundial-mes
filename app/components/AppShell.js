'use client';

import { useState } from 'react';
import Image from 'next/image';
import PronosticosTab from './PronosticosTab';
import TablaTab from './TablaTab';
import PremiosTab from './PremiosTab';

const TABS = [
  { id: 'pronosticos', label: 'Mis pronósticos' },
  { id: 'tabla', label: 'Tabla de posiciones' },
  { id: 'premios', label: 'Premios' },
];

export default function AppShell({ userName, onLogout }) {
  const [tab, setTab] = useState('pronosticos');

  return (
    <div className="shell">
      <header className="shell-header">
        <div className="shell-header-inner">
          <div className="brand">
            <Image src="/logo-mes.jpg" alt="MES de Occidente" width={110} height={47} priority />
            <div className="brand-text">
              <strong>Polla Mundial 2026</strong>
              <span>MES de Occidente</span>
            </div>
          </div>
          <div className="user-pill">
            <span className="user-avatar">{userName.charAt(0).toUpperCase()}</span>
            <span className="user-name">{userName}</span>
            <button onClick={onLogout} title="Cambiar de usuario">
              salir
            </button>
          </div>
        </div>
      </header>

      <nav className="shell-tabs">
        <div className="shell-tabs-inner">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={tab === t.id ? 'tab active' : 'tab'}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="shell-main">
        {tab === 'pronosticos' && <PronosticosTab userName={userName} />}
        {tab === 'tabla' && <TablaTab userName={userName} />}
        {tab === 'premios' && <PremiosTab />}
      </main>

      <style jsx>{`
        .shell {
          min-height: 100vh;
          background: var(--mes-bg);
        }
        .shell-header {
          background: #fff;
          border-bottom: 1px solid var(--mes-border);
          position: sticky;
          top: 0;
          z-index: 20;
        }
        .shell-header-inner {
          max-width: 880px;
          margin: 0 auto;
          padding: 14px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .brand :global(img) {
          height: auto;
          width: 84px;
        }
        .brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }
        .brand-text strong {
          font-size: 15px;
          color: var(--mes-navy);
        }
        .brand-text span {
          font-size: 12px;
          color: var(--mes-text-muted);
        }
        .user-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--mes-card-blue);
          border-radius: 999px;
          padding: 4px 6px 4px 4px;
        }
        .user-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--mes-blue);
          color: #fff;
          font-size: 13px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .user-name {
          font-size: 13px;
          font-weight: 600;
          color: var(--mes-navy);
          max-width: 120px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .user-pill button {
          font-size: 11px;
          color: var(--mes-text-muted);
          background: transparent;
          border: none;
          padding: 4px 8px;
          border-radius: 999px;
        }
        .user-pill button:hover {
          background: #fff;
          color: var(--mes-blue);
        }
        .shell-tabs {
          background: #fff;
          border-bottom: 1px solid var(--mes-border);
        }
        .shell-tabs-inner {
          max-width: 880px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          gap: 4px;
          overflow-x: auto;
        }
        .tab {
          background: transparent;
          border: none;
          padding: 14px 6px;
          margin-right: 22px;
          font-size: 14px;
          font-weight: 600;
          color: var(--mes-text-muted);
          border-bottom: 3px solid transparent;
          white-space: nowrap;
        }
        .tab.active {
          color: var(--mes-blue-dark);
          border-bottom-color: var(--mes-gold-dark);
        }
        .shell-main {
          max-width: 880px;
          margin: 0 auto;
          padding: 24px 20px 60px;
        }
      `}</style>
    </div>
  );
}
