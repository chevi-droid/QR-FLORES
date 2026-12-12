import {
  BOTANICAL_ICONS,
  BOTANICAL_PALETTES,
  DOT_STYLES,
  EYE_STYLES,
  FRAME_STYLES,
} from '../lib/botanicalPresets';

export default function StyleCustomizer({ style, onChange }) {
  const update = (patch) => onChange({ ...style, ...patch });

  const hasCenterGraphic =
    (style.centerMode === 'icon' && style.iconId !== 'none') ||
    (style.centerMode === 'logo' && Boolean(style.logoDataUrl));

  const handlePaletteSelect = (p) => {
    update({
      paletteId: p.id,
      fg: p.fg,
      eye: p.eye,
      bg: p.bg,
      accent: p.accent,
    });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      update({
        centerMode: 'logo',
        logoDataUrl: String(reader.result || ''),
        ecLevel: 'H',
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="paper-card" aria-labelledby="design-heading">
      <div className="card-head">
        <h2 id="design-heading" className="card-title">
          2. Diseño botánico
        </h2>
        <span className="card-meta">Personaliza colores, trazo, centro y marco</span>
      </div>

      {/* Paletas botánicas */}
      <div className="section-block">
        <h3 className="section-label">Paletas botánicas</h3>
        <div className="palette-grid">
          {BOTANICAL_PALETTES.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`palette-btn ${style.paletteId === p.id ? 'active' : ''}`}
              onClick={() => handlePaletteSelect(p)}
            >
              <span className="swatch-dots" aria-hidden="true">
                <span className="swatch-dot" style={{ background: p.fg }} />
                <span className="swatch-dot" style={{ background: p.eye }} />
                <span className="swatch-dot" style={{ background: p.bg }} />
              </span>
              <span>
                <span className="palette-name">{p.name}</span>
                <span className="palette-sub">{p.subtitle}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="color-controls">
          <label className="color-chip">
            <input
              id="color-fg"
              type="color"
              value={style.fg}
              onChange={(e) => update({ fg: e.target.value, paletteId: 'custom' })}
            />
            <span className="color-chip-meta">
              <strong>Puntos QR</strong>
              <span>{style.fg.toUpperCase()}</span>
            </span>
          </label>

          <label className="color-chip">
            <input
              id="color-eye"
              type="color"
              value={style.eye}
              onChange={(e) => update({ eye: e.target.value, paletteId: 'custom' })}
            />
            <span className="color-chip-meta">
              <strong>Esquinas / Detalle</strong>
              <span>{style.eye.toUpperCase()}</span>
            </span>
          </label>

          <label className="color-chip" style={{ opacity: style.transparentBg ? 0.5 : 1 }}>
            <input
              id="color-bg"
              type="color"
              disabled={style.transparentBg}
              value={style.bg}
              onChange={(e) => update({ bg: e.target.value, paletteId: 'custom' })}
            />
            <span className="color-chip-meta">
              <strong>Fondo papel</strong>
              <span>{style.transparentBg ? 'Transparente' : style.bg.toUpperCase()}</span>
            </span>
          </label>
        </div>

        <label className="toggle-row">
          <span>Fondo transparente (ideal para superponer en Canva o papel kraft claro)</span>
          <input
            id="toggle-transparent"
            type="checkbox"
            checked={style.transparentBg}
            onChange={(e) => update({ transparentBg: e.target.checked })}
          />
        </label>
      </div>

      {/* Puntos y esquinas */}
      <div className="section-block">
        <h3 className="section-label">Trazo orgánico de puntos y esquinas</h3>
        <div className="field-grid">
          <div>
            <span className="field-label">Forma de los módulos</span>
            <div className="option-grid-4">
              {DOT_STYLES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`pill-option ${style.dotStyle === d.id ? 'active' : ''}`}
                  onClick={() => update({ dotStyle: d.id })}
                >
                  <span>{d.label}</span>
                  <small>{d.desc}</small>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="field-label">Estilo de las esquinas (ojos)</span>
            <div className="option-grid-4">
              {EYE_STYLES.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  className={`pill-option ${style.eyeStyle === e.id ? 'active' : ''}`}
                  onClick={() => update({ eyeStyle: e.id })}
                >
                  <span>{e.label}</span>
                  <small>{e.desc}</small>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Centro: ícono botánico o logo propio */}
      <div className="section-block">
        <h3 className="section-label">
          <span>Centro del QR (Ícono o logo propio)</span>
          {hasCenterGraphic && <span>Corrección H automática</span>}
        </h3>

        <div className="option-grid-4" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          <button
            type="button"
            className={`pill-option ${style.centerMode === 'icon' ? 'active' : ''}`}
            onClick={() =>
              update({
                centerMode: 'icon',
                iconId: style.iconId === 'none' ? 'pressed-flower' : style.iconId,
              })
            }
          >
            <span>Ícono botánico</span>
            <small>Flores y hojas</small>
          </button>
          <button
            type="button"
            className={`pill-option ${style.centerMode === 'logo' ? 'active' : ''}`}
            onClick={() => update({ centerMode: 'logo' })}
          >
            <span>Logo propio</span>
            <small>Subir PNG o SVG</small>
          </button>
          <button
            type="button"
            className={`pill-option ${style.centerMode === 'none' ? 'active' : ''}`}
            onClick={() => update({ centerMode: 'none' })}
          >
            <span>Sin centro</span>
            <small>Más compacto</small>
          </button>
        </div>

        {style.centerMode === 'icon' && (
          <div className="icon-grid">
            {BOTANICAL_ICONS.filter((i) => i.id !== 'none').map((icon) => (
              <button
                key={icon.id}
                type="button"
                className={`icon-card-btn ${style.iconId === icon.id ? 'active' : ''}`}
                onClick={() => update({ centerMode: 'icon', iconId: icon.id })}
              >
                <svg viewBox="0 0 100 100" width="34" height="34" aria-hidden="true">
                  <g dangerouslySetInnerHTML={{ __html: icon.svgInner(style.eye, style.accent) }} />
                </svg>
                <span>{icon.label}</span>
              </button>
            ))}
          </div>
        )}

        {style.centerMode === 'logo' && (
          <div className="upload-zone">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {style.logoDataUrl ? (
                <img src={style.logoDataUrl} alt="Logo cargado" className="upload-thumb" />
              ) : (
                <div className="upload-thumb" style={{ display: 'grid', placeItems: 'center', fontSize: '11px', color: 'var(--ink-soft)' }}>
                  Logo
                </div>
              )}
              <div>
                <strong style={{ display: 'block', fontSize: '13px' }}>
                  {style.logoDataUrl ? 'Logo cargado en el centro' : 'Sube el logo de tu marca'}
                </strong>
                <span className="field-hint">PNG, SVG o JPG cuadrado recomendado</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                Elegir imagen
                <input
                  id="input-logo-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml,image/webp"
                  onChange={handleLogoUpload}
                  style={{ display: 'none' }}
                />
              </label>
              {style.logoDataUrl && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => update({ logoDataUrl: '' })}
                >
                  Quitar
                </button>
              )}
            </div>
          </div>
        )}

        {hasCenterGraphic && (
          <>
            <div className="slider-field" style={{ marginTop: '12px' }}>
              <label htmlFor="slider-center-size" className="field-label">
                Tamaño del motivo central
                <span className="field-hint">{style.centerSizePct}% (zona segura)</span>
              </label>
              <input
                id="slider-center-size"
                type="range"
                min="16"
                max="24"
                step="1"
                value={style.centerSizePct}
                onChange={(e) => update({ centerSizePct: Number(e.target.value) })}
              />
            </div>
            <div className="info-note">
              <span>✿</span>
              <span>
                Corrección de errores <strong>Alta (H · 30%)</strong> activada automáticamente para que el QR se escanee perfecto con el motivo central.
              </span>
            </div>
          </>
        )}
      </div>

      {/* Marco botánico decorativo */}
      <div className="section-block">
        <h3 className="section-label">Marco botánico y texto editable</h3>
        <div className="option-grid-5">
          {FRAME_STYLES.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`pill-option ${style.frameStyle === f.id ? 'active' : ''}`}
              onClick={() => update({ frameStyle: f.id })}
            >
              <span>{f.label}</span>
              <small>{f.desc}</small>
            </button>
          ))}
        </div>

        {style.frameStyle !== 'none' && (
          <div className="field-grid" style={{ marginTop: '14px' }}>
            <div className="field-row-equal">
              <div>
                <label htmlFor="input-frame-text" className="field-label">
                  Texto principal
                </label>
                <input
                  id="input-frame-text"
                  type="text"
                  className="text-input"
                  maxLength={36}
                  placeholder="Ej: Cuidados de tu cuadro"
                  value={style.frameText}
                  onChange={(e) => update({ frameText: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="input-frame-subtext" className="field-label">
                  Subtítulo o marca (opcional)
                </label>
                <input
                  id="input-frame-subtext"
                  type="text"
                  className="text-input"
                  maxLength={32}
                  placeholder="Ej: @tu_marca · FLORES PRENSADAS"
                  value={style.frameSubtext}
                  onChange={(e) => update({ frameSubtext: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="field-hint">Tipografía del texto:</span>
              <button
                type="button"
                className={`btn btn-sm ${style.frameFont === 'serif' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => update({ frameFont: 'serif' })}
              >
                Serif romántica
              </button>
              <button
                type="button"
                className={`btn btn-sm ${style.frameFont === 'sans' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => update({ frameFont: 'sans' })}
              >
                Sans limpia
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Tamaño, margen y corrección */}
      <div className="section-block">
        <h3 className="section-label">Tamaño de exportación y margen</h3>
        <div className="field-row-equal">
          <div className="slider-field">
            <label htmlFor="slider-size" className="field-label">
              Resolución PNG
              <span className="field-hint">{style.exportSize} px</span>
            </label>
            <input
              id="slider-size"
              type="range"
              min="512"
              max="2048"
              step="128"
              value={style.exportSize}
              onChange={(e) => update({ exportSize: Number(e.target.value) })}
            />
          </div>

          <div className="slider-field">
            <label htmlFor="slider-margin" className="field-label">
              Margen (zona de respiro)
              <span className="field-hint">{style.margin} módulos</span>
            </label>
            <input
              id="slider-margin"
              type="range"
              min="2"
              max="8"
              step="1"
              value={style.margin}
              onChange={(e) => update({ margin: Number(e.target.value) })}
            />
          </div>
        </div>

        {!hasCenterGraphic && (
          <div style={{ marginTop: '12px' }}>
            <span className="field-label">
              Nivel de corrección de errores
              <span className="field-hint">Mayor nivel resiste mejor dobleces o impresiones pequeñas</span>
            </span>
            <div className="option-grid-4">
              {[
                { id: 'L', label: 'L (7%)', desc: 'Más ligero' },
                { id: 'M', label: 'M (15%)', desc: 'Equilibrado' },
                { id: 'Q', label: 'Q (25%)', desc: 'Resistente' },
                { id: 'H', label: 'H (30%)', desc: 'Máxima' },
              ].map((ec) => (
                <button
                  key={ec.id}
                  type="button"
                  className={`pill-option ${style.ecLevel === ec.id ? 'active' : ''}`}
                  onClick={() => update({ ecLevel: ec.id })}
                >
                  <span>{ec.label}</span>
                  <small>{ec.desc}</small>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
