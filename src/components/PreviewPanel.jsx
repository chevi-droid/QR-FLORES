import { evaluateQrContrast, darkenHex } from '../lib/botanicalPresets';

export default function PreviewPanel({
  rendered,
  error,
  style,
  qrName,
  onNameChange,
  onFixContrast,
  onDownloadPng,
  onDownloadSvg,
  onCopyPng,
  onOpenPrint,
  onSaveFavorite,
}) {
  const contrast = evaluateQrContrast(style.fg, style.eye, style.bg, style.transparentBg);

  const handleAutoFix = () => {
    onFixContrast({
      fg: darkenHex(style.fg, 0.5),
      eye: darkenHex(style.eye, 0.55),
      bg: style.transparentBg ? style.bg : '#FCF8F4',
      paletteId: 'custom',
    });
  };

  return (
    <aside className="paper-card" aria-labelledby="preview-heading">
      <div className="card-head">
        <h2 id="preview-heading" className="card-title">
          Vista previa en vivo
        </h2>
        {rendered && (
          <span className="card-meta">
            v{rendered.version} · EC {rendered.ecLevel}
          </span>
        )}
      </div>

      <div className={`preview-stage ${style.transparentBg ? 'checkerboard' : ''}`}>
        {error ? (
          <div style={{ textAlign: 'center', color: '#7a2621', padding: '16px' }}>
            <strong>No se pudo generar el QR</strong>
            <p style={{ margin: '6px 0 0', fontSize: '12.5px' }}>{error}</p>
          </div>
        ) : (
          <div
            className="qr-preview-frame"
            dangerouslySetInnerHTML={{ __html: rendered?.svg || '' }}
          />
        )}
      </div>

      {/* Alerta automática de contraste */}
      <div className={`contrast-banner ${contrast.status}`} role="status">
        <div>
          <strong>{contrast.title}</strong>
          <p>{contrast.message}</p>
        </div>
        {contrast.status !== 'good' && (
          <button
            id="btn-fix-contrast"
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleAutoFix}
            style={{ flexShrink: 0 }}
          >
            Mejorar contraste
          </button>
        )}
      </div>

      {/* Botones de exportación */}
      <div className="export-actions">
        <button
          id="btn-download-png"
          type="button"
          className="btn btn-primary"
          disabled={Boolean(error)}
          onClick={onDownloadPng}
        >
          Descargar PNG ({style.exportSize}px)
        </button>

        <button
          id="btn-download-svg"
          type="button"
          className="btn btn-secondary"
          disabled={Boolean(error)}
          onClick={onDownloadSvg}
        >
          Descargar SVG vectorial
        </button>

        <button
          id="btn-copy-png"
          type="button"
          className="btn btn-secondary"
          disabled={Boolean(error)}
          onClick={onCopyPng}
        >
          Copiar al portapapeles
        </button>

        <button
          id="btn-open-print"
          type="button"
          className="btn btn-lavender"
          disabled={Boolean(error)}
          onClick={onOpenPrint}
        >
          Hoja para imprimir
        </button>
      </div>

      {/* Guardar en biblioteca local */}
      <div className="save-bar">
        <input
          id="input-fav-name"
          type="text"
          className="text-input"
          placeholder="Nombre para guardar (ej: Etiqueta WhatsApp)"
          value={qrName}
          onChange={(e) => onNameChange(e.target.value)}
        />
        <button
          id="btn-save-fav"
          type="button"
          className="btn btn-secondary"
          onClick={onSaveFavorite}
          style={{ whiteSpace: 'nowrap' }}
        >
          Guardar favorito
        </button>
      </div>
    </aside>
  );
}
