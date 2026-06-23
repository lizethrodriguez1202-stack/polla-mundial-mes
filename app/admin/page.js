'use client';

import { useEffect, useState } from 'react';
import AdminPanel from '../components/AdminPanel';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem('polla_mes_admin_pass');
    if (saved) {
      setPassword(saved);
      setAuthed(true);
    }
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    // Verificamos contra el endpoint de premios con un POST inocuo de prueba
    const res = await fetch('/api/admin/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ adminPassword: password }),
    });
    if (res.ok) {
      sessionStorage.setItem('polla_mes_admin_pass', password);
      setAuthed(true);
      setError(false);
    } else {
      setError(true);
    }
  }

  if (authed) {
    return <AdminPanel adminPassword={password} />;
  }

  return (
    <div className="admin-login-wrap">
      <form onSubmit={handleSubmit} className="admin-login-card">
        <h1>Panel de administrador</h1>
        <p>Ingresa la clave para registrar resultados y gestionar premios.</p>
        <input
          type="password"
          placeholder="Clave de administrador"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={error ? 'error' : ''}
          autoFocus
        />
        {error && <span className="error-msg">Clave incorrecta</span>}
        <button type="submit">Entrar</button>
        <a href="/" className="back-link">
          ← Volver a la polla
        </a>
      </form>

      <style jsx>{`
        .admin-login-wrap {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--mes-bg);
          padding: 24px;
        }
        .admin-login-card {
          width: 100%;
          max-width: 360px;
          background: #fff;
          border-radius: var(--mes-radius);
          border: 1px solid var(--mes-border);
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        h1 {
          font-size: 18px;
          color: var(--mes-navy);
          margin: 0;
        }
        p {
          font-size: 13px;
          color: var(--mes-text-muted);
          margin: 0 0 6px;
        }
        input {
          height: 44px;
          border-radius: 8px;
          border: 1.5px solid var(--mes-border);
          padding: 0 14px;
          font-size: 14px;
        }
        input.error {
          border-color: #dc2626;
        }
        .error-msg {
          font-size: 12px;
          color: #dc2626;
        }
        button {
          height: 46px;
          border-radius: 8px;
          border: none;
          background: var(--mes-blue);
          color: #fff;
          font-weight: 700;
          font-size: 14px;
          margin-top: 6px;
        }
        button:hover {
          background: var(--mes-blue-dark);
        }
        .back-link {
          text-align: center;
          font-size: 12px;
          color: var(--mes-text-muted);
          margin-top: 8px;
        }
      `}</style>
    </div>
  );
}
