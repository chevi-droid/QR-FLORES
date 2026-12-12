import { useState } from 'react';
import { buildPrintSheetHtml } from '../lib/qrRenderer';

const PRESETS = [
  { id: 'mini', label: 'Mini stickers', cols: 4, rows: 6, hint: '24 por hoja (~4 cm)' },
  { id: 'med', label: 'Etiquetas medianas', cols: 3, rows: 4, hint: '12 por hoja (~5.5 cm)' },
  { id: 'card', label: 'Tarjetitas de cuadro', cols: 2, rows: 3, hint: '6 por hoja (~8.5 cm)' },
];

export default function PrintSheetModal({ svgString, title, onClose, onNotify }) {
  const [paper, setPaper] = useState('letter');
  const [cols, setCols] = useState(3);
  const [rows, setRows] = useState(4);
  const [gapMm, setGapMm] = useState(5);
  const [showCutLines, setShowCutLines] = useState(true);

  const total = cols * rows;
  const aspect = paper === 'a4' ? '210 / 297' : '215.9 / 279.4';

  const handlePrintWindow = () => {
    const html = buildPrintSheetHtml({ svgString, title, paper, cols, rows, showCutLines, gapMm });
    const win = window.open('', '_blank', 'width=900,height=780');
    if (!win) {
      handleDownloadSheet();
      onNotify?.('Tu navegador bloqueó la ventana emergente; descargamos la hoja lista para imprimir.');
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
    setTimeout(() => {
      try {
        win.focus();
        win.print();
      } catch {
        // User can use the button inside the opened print view
      }
    }, 250);
  };

  const handleDownloadSheet = () => {
    const html = buildPrintSheetHtml({ svgString, title, paper, cols, rows, showCutLines, gapMm });
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = (title || 'etiquetas-qr-floral').toLowerCase().replace(/[^a-z0-9-_]+/gi, '-');
    a.href = url;
    a.download = `hoja-impresion-${safeName}.html`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify?.('Hoja imprimible descargada. Ábrela y presiona Imprimir o Guardar como PDF.');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="card-head" style={{ marginBottom: 0 }}>
          <div>
            <h2 id="print-modal-title" className="card-title">
              Hoja lista para imprimir etiquetas
            </h2>
            <p className="brand-subtitle" style={{ marginTop: '2px' }}>
              Prepara una planilla con múltiples copias de tu QR para imprimir en casa o enviar a PDF.
            </p>
          </div>
          <button type="button" className="btn btn-ghost" onClick={onClose} aria-label="Cerrar">
            ✕
          </button>
        </div>

        <div className="modal-grid">
          <div className="field-grid" style={{ alignContent: 'start' }}>
            <div>
              <span className="field-label">Tamaño de papel</span>
              <div className="field-row-equal">
                <button
                  type="button"
                  className={`pill-option ${paper === 'letter' ? 'active' : ''}`}
                  onClick={() => setPaper('letter')}
                >
                  <span>Carta</span>
                  <small>21.6 × 27.9 cm</small>
                </button>
                <button
                  type="button"
                  className={`pill-option ${paper === 'a4' ? 'active' : ''}`}
                  onClick={() => setPaper('a4')}
                >
                  <span>A4</span>
                  <small>21.0 × 29.7 cm</small>
                </button>
              </div>
            </div>

            <div>
              <span className="field-label">Formato rápido</span>
              <div className="field-grid" style={{ gap: '8px' }}>
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`pill-option ${cols === p.cols && rows === p.rows ? 'active' : ''}`}
                    style={{ alignItems: 'flex-start', textAlign: 'left', padding: '10px 12px' }}
                    onClick={() => {
                      setCols(p.cols);
                      setRows(p.rows);
                    }}
                  >
                    <span>
                      {p.label} ({p.cols}×{p.rows})
                    </span>
                    <small>{p.hint}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="field-row-equal">
              <div className="slider-field">
                <label htmlFor="print-cols" className="field-label">
                  Columnas <span className="field-hint">{cols}</span>
                </label>
                <input
                  id="print-cols"
                  type="range"
                  min="1"
                  max="5"
                  value={cols}
                  onChange={(e) => setCols(Number(e.target.value))}
                />
              </div>
              <div className="slider-field">
                <label htmlFor="print-rows" className="field-label">
                  Filas <span className="field-hint">{rows}</span>
                </label>
                <input
                  id="print-rows"
                  type="range"
                  min="1"
                  max="7"
                  value={rows}
                  onChange={(e) => setRows(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="slider-field">
              <label htmlFor="print-gap" className="field-label">
                Separación entre etiquetas <span className="field-hint">{gapMm} mm</span>
              </label>
              <input
                id="print-gap"
                type="range"
                min="2"
                max="12"
                value={gapMm}
                onChange={(e) => setGapMm(Number(e.target.value))}
              />
            </div>

            <label className="toggle-row" style={{ marginTop: 0 }}>
              <span>Mostrar líneas punteadas de corte</span>
              <input
                type="checkbox"
                checked={showCutLines}
                onChange={(e) => setShowCutLines(e.target.checked)}
              />
            </label>

            <div className="field-grid" style={{ gap: '8px', marginTop: '6px' }}>
              <button id="btn-print-now" type="button" className="btn btn-primary" onClick={handlePrintWindow}>
                Imprimir / Guardar PDF ({total} etiquetas)
              </button>
              <button id="btn-download-sheet" type="button" className="btn btn-secondary" onClick={handleDownloadSheet}>
                Descargar hoja imprimible (.html)
              </button>
            </div>
          </div>

          <div className="sheet-preview-stage">
            <div
              className="sheet-paper-mock"
              style={{
                aspectRatio: aspect,
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
                gap: `${Math.max(3, gapMm)}px`,
              }}
              aria-label={`Vista previa de hoja con ${total} etiquetas`}
            >
              {Array.from({ length: total }).map((_, idx) => (
                <div
                  key={idx}
                  className={`sheet-cell-mock ${showCutLines ? 'cut' : ''}`}
                  dangerouslySetInnerHTML={{ __html: svgString }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
