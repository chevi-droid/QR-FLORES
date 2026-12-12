import { useState } from 'react';

async function copyString(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export default function CopyCardView({ title, text }) {
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(-1);

  const lines = (text || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const handleCopyAll = async () => {
    const ok = await copyString(text);
    if (ok) {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2400);
    }
  };

  const handleCopyLine = async (line, idx) => {
    const ok = await copyString(line);
    if (ok) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(-1), 1800);
    }
  };

  return (
    <div className="copy-card-page">
      <main className="copy-card-panel">
        <div className="copy-card-emblem" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="34" height="34" fill="none">
            <path d="M32 30 C27 21, 26 11, 32 7 C38 11, 37 21, 32 30 Z" fill="#EBD3DA" stroke="#995367" strokeWidth="1.8" />
            <path d="M32 34 C27 43, 26 53, 32 57 C38 53, 37 43, 32 34 Z" fill="#EBD3DA" stroke="#995367" strokeWidth="1.8" />
            <path d="M30 32 C21 27, 11 26, 7 32 C11 38, 21 37, 30 32 Z" fill="#E4DDF1" stroke="#8474A1" strokeWidth="1.8" />
            <path d="M34 32 C43 27, 53 26, 57 32 C53 38, 43 37, 34 32 Z" fill="#E4DDF1" stroke="#8474A1" strokeWidth="1.8" />
            <circle cx="32" cy="32" r="5" fill="#995367" />
            <circle cx="32" cy="32" r="1.8" fill="#FFFDFB" />
          </svg>
        </div>

        <h1 className="copy-card-title">{title || 'Información para copiar'}</h1>
        <p className="copy-card-sub">Toca el botón para copiar todo o selecciona una línea puntual.</p>

        <button
          id="btn-copy-all-card"
          type="button"
          className="btn btn-primary copy-card-cta"
          onClick={handleCopyAll}
        >
          {copiedAll ? '✓ ¡Texto copiado!' : 'Copiar todo el texto'}
        </button>

        <div className="copy-lines-list" aria-label="Líneas del texto">
          {lines.map((line, idx) => (
            <div key={idx} className="copy-line-row">
              <span className="copy-line-text">{line}</span>
              <button
                type="button"
                className={`btn btn-sm ${copiedIdx === idx ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleCopyLine(line, idx)}
                style={{ flexShrink: 0 }}
              >
                {copiedIdx === idx ? '✓ Copiado' : 'Copiar'}
              </button>
            </div>
          ))}
        </div>

        <p className="copy-card-footer">
          Listo para pegar en tu banco, notas o mensaje.
        </p>
      </main>
    </div>
  );
}
