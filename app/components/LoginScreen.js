'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function LoginScreen({ onLogin }) {
  const [name, setName] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onLogin(trimmed);
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-logo">
          <Image src="/logo-mes.jpg" alt="MES de Occidente" width={180} height={77} priority />
        </div>

        <div className="login-hero">
          <span className="login-eyebrow">Mundial 2026 · MES de Occidente</span>
          <h1>La polla del equipo</h1>
          <p>
            Pronostica los marcadores, sube en la tabla y compite por los premios.
            Tus datos quedan guardados — entra cuando quieras y sigue donde lo dejaste.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="name-input">Tu nombre</label>
          <input
            id="name-input"
            type="text"
            placeholder="Ej: Manuel Restrepo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
          <button type="submit" disabled={!name.trim()}>
            Entrar a la polla
          </button>
        </form>

        <p className="login-footnote">
          ¿Eres administrador? <a href="/admin">Entra al panel de admin →</a>
        </p>
      </div>

      <style jsx>{`
        .login-wrap {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: linear-gradient(160deg, #0d4e8a 0%, #1a3a6b 55%, #0a2a4d 100%);
        }
        .login-card {
          width: 100%;
          max-width: 420px;
          background: #ffffff;
          border-radius: 20px;
          padding: 40px 32px 32px;
          box-shadow: 0 24px 60px rgba(13, 78, 138, 0.35);
        }
        .login-logo {
          display: flex;
          justify-content: center;
          margin-bottom: 28px;
        }
        .login-logo :global(img) {
          height: auto;
          width: 150px;
        }
        .login-hero {
          text-align: center;
          margin-bottom: 28px;
        }
        .login-eyebrow {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--mes-gold-dark);
          background: #fdf3e3;
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 14px;
        }
        .login-hero h1 {
          font-size: 26px;
          font-weight: 700;
          color: var(--mes-navy);
          margin: 0 0 10px;
        }
        .login-hero p {
          font-size: 14px;
          line-height: 1.55;
          color: var(--mes-text-muted);
          margin: 0;
        }
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .login-form label {
          font-size: 13px;
          font-weight: 600;
          color: var(--mes-navy);
        }
        .login-form input {
          height: 48px;
          border-radius: 10px;
          border: 1.5px solid var(--mes-border);
          padding: 0 16px;
          font-size: 15px;
          outline: none;
          transition: border-color 0.15s ease;
        }
        .login-form input:focus {
          border-color: var(--mes-blue);
        }
        .login-form button {
          margin-top: 8px;
          height: 50px;
          border-radius: 10px;
          border: none;
          background: var(--mes-blue);
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          transition: background 0.15s ease, transform 0.1s ease;
        }
        .login-form button:hover:not(:disabled) {
          background: var(--mes-blue-dark);
        }
        .login-form button:active:not(:disabled) {
          transform: scale(0.98);
        }
        .login-form button:disabled {
          background: #c9d4e0;
          cursor: not-allowed;
        }
        .login-footnote {
          text-align: center;
          font-size: 12px;
          color: var(--mes-text-muted);
          margin: 22px 0 0;
        }
        .login-footnote a {
          color: var(--mes-blue);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
