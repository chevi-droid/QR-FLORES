/**
 * Botanical presets, pressed-flower SVG center motifs, payload encoders,
 * contrast accessibility verifier, and starter templates for Atelier QR Floral.
 */

export const BOTANICAL_PALETTES = [
  {
    id: 'rosa-marfil',
    name: 'Rosa Empolvado',
    subtitle: 'Romántica & marfil',
    fg: '#633745',
    eye: '#995367',
    bg: '#FCF8F4',
    accent: '#C98A99',
  },
  {
    id: 'lavanda-suave',
    name: 'Lavanda Seca',
    subtitle: 'Violeta & crema',
    fg: '#473D63',
    eye: '#69568C',
    bg: '#FAF8FC',
    accent: '#B3A4D1',
  },
  {
    id: 'salvia-lino',
    name: 'Verde Salvia',
    subtitle: 'Herbario & lino',
    fg: '#33483B',
    eye: '#4B6652',
    bg: '#F8F6F0',
    accent: '#8FA692',
  },
  {
    id: 'terracota-papel',
    name: 'Terracota',
    subtitle: 'Pétalos secos',
    fg: '#6E392B',
    eye: '#944D39',
    bg: '#FBF5EE',
    accent: '#D1937D',
  },
  {
    id: 'ciruela-petalo',
    name: 'Ciruela Floral',
    subtitle: 'Elegancia íntima',
    fg: '#452436',
    eye: '#874C68',
    bg: '#FDF5F7',
    accent: '#C48CA5',
  },
  {
    id: 'tinta-papel',
    name: 'Tinta & Papel',
    subtitle: 'Máximo contraste',
    fg: '#2B2427',
    eye: '#594A50',
    bg: '#FFFFFF',
    accent: '#9C8C92',
  },
];

export const DOT_STYLES = [
  { id: 'rounded', label: 'Suave', desc: 'Esquinas delicadas' },
  { id: 'petal', label: 'Pétalos', desc: 'Orgánico asimétrico' },
  { id: 'dots', label: 'Gotas', desc: 'Puntos circulares' },
  { id: 'classic', label: 'Clásico', desc: 'Cuadrado nítido' },
];

export const EYE_STYLES = [
  { id: 'leaf', label: 'Hoja', desc: 'Punta botánica' },
  { id: 'rounded', label: 'Suave', desc: 'Borde redondeado' },
  { id: 'circle', label: 'Circular', desc: 'Aro delicado' },
  { id: 'classic', label: 'Clásico', desc: 'Marco tradicional' },
];

export const FRAME_STYLES = [
  { id: 'postal', label: 'Tarjeta Floral', desc: 'Esquinas con flores' },
  { id: 'herbario', label: 'Herbario Fino', desc: 'Doble marco editorial' },
  { id: 'etiqueta', label: 'Etiqueta', desc: 'Cápsula limpia' },
  { id: 'sello', label: 'Sello Botánico', desc: 'Arco delicado' },
  { id: 'none', label: 'Sin marco', desc: 'Solo el código QR' },
];

export const BOTANICAL_ICONS = [
  {
    id: 'none',
    label: 'Ninguno',
    svgInner: '',
  },
  {
    id: 'pressed-flower',
    label: 'Flor prensada',
    svgInner: (primary, accent) => `
      <g fill="none" stroke="${primary}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M50 48 C42 36, 40 20, 50 14 C60 20, 58 36, 50 48 Z" fill="${accent}" fill-opacity="0.28"/>
        <path d="M50 52 C42 64, 40 80, 50 86 C60 80, 58 64, 50 52 Z" fill="${accent}" fill-opacity="0.28"/>
        <path d="M48 50 C36 42, 20 40, 14 50 C20 60, 36 58, 48 50 Z" fill="${accent}" fill-opacity="0.28"/>
        <path d="M52 50 C64 42, 80 40, 86 50 C80 60, 64 58, 52 50 Z" fill="${accent}" fill-opacity="0.28"/>
        <path d="M47 47 C36 37, 25 27, 25 25 C27 25, 37 36, 47 47 Z" fill="${accent}" fill-opacity="0.18"/>
        <path d="M53 47 C64 37, 75 27, 75 25 C73 25, 63 36, 53 47 Z" fill="${accent}" fill-opacity="0.18"/>
        <path d="M47 53 C36 63, 25 73, 25 75 C27 75, 37 64, 47 53 Z" fill="${accent}" fill-opacity="0.18"/>
        <path d="M53 53 C64 63, 75 73, 75 75 C73 75, 63 64, 53 53 Z" fill="${accent}" fill-opacity="0.18"/>
        <circle cx="50" cy="50" r="7.5" fill="${primary}"/>
        <circle cx="50" cy="50" r="2.8" fill="#FFFDFB"/>
      </g>`,
  },
  {
    id: 'lavender',
    label: 'Lavanda',
    svgInner: (primary, accent) => `
      <g fill="none" stroke="${primary}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M50 86 C50 66, 50 42, 50 18"/>
        <ellipse cx="42" cy="30" rx="5.5" ry="3.2" transform="rotate(-35 42 30)" fill="${accent}" fill-opacity="0.45"/>
        <ellipse cx="58" cy="30" rx="5.5" ry="3.2" transform="rotate(35 58 30)" fill="${accent}" fill-opacity="0.45"/>
        <ellipse cx="41" cy="43" rx="6.2" ry="3.4" transform="rotate(-35 41 43)" fill="${accent}" fill-opacity="0.5"/>
        <ellipse cx="59" cy="43" rx="6.2" ry="3.4" transform="rotate(35 59 43)" fill="${accent}" fill-opacity="0.5"/>
        <ellipse cx="41" cy="56" rx="6.4" ry="3.4" transform="rotate(-35 41 56)" fill="${accent}" fill-opacity="0.45"/>
        <ellipse cx="59" cy="56" rx="6.4" ry="3.4" transform="rotate(35 59 56)" fill="${accent}" fill-opacity="0.45"/>
        <ellipse cx="50" cy="18" rx="4" ry="6.2" fill="${primary}" fill-opacity="0.85"/>
        <path d="M50 72 C40 70, 34 64, 32 58"/>
        <path d="M50 74 C60 71, 66 65, 68 59"/>
      </g>`,
  },
  {
    id: 'eucalyptus',
    label: 'Ramita',
    svgInner: (primary, accent) => `
      <g fill="none" stroke="${primary}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M30 84 C38 66, 48 44, 68 18"/>
        <path d="M40 66 C26 62, 22 48, 30 42 C39 44, 44 55, 40 66 Z" fill="${accent}" fill-opacity="0.32"/>
        <path d="M48 52 C62 56, 72 48, 70 38 C60 36, 51 43, 48 52 Z" fill="${accent}" fill-opacity="0.32"/>
        <path d="M55 37 C44 31, 44 19, 53 16 C60 21, 61 30, 55 37 Z" fill="${accent}" fill-opacity="0.32"/>
        <path d="M64 25 C75 27, 82 20, 79 13 C72 12, 65 17, 64 25 Z" fill="${accent}" fill-opacity="0.28"/>
      </g>`,
  },
  {
    id: 'daisy',
    label: 'Margarita',
    svgInner: (primary, accent) => `
      <g fill="none" stroke="${primary}" stroke-width="2" stroke-linecap="round">
        ${[0, 36, 72, 108, 144, 180, 216, 252, 288, 324]
          .map(
            (deg) =>
              `<ellipse cx="50" cy="24" rx="5.2" ry="13.5" transform="rotate(${deg} 50 50)" fill="${accent}" fill-opacity="0.26"/>`
          )
          .join('')}
        <circle cx="50" cy="50" r="10.5" fill="${primary}"/>
        <circle cx="47" cy="47" r="2.2" fill="#FFFDFB" opacity="0.8"/>
      </g>`,
  },
  {
    id: 'floral-heart',
    label: 'Corazón',
    svgInner: (primary, accent) => `
      <g fill="none" stroke="${primary}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M50 81 C32 67, 17 55, 17 38 C17 26, 26 19, 36 19 C43 19, 47.5 23, 50 28 C52.5 23, 57 19, 64 19 C74 19, 83 26, 83 38 C83 55, 68 67, 50 81 Z" fill="${accent}" fill-opacity="0.28"/>
        <path d="M40 50 C44 43, 50 40, 56 36" stroke-width="1.9"/>
        <ellipse cx="46" cy="43" rx="3.4" ry="2.1" transform="rotate(-30 46 43)" fill="${primary}"/>
        <ellipse cx="54" cy="45" rx="3.4" ry="2.1" transform="rotate(25 54 45)" fill="${primary}"/>
      </g>`,
  },
  {
    id: 'butterfly',
    label: 'Mariposa',
    svgInner: (primary, accent) => `
      <g fill="none" stroke="${primary}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M50 47 C42 26, 20 18, 16 32 C13 44, 28 53, 47 52" fill="${accent}" fill-opacity="0.32"/>
        <path d="M50 47 C58 26, 80 18, 84 32 C87 44, 72 53, 53 52" fill="${accent}" fill-opacity="0.32"/>
        <path d="M48 53 C32 54, 22 65, 29 74 C36 82, 46 72, 49 58" fill="${accent}" fill-opacity="0.22"/>
        <path d="M52 53 C68 54, 78 65, 71 74 C64 82, 54 72, 51 58" fill="${accent}" fill-opacity="0.22"/>
        <path d="M50 34 L50 70" stroke-width="2.6"/>
        <path d="M50 36 C47 28, 43 24, 40 23"/>
        <path d="M50 36 C53 28, 57 24, 60 23"/>
      </g>`,
  },
];

export const CONTENT_TYPES = [
  { id: 'url', label: 'Enlace', hint: 'Instagram, web o catálogo' },
  { id: 'whatsapp', label: 'WhatsApp', hint: 'Número y mensaje listo' },
  { id: 'text', label: 'Texto', hint: 'Cuidados o dedicatoria' },
  { id: 'phone', label: 'Teléfono', hint: 'Llamada directa' },
  { id: 'email', label: 'Correo', hint: 'Consultas o pedidos' },
];

export const PUBLIC_APP_URL = 'https://chevi-droid.github.io/QR-FLORES/';

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64) {
  const norm = b64.replace(/-/g, '+').replace(/_/g, '/');
  const pad = norm.length % 4 ? '='.repeat(4 - (norm.length % 4)) : '';
  const bin = atob(norm + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function encodeCopyCardUrl(title, text) {
  const cleanText = (text || '').trim();
  if (!cleanText) return '';
  const cleanTitle = (title || '').trim();
  const raw = cleanTitle ? `${cleanTitle}\u001f${cleanText}` : cleanText;
  const base =
    typeof window !== 'undefined' &&
    window.location.protocol === 'https:' &&
    window.location.hostname !== 'localhost'
      ? `${window.location.origin}${window.location.pathname}`
      : PUBLIC_APP_URL;
  return `${base}#c=${toBase64Url(raw)}`;
}

export function decodeCopyCardHash(hash) {
  if (!hash || !hash.startsWith('#c=')) return null;
  try {
    const raw = fromBase64Url(hash.slice(3));
    if (!raw) return null;
    const sep = raw.indexOf('\u001f');
    if (sep !== -1) {
      return { title: raw.slice(0, sep), text: raw.slice(sep + 1) };
    }
    return { title: '', text: raw };
  } catch {
    return null;
  }
}

export function buildQrPayload(content) {
  switch (content.type) {
    case 'url': {
      const raw = (content.url || '').trim();
      if (!raw) return '';
      if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw)) return raw;
      return `https://${raw}`;
    }
    case 'whatsapp': {
      const code = (content.waCountry || '56').replace(/\D/g, '');
      const num = (content.waPhone || '').replace(/\D/g, '');
      if (!num) return '';
      const msg = (content.waMessage || '').trim();
      const base = `https://wa.me/${code}${num}`;
      return msg ? `${base}?text=${encodeURIComponent(msg)}` : base;
    }
    case 'phone': {
      const code = (content.phoneCountry || '+56').replace(/[^+\d]/g, '');
      const num = (content.phoneNumber || '').replace(/\D/g, '');
      if (!num) return '';
      return `tel:${code}${num}`;
    }
    case 'email': {
      const to = (content.emailTo || '').trim();
      if (!to) return '';
      const params = [];
      if (content.emailSubject?.trim()) params.push(`subject=${encodeURIComponent(content.emailSubject.trim())}`);
      if (content.emailBody?.trim()) params.push(`body=${encodeURIComponent(content.emailBody.trim())}`);
      return params.length ? `mailto:${to}?${params.join('&')}` : `mailto:${to}`;
    }
    case 'text':
    default: {
      const clean = (content.text || '').trim();
      if (!clean) return '';
      if (content.textMode === 'plain') return clean;
      return encodeCopyCardUrl(content.textTitle, clean);
    }
  }
}

/* ---------- Contrast & Scannability Utilities ---------- */

function hexToRgb(hex) {
  const clean = (hex || '#000000').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return { r: 0, g: 0, b: 0 };
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const chan = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
}

export function getContrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

export function evaluateQrContrast(fg, eye, bg, transparentBg) {
  const refBg = transparentBg ? '#FFFFFF' : bg;
  const fgLum = relativeLuminance(fg);
  const bgLum = relativeLuminance(refBg);
  const ratioFg = getContrastRatio(fg, refBg);
  const ratioEye = getContrastRatio(eye || fg, refBg);
  const minRatio = Math.min(ratioFg, ratioEye);
  const inverted = !transparentBg && fgLum > bgLum;

  if (inverted) {
    return {
      status: 'warning',
      ratio: minRatio,
      title: 'Color invertido detectado',
      message: 'El código es más claro que el fondo. Muchos lectores de cámara necesitan módulos oscuros sobre fondo claro.',
    };
  }
  if (minRatio < 3.2) {
    return {
      status: 'danger',
      ratio: minRatio,
      title: `Contraste bajo (${minRatio.toFixed(1)}:1)`,
      message: 'Puede costar escanear en papel o poca luz. Oscurece el color del QR o aclara el fondo.',
    };
  }
  if (minRatio < 4.8) {
    return {
      status: 'warning',
      ratio: minRatio,
      title: `Contraste medio (${minRatio.toFixed(1)}:1)`,
      message: transparentBg
        ? 'Fondo transparente: asegúrate de colocarlo sobre un papel o superficie muy clara.'
        : 'Escaneable en buenas condiciones, pero un poco más de contraste será más seguro al imprimir.',
    };
  }
  return {
    status: 'good',
    ratio: minRatio,
    title: `Excelente legibilidad (${minRatio.toFixed(1)}:1)`,
    message: transparentBg
      ? 'Óptimo contraste sobre fondos claros o papel marfil.'
      : 'Contraste ideal para tarjetas, etiquetas y empaques.',
  };
}

export function darkenHex(hex, factor = 0.55) {
  const { r, g, b } = hexToRgb(hex);
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  const toHex = (n) => clamp(n).toString(16).padStart(2, '0');
  return `#${toHex(r * factor)}${toHex(g * factor)}${toHex(b * factor)}`;
}

/* ---------- Default State & Starter Pressed-Flower Templates ---------- */

export const DEFAULT_CONFIG = {
  name: 'WhatsApp Pedidos',
  content: {
    type: 'whatsapp',
    url: 'https://instagram.com/tu.atelier.floral',
    textMode: 'copy-card',
    textTitle: 'Datos para copiar',
    text: 'Cuidados de tu cuadro de flores prensadas:\nEvita la luz solar directa y lugares húmedos para conservar sus colores naturales por años.',
    waCountry: '56',
    waPhone: '912345678',
    waMessage: '¡Hola! Vi tu código QR y me gustaría encargar un cuadro de flores prensadas.',
    phoneCountry: '+56',
    phoneNumber: '912345678',
    emailTo: 'hola@tuatelierfloral.cl',
    emailSubject: 'Consulta por cuadro de flores prensadas',
    emailBody: 'Hola, me gustaría cotizar un diseño personalizado.',
  },
  style: {
    paletteId: 'rosa-marfil',
    fg: '#633745',
    eye: '#995367',
    bg: '#FCF8F4',
    accent: '#C98A99',
    transparentBg: false,
    dotStyle: 'rounded',
    eyeStyle: 'leaf',
    centerMode: 'icon', // 'none' | 'icon' | 'logo'
    iconId: 'pressed-flower',
    logoDataUrl: '',
    centerSizePct: 21,
    frameStyle: 'postal',
    frameText: 'Escríbenos por WhatsApp',
    frameSubtext: 'FLORES PRENSADAS A MANO',
    frameFont: 'serif', // 'serif' | 'sans'
    margin: 4,
    exportSize: 1200,
    ecLevel: 'H',
  },
};

export const STARTER_FAVORITES = [
  {
    id: 'starter-whatsapp',
    name: 'WhatsApp Pedidos',
    tag: 'Ejemplo',
    createdAt: '2026-01-01T12:00:00.000Z',
    content: { ...DEFAULT_CONFIG.content },
    style: { ...DEFAULT_CONFIG.style },
  },
  {
    id: 'starter-cuidados',
    name: 'Cuidados de tu Cuadro',
    tag: 'Ejemplo',
    createdAt: '2026-01-01T12:01:00.000Z',
    content: {
      ...DEFAULT_CONFIG.content,
      type: 'text',
      text: 'Cuidados de tus flores prensadas: mantén tu cuadro lejos del sol directo y de la humedad para preservar la delicadeza y color natural de cada pétalo.',
    },
    style: {
      ...DEFAULT_CONFIG.style,
      paletteId: 'lavanda-suave',
      fg: '#473D63',
      eye: '#69568C',
      bg: '#FAF8FC',
      accent: '#B3A4D1',
      dotStyle: 'petal',
      eyeStyle: 'rounded',
      centerMode: 'icon',
      iconId: 'lavender',
      frameStyle: 'herbario',
      frameText: 'Cuidados de tu cuadro',
      frameSubtext: 'HERBARIO ARTESANAL',
    },
  },
  {
    id: 'starter-instagram',
    name: 'Instagram & Catálogo',
    tag: 'Ejemplo',
    createdAt: '2026-01-01T12:02:00.000Z',
    content: {
      ...DEFAULT_CONFIG.content,
      type: 'url',
      url: 'https://instagram.com/tu.atelier.floral',
    },
    style: {
      ...DEFAULT_CONFIG.style,
      paletteId: 'salvia-lino',
      fg: '#33483B',
      eye: '#4B6652',
      bg: '#F8F6F0',
      accent: '#8FA692',
      dotStyle: 'dots',
      eyeStyle: 'leaf',
      centerMode: 'icon',
      iconId: 'eucalyptus',
      frameStyle: 'etiqueta',
      frameText: '@tu.atelier.floral',
      frameSubtext: 'SÍGUENOS EN INSTAGRAM',
    },
  },
];
