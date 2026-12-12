import { useMemo } from 'react';
import { CONTENT_TYPES, buildQrPayload } from '../lib/botanicalPresets';
import { renderBotanicalQrSvg } from '../lib/qrRenderer';

function FavoriteThumb({ item }) {
  const svg = useMemo(() => {
    try {
      const payload = buildQrPayload(item.content);
      return renderBotanicalQrSvg(payload || 'https://atelierfloral.cl', item.style).svg;
    } catch {
      return '';
    }
  }, [item]);

  return <div className="fav-thumb" dangerouslySetInnerHTML={{ __html: svg }} />;
}

export default function FavoritesLibrary({ favorites, onLoad, onDelete, onResetStarters }) {
  return (
    <section className="paper-card favorites-section" aria-labelledby="fav-heading">
      <div className="card-head">
        <div>
          <h2 id="fav-heading" className="card-title">
            Tu colección de QR guardados
          </h2>
          <p className="brand-subtitle" style={{ marginTop: '2px' }}>
            Se guardan en este navegador para reutilizar tus etiquetas de WhatsApp, Instagram o cuidados cuando quieras.
          </p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onResetStarters}>
          Restaurar ejemplos
        </button>
      </div>

      {favorites.length === 0 ? (
        <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
          Aún no tienes códigos guardados. Dale un nombre arriba y presiona <strong>Guardar favorito</strong>.
        </p>
      ) : (
        <div className="favorites-grid">
          {favorites.map((item) => {
            const typeLabel = CONTENT_TYPES.find((t) => t.id === item.content?.type)?.label || 'QR';
            return (
              <article key={item.id} className="fav-card">
                <FavoriteThumb item={item} />
                <div className="fav-info">
                  <h3 className="fav-name" title={item.name}>
                    {item.name}
                  </h3>
                  <div className="fav-meta">
                    <span className="fav-badge">{typeLabel}</span>
                    {item.tag && <span>{item.tag}</span>}
                  </div>
                  <div className="fav-btns">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onLoad(item)}
                    >
                      Abrir
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onDelete(item.id)}
                      aria-label={`Eliminar ${item.name}`}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
