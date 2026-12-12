import { CONTENT_TYPES, buildQrPayload } from '../lib/botanicalPresets';

export default function ContentForm({ content, onChange }) {
  const update = (patch) => onChange({ ...content, ...patch });
  const payload = buildQrPayload(content);

  return (
    <section className="paper-card" aria-labelledby="content-heading">
      <div className="card-head">
        <h2 id="content-heading" className="card-title">
          1. Contenido del código QR
        </h2>
        <span className="card-meta">
          {CONTENT_TYPES.find((t) => t.id === content.type)?.hint}
        </span>
      </div>

      <div className="type-tabs" role="tablist" aria-label="Tipo de contenido QR">
        {CONTENT_TYPES.map((t) => (
          <button
            key={t.id}
            id={`tab-content-${t.id}`}
            type="button"
            role="tab"
            aria-selected={content.type === t.id}
            className={`type-tab ${content.type === t.id ? 'active' : ''}`}
            onClick={() => update({ type: t.id })}
          >
            {t.label}
          </button>
        ))}
      </div>

      {content.type === 'url' && (
        <div className="field-grid">
          <div>
            <label htmlFor="input-url" className="field-label">
              Enlace de destino
              <span className="field-hint">Instagram, tienda, catálogo o Google Maps</span>
            </label>
            <input
              id="input-url"
              type="url"
              className="text-input"
              placeholder="https://instagram.com/tu.atelier.floral"
              value={content.url}
              onChange={(e) => update({ url: e.target.value })}
            />
          </div>
        </div>
      )}

      {content.type === 'whatsapp' && (
        <div className="field-grid">
          <div className="field-row-2">
            <div>
              <label htmlFor="input-wa-country" className="field-label">
                Código país
              </label>
              <input
                id="input-wa-country"
                type="text"
                className="text-input"
                placeholder="56"
                value={content.waCountry}
                onChange={(e) => update({ waCountry: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="input-wa-phone" className="field-label">
                Número de WhatsApp
                <span className="field-hint">Sin espacios ni guiones</span>
              </label>
              <input
                id="input-wa-phone"
                type="tel"
                className="text-input"
                placeholder="912345678"
                value={content.waPhone}
                onChange={(e) => update({ waPhone: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label htmlFor="input-wa-msg" className="field-label">
              Mensaje prellenado (opcional)
              <span className="field-hint">{(content.waMessage || '').length} caracteres</span>
            </label>
            <textarea
              id="input-wa-msg"
              className="text-area"
              rows={3}
              placeholder="¡Hola! Me gustaría cotizar un cuadro de flores prensadas..."
              value={content.waMessage}
              onChange={(e) => update({ waMessage: e.target.value })}
            />
          </div>
        </div>
      )}

      {content.type === 'text' && (
        <div className="field-grid">
          <div className="field-row-equal">
            <button
              type="button"
              className={`pill-option ${content.textMode !== 'plain' ? 'active' : ''}`}
              onClick={() => update({ textMode: 'copy-card' })}
            >
              <span>Tarjeta para copiar</span>
              <small>Recomendado iPhone y Android</small>
            </button>
            <button
              type="button"
              className={`pill-option ${content.textMode === 'plain' ? 'active' : ''}`}
              onClick={() => update({ textMode: 'plain' })}
            >
              <span>Solo texto plano</span>
              <small>Sin abrir navegador</small>
            </button>
          </div>

          {content.textMode !== 'plain' && (
            <div>
              <label htmlFor="input-text-title" className="field-label">
                Título de la tarjeta (opcional)
                <span className="field-hint">Ej: Datos de transferencia</span>
              </label>
              <input
                id="input-text-title"
                type="text"
                className="text-input"
                maxLength={42}
                placeholder="Ej: Datos de transferencia"
                value={content.textTitle ?? ''}
                onChange={(e) => update({ textTitle: e.target.value })}
              />
            </div>
          )}

          <div>
            <label htmlFor="input-text" className="field-label">
              Texto para copiar (datos bancarios, cuidados o nota)
              <span className="field-hint">{(content.text || '').length} caracteres</span>
            </label>
            <textarea
              id="input-text"
              className="text-area"
              rows={5}
              placeholder="Escribe los datos que quieres que la persona copie y pegue fácilmente..."
              value={content.text}
              onChange={(e) => update({ text: e.target.value })}
            />
          </div>

          <div className="info-note" style={{ marginTop: 0 }}>
            <span>✿</span>
            <span>
              {content.textMode === 'plain'
                ? 'Aviso: en iPhone, la cámara nativa suele mandar el texto plano a Google o abrir WhatsApp si detecta números. Usa "Tarjeta para copiar" para que puedan copiarlo con 1 toque.'
                : 'Al escanear en iPhone o Android se abrirá una tarjeta limpia con botón "Copiar todo" y copia por línea — sin abrir WhatsApp ni Google.'}
            </span>
          </div>
        </div>
      )}

      {content.type === 'phone' && (
        <div className="field-grid">
          <div className="field-row-2">
            <div>
              <label htmlFor="input-phone-country" className="field-label">
                Prefijo
              </label>
              <input
                id="input-phone-country"
                type="text"
                className="text-input"
                placeholder="+56"
                value={content.phoneCountry}
                onChange={(e) => update({ phoneCountry: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="input-phone-num" className="field-label">
                Número telefónico
              </label>
              <input
                id="input-phone-num"
                type="tel"
                className="text-input"
                placeholder="912345678"
                value={content.phoneNumber}
                onChange={(e) => update({ phoneNumber: e.target.value })}
              />
            </div>
          </div>
        </div>
      )}

      {content.type === 'email' && (
        <div className="field-grid">
          <div>
            <label htmlFor="input-email-to" className="field-label">
              Correo de destino
            </label>
            <input
              id="input-email-to"
              type="email"
              className="text-input"
              placeholder="hola@tuatelierfloral.cl"
              value={content.emailTo}
              onChange={(e) => update({ emailTo: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="input-email-sub" className="field-label">
              Asunto (opcional)
            </label>
            <input
              id="input-email-sub"
              type="text"
              className="text-input"
              placeholder="Pedido de flores prensadas"
              value={content.emailSubject}
              onChange={(e) => update({ emailSubject: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="input-email-body" className="field-label">
              Mensaje inicial (opcional)
            </label>
            <textarea
              id="input-email-body"
              className="text-area"
              rows={2}
              placeholder="Hola, quisiera consultar disponibilidad..."
              value={content.emailBody}
              onChange={(e) => update({ emailBody: e.target.value })}
            />
          </div>
        </div>
      )}

      <div className="payload-preview" title={payload}>
        <span>Dato codificado:</span>
        <code>{payload || 'Completa los campos para generar el código'}</code>
      </div>
    </section>
  );
}
