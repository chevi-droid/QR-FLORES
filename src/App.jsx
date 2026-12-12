import { useEffect, useMemo, useState } from 'react';
import ContentForm from './components/ContentForm';
import StyleCustomizer from './components/StyleCustomizer';
import PreviewPanel from './components/PreviewPanel';
import FavoritesLibrary from './components/FavoritesLibrary';
import PrintSheetModal from './components/PrintSheetModal';
import CopyCardView from './components/CopyCardView';
import {
  DEFAULT_CONFIG,
  STARTER_FAVORITES,
  buildQrPayload,
  decodeCopyCardHash,
} from './lib/botanicalPresets';
import { renderBotanicalQrSvg, svgToPngBlob } from './lib/qrRenderer';

const STORAGE_KEY = 'atelier_qr_floral_favorites_v1';

function loadSavedFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return STARTER_FAVORITES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : STARTER_FAVORITES;
  } catch {
    return STARTER_FAVORITES;
  }
}

export default function App() {
  const [copyCardData, setCopyCardData] = useState(() =>
    typeof window !== 'undefined' ? decodeCopyCardHash(window.location.hash) : null
  );
  const [qrName, setQrName] = useState(DEFAULT_CONFIG.name);
  const [content, setContent] = useState(DEFAULT_CONFIG.content);
  const [style, setStyle] = useState(DEFAULT_CONFIG.style);
  const [favorites, setFavorites] = useState(loadSavedFavorites);
  const [showPrint, setShowPrint] = useState(false);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator?.standalone === true
    );
  });
  const [toast, setToast] = useState('');

  useEffect(() => {
    const onHash = () => setCopyCardData(decodeCopyCardHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
      setShowInstallHelp(false);
      setToast('¡Atelier QR Floral instalada en tu dispositivo!');
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  const notify = (msg) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const payload = useMemo(() => buildQrPayload(content), [content]);

  const { rendered, error } = useMemo(() => {
    try {
      const res = renderBotanicalQrSvg(payload || 'https://instagram.com/tu.atelier.floral', style);
      return { rendered: res, error: '' };
    } catch (err) {
      return { rendered: null, error: err.message || 'Error al generar el código QR.' };
    }
  }, [payload, style]);

  const slugName = (qrName || 'codigo-qr-floral')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'codigo-qr-floral';

  const handleDownloadSvg = () => {
    if (!rendered?.svg) return;
    const blob = new Blob([rendered.svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slugName}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    notify('SVG vectorial descargado.');
  };

  const handleDownloadPng = async () => {
    if (!rendered?.svg) return;
    try {
      const blob = await svgToPngBlob(rendered.svg, style.exportSize);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${slugName}-${style.exportSize}px.png`;
      a.click();
      URL.revokeObjectURL(url);
      notify(`PNG descargado (${style.exportSize} px).`);
    } catch {
      notify('No se pudo exportar la imagen PNG.');
    }
  };

  const handleCopyPng = async () => {
    if (!rendered?.svg) return;
    try {
      const blob = await svgToPngBlob(rendered.svg, style.exportSize);
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })]);
        notify('Imagen QR copiada al portapapeles.');
      } else {
        notify('Tu navegador no permite copiar imágenes directo; usa Descargar PNG.');
      }
    } catch {
      notify('No fue posible copiar al portapapeles en este entorno; usa Descargar PNG.');
    }
  };

  const handleSaveFavorite = () => {
    const cleanName = (qrName || '').trim() || `QR ${new Date().toLocaleDateString('es-CL')}`;
    const entry = {
      id: `qr-${Date.now()}`,
      name: cleanName,
      createdAt: new Date().toISOString(),
      content: { ...content },
      style: { ...style },
    };
    setFavorites((prev) => [entry, ...prev]);
    setQrName(cleanName);
    notify(`"${cleanName}" guardado en tus favoritos.`);
  };

  const handleLoadFavorite = (item) => {
    setQrName(item.name);
    setContent({ ...DEFAULT_CONFIG.content, ...item.content });
    setStyle({ ...DEFAULT_CONFIG.style, ...item.style });
    notify(`Cargado "${item.name}".`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteFavorite = (id) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
    notify('Código eliminado de favoritos.');
  };

  const handleResetStarters = () => {
    setFavorites(STARTER_FAVORITES);
    notify('Plantillas de ejemplo restauradas.');
  };

  if (copyCardData) {
    return <CopyCardView title={copyCardData.title} text={copyCardData.text} />;
  }

  return (
    <div className="atelier-shell">
      <header className="atelier-header">
        <div className="brand-lockup">
          <div className="brand-emblem" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="34" height="34" fill="none">
              <path
                d="M32 30 C27 21, 26 11, 32 7 C38 11, 37 21, 32 30 Z"
                fill="#EBD3DA"
                stroke="#995367"
                strokeWidth="1.8"
              />
              <path
                d="M32 34 C27 43, 26 53, 32 57 C38 53, 37 43, 32 34 Z"
                fill="#EBD3DA"
                stroke="#995367"
                strokeWidth="1.8"
              />
              <path
                d="M30 32 C21 27, 11 26, 7 32 C11 38, 21 37, 30 32 Z"
                fill="#E4DDF1"
                stroke="#8474A1"
                strokeWidth="1.8"
              />
              <path
                d="M34 32 C43 27, 53 26, 57 32 C53 38, 43 37, 34 32 Z"
                fill="#E4DDF1"
                stroke="#8474A1"
                strokeWidth="1.8"
              />
              <circle cx="32" cy="32" r="5" fill="#995367" />
              <circle cx="32" cy="32" r="1.8" fill="#FFFDFB" />
            </svg>
          </div>
          <div>
            <p className="brand-eyebrow">Estudio Botánico de Etiquetas</p>
            <h1 className="brand-title">Atelier QR Floral</h1>
            <p className="brand-subtitle">
              Códigos QR delicados para cuadros, empaques y tarjetas de flores prensadas.
            </p>
          </div>
        </div>

        <div className="header-actions">
          {!isInstalled && (
            <button
              id="btn-install-pwa"
              type="button"
              className="btn btn-lavender btn-sm"
              onClick={async () => {
                if (installPrompt) {
                  installPrompt.prompt();
                  const choice = await installPrompt.userChoice;
                  if (choice?.outcome === 'accepted') {
                    setInstallPrompt(null);
                  }
                } else {
                  setShowInstallHelp(true);
                }
              }}
            >
              Instalar app
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setQrName(DEFAULT_CONFIG.name);
              setContent(DEFAULT_CONFIG.content);
              setStyle(DEFAULT_CONFIG.style);
              notify('Diseño restablecido al estilo romántico floral.');
            }}
          >
            Nuevo QR
          </button>
        </div>
      </header>

      <main className="studio-grid">
        <div className="studio-controls">
          <ContentForm content={content} onChange={setContent} />
          <StyleCustomizer style={style} onChange={setStyle} />
        </div>

        <div className="studio-preview-col">
          <PreviewPanel
            rendered={rendered}
            error={error}
            style={style}
            qrName={qrName}
            onNameChange={setQrName}
            onFixContrast={(patch) => {
              setStyle((prev) => ({ ...prev, ...patch }));
              notify('Contraste ajustado para un escaneo seguro.');
            }}
            onDownloadPng={handleDownloadPng}
            onDownloadSvg={handleDownloadSvg}
            onCopyPng={handleCopyPng}
            onOpenPrint={() => setShowPrint(true)}
            onSaveFavorite={handleSaveFavorite}
          />
        </div>
      </main>

      <FavoritesLibrary
        favorites={favorites}
        onLoad={handleLoadFavorite}
        onDelete={handleDeleteFavorite}
        onResetStarters={handleResetStarters}
      />

      {showPrint && rendered?.svg && (
        <PrintSheetModal
          svgString={rendered.svg}
          title={qrName}
          onClose={() => setShowPrint(false)}
          onNotify={notify}
        />
      )}

      {showInstallHelp && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-help-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowInstallHelp(false);
          }}
        >
          <div className="modal-panel" style={{ maxWidth: '460px' }}>
            <div className="card-head" style={{ marginBottom: '12px' }}>
              <h2 id="install-help-title" className="card-title">
                Instalar en tu celular
              </h2>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setShowInstallHelp(false)}
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>
            <div className="field-grid" style={{ gap: '12px', fontSize: '13.5px' }}>
              <div className="info-note" style={{ marginTop: 0, alignItems: 'flex-start' }}>
                <span>✿</span>
                <span>
                  Una vez instalada en tu pantalla de inicio, podrás crear y descargar códigos QR incluso <strong>sin conexión a internet</strong>.
                </span>
              </div>
              <div>
                <strong>En iPhone (Safari):</strong>
                <p style={{ margin: '4px 0 0', color: 'var(--ink-muted)' }}>
                  Toca el botón <strong>Compartir</strong> (cuadrado con flecha hacia arriba) y luego elige <strong>Agregar a inicio</strong> → <strong>Agregar</strong>.
                </p>
              </div>
              <div>
                <strong>En Android (Chrome):</strong>
                <p style={{ margin: '4px 0 0', color: 'var(--ink-muted)' }}>
                  Toca el menú <strong>⋮</strong> arriba a la derecha y selecciona <strong>Instalar aplicación</strong> o <strong>Agregar a la pantalla principal</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
