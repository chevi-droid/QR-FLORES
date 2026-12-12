import { generateQrMatrix, isInFinderZone } from './qrEngine.js';
import { BOTANICAL_ICONS } from './botanicalPresets.js';

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function renderFinderEye(x, y, unit, style, eyeColor, bgColor, transparentBg) {
  const outer = 7 * unit;
  const mid = 5 * unit;
  const inner = 3 * unit;
  const cutFill = transparentBg ? 'none' : bgColor;

  if (style === 'circle') {
    const cx = x + outer / 2;
    const cy = y + outer / 2;
    return `
      <circle cx="${cx}" cy="${cy}" r="${outer / 2 - unit * 0.5}" fill="none" stroke="${eyeColor}" stroke-width="${unit}"/>
      <circle cx="${cx}" cy="${cy}" r="${inner / 2}" fill="${eyeColor}"/>
    `;
  }

  if (style === 'leaf') {
    const rOut = unit * 2.1;
    const rIn = unit * 1.1;
    const pathOuter = `M ${x + rOut} ${y}
      L ${x + outer - unit * 0.6} ${y}
      Q ${x + outer} ${y} ${x + outer} ${y + unit * 0.6}
      L ${x + outer} ${y + outer - rOut}
      Q ${x + outer} ${y + outer} ${x + outer - rOut} ${y + outer}
      L ${x + unit * 0.6} ${y + outer}
      Q ${x} ${y + outer} ${x} ${y + outer - unit * 0.6}
      L ${x} ${y + rOut}
      Q ${x} ${y} ${x + rOut} ${y} Z`;

    const ix = x + unit;
    const iy = y + unit;
    const pathMid = `M ${ix + unit * 1.4} ${iy}
      L ${ix + mid - unit * 0.35} ${iy}
      Q ${ix + mid} ${iy} ${ix + mid} ${iy + unit * 0.35}
      L ${ix + mid} ${iy + mid - unit * 1.4}
      Q ${ix + mid} ${iy + mid} ${ix + mid - unit * 1.4} ${iy + mid}
      L ${ix + unit * 0.35} ${iy + mid}
      Q ${ix} ${iy + mid} ${ix} ${iy + mid - unit * 0.35}
      L ${ix} ${iy + unit * 1.4}
      Q ${ix} ${iy} ${ix + unit * 1.4} ${iy} Z`;

    const cx = x + 2 * unit;
    const cy = y + 2 * unit;
    const pathInner = `M ${cx + rIn} ${cy}
      L ${cx + inner - unit * 0.3} ${cy}
      Q ${cx + inner} ${cy} ${cx + inner} ${cy + unit * 0.3}
      L ${cx + inner} ${cy + inner - rIn}
      Q ${cx + inner} ${cy + inner} ${cx + inner - rIn} ${cy + inner}
      L ${cx + unit * 0.3} ${cy + inner}
      Q ${cx} ${cy + inner} ${cx} ${cy + inner - unit * 0.3}
      L ${cx} ${cy + rIn}
      Q ${cx} ${cy} ${cx + rIn} ${cy} Z`;

    // Use evenodd compound path so transparentBg keeps the middle ring truly transparent!
    return `
      <path d="${pathOuter} ${pathMid}" fill="${eyeColor}" fill-rule="evenodd"/>
      <path d="${pathInner}" fill="${eyeColor}"/>
    `;
  }

  const rxOuter = style === 'rounded' ? unit * 1.55 : 0;
  const rxMid = style === 'rounded' ? unit * 0.95 : 0;
  const rxInner = style === 'rounded' ? unit * 0.85 : 0;

  if (transparentBg) {
    // Stroke-based outer ring preserves real transparency
    return `
      <rect x="${x + unit * 0.5}" y="${y + unit * 0.5}" width="${6 * unit}" height="${6 * unit}" rx="${rxOuter}" fill="none" stroke="${eyeColor}" stroke-width="${unit}"/>
      <rect x="${x + 2 * unit}" y="${y + 2 * unit}" width="${inner}" height="${inner}" rx="${rxInner}" fill="${eyeColor}"/>
    `;
  }

  return `
    <rect x="${x}" y="${y}" width="${outer}" height="${outer}" rx="${rxOuter}" fill="${eyeColor}"/>
    <rect x="${x + unit}" y="${y + unit}" width="${mid}" height="${mid}" rx="${rxMid}" fill="${cutFill}"/>
    <rect x="${x + 2 * unit}" y="${y + 2 * unit}" width="${inner}" height="${inner}" rx="${rxInner}" fill="${eyeColor}"/>
  `;
}

function renderDataModule(x, y, unit, style, fill) {
  if (style === 'dots') {
    const r = unit * 0.44;
    return `<circle cx="${(x + unit / 2).toFixed(2)}" cy="${(y + unit / 2).toFixed(2)}" r="${r.toFixed(2)}" fill="${fill}"/>`;
  }
  if (style === 'petal') {
    const pad = unit * 0.06;
    const s = unit - pad * 2;
    const px = x + pad;
    const py = y + pad;
    const rBig = s * 0.48;
    const rSm = s * 0.14;
    return `<path d="M ${(px + rBig).toFixed(2)} ${py.toFixed(2)} L ${(px + s - rSm).toFixed(2)} ${py.toFixed(2)} Q ${(px + s).toFixed(2)} ${py.toFixed(2)} ${(px + s).toFixed(2)} ${(py + rSm).toFixed(2)} L ${(px + s).toFixed(2)} ${(py + s - rBig).toFixed(2)} Q ${(px + s).toFixed(2)} ${(py + s).toFixed(2)} ${(px + s - rBig).toFixed(2)} ${(py + s).toFixed(2)} L ${(px + rSm).toFixed(2)} ${(py + s).toFixed(2)} Q ${px.toFixed(2)} ${(py + s).toFixed(2)} ${px.toFixed(2)} ${(py + s - rSm).toFixed(2)} L ${px.toFixed(2)} ${(py + rBig).toFixed(2)} Q ${px.toFixed(2)} ${py.toFixed(2)} ${(px + rBig).toFixed(2)} ${py.toFixed(2)} Z" fill="${fill}"/>`;
  }
  if (style === 'rounded') {
    const pad = unit * 0.05;
    const s = unit - pad * 2;
    const rx = s * 0.34;
    return `<rect x="${(x + pad).toFixed(2)}" y="${(y + pad).toFixed(2)}" width="${s.toFixed(2)}" height="${s.toFixed(2)}" rx="${rx.toFixed(2)}" fill="${fill}"/>`;
  }
  // Classic crisp square (slight 0.03 overlap prevents hairline seams in PDF/Canvas)
  return `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${(unit + 0.04).toFixed(2)}" height="${(unit + 0.04).toFixed(2)}" fill="${fill}"/>`;
}

function cornerFlourishSvg(tx, ty, scaleX, scaleY, strokeColor, accentColor) {
  return `
    <g transform="translate(${tx}, ${ty}) scale(${scaleX}, ${scaleY})" fill="none" stroke="${strokeColor}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.82">
      <path d="M 4 38 C 4 18, 18 4, 38 4"/>
      <path d="M 10 24 C 4 19, 6 11, 13 11 C 16 16, 15 21, 10 24 Z" fill="${accentColor}" fill-opacity="0.35"/>
      <path d="M 24 10 C 19 4, 11 6, 11 13 C 16 16, 21 15, 24 10 Z" fill="${accentColor}" fill-opacity="0.35"/>
      <circle cx="8" cy="8" r="2.2" fill="${strokeColor}"/>
      <circle cx="33" cy="8" r="1.4" fill="${accentColor}" stroke="none"/>
      <circle cx="8" cy="33" r="1.4" fill="${accentColor}" stroke="none"/>
    </g>
  `;
}

function tinyBlossomSvg(cx, cy, strokeColor, accentColor) {
  return `
    <g transform="translate(${cx}, ${cy})" fill="none" stroke="${strokeColor}" stroke-width="1.2">
      <ellipse cx="0" cy="-5.5" rx="2.2" ry="3.8" fill="${accentColor}" fill-opacity="0.4"/>
      <ellipse cx="0" cy="5.5" rx="2.2" ry="3.8" fill="${accentColor}" fill-opacity="0.4"/>
      <ellipse cx="-5.5" cy="0" rx="3.8" ry="2.2" fill="${accentColor}" fill-opacity="0.4"/>
      <ellipse cx="5.5" cy="0" rx="3.8" ry="2.2" fill="${accentColor}" fill-opacity="0.4"/>
      <circle cx="0" cy="0" r="2.1" fill="${strokeColor}"/>
    </g>
  `;
}

export function renderBotanicalQrSvg(payload, style) {
  const hasCenter =
    (style.centerMode === 'icon' && style.iconId && style.iconId !== 'none') ||
    (style.centerMode === 'logo' && Boolean(style.logoDataUrl));

  const effectiveEc = hasCenter ? 'H' : style.ecLevel || 'M';
  const qr = generateQrMatrix(payload || 'https://atelierfloral.cl', effectiveEc);

  const unit = 10;
  const marginModules = Math.max(2, Math.min(8, Number(style.margin) || 4));
  const qrInnerPx = qr.size * unit;
  const qrTotalPx = (qr.size + marginModules * 2) * unit;

  const hasFrame = style.frameStyle && style.frameStyle !== 'none';
  const hasCaption = hasFrame && Boolean((style.frameText || '').trim());
  const hasSub = hasFrame && Boolean((style.frameSubtext || '').trim());

  const framePadX = hasFrame ? 44 : 0;
  const framePadTop = hasFrame ? (style.frameStyle === 'sello' ? 56 : 44) : 0;
  const captionSpace = hasFrame
    ? hasCaption
      ? hasSub
        ? 98
        : 76
      : 42
    : 0;

  const width = qrTotalPx + framePadX * 2;
  const height = qrTotalPx + framePadTop + captionSpace;
  const qrOffsetX = framePadX + marginModules * unit;
  const qrOffsetY = framePadTop + marginModules * unit;

  const fg = style.fg || '#633745';
  const eye = style.eye || fg;
  const bg = style.bg || '#FCF8F4';
  const accent = style.accent || eye;
  const transparentBg = Boolean(style.transparentBg);

  const fontFamily =
    style.frameFont === 'sans'
      ? "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
      : "'Cormorant Garamond', Georgia, 'Times New Roman', serif";

  // Center cutout calculation (kept safely within <=24% linear = ~5.7% area on H level)
  const centerRatio = hasCenter ? Math.max(0.16, Math.min(0.24, (style.centerSizePct || 21) / 100)) : 0;
  const cutoutModules = hasCenter ? qr.size * centerRatio : 0;
  const midMod = qr.size / 2;

  // Build QR data modules
  const moduleElements = [];
  for (let r = 0; r < qr.size; r++) {
    for (let c = 0; c < qr.size; c++) {
      if (!qr.modules[r][c]) continue;
      if (isInFinderZone(r, c, qr.size)) continue;
      if (hasCenter) {
        const dr = Math.abs(r + 0.5 - midMod);
        const dc = Math.abs(c + 0.5 - midMod);
        if (dr < cutoutModules / 2 + 0.55 && dc < cutoutModules / 2 + 0.55) continue;
      }
      const x = qrOffsetX + c * unit;
      const y = qrOffsetY + r * unit;
      moduleElements.push(renderDataModule(x, y, unit, style.dotStyle || 'rounded', fg));
    }
  }

  // Finder patterns
  const finders = [
    renderFinderEye(qrOffsetX, qrOffsetY, unit, style.eyeStyle || 'leaf', eye, bg, transparentBg),
    renderFinderEye(qrOffsetX + (qr.size - 7) * unit, qrOffsetY, unit, style.eyeStyle || 'leaf', eye, bg, transparentBg),
    renderFinderEye(qrOffsetX, qrOffsetY + (qr.size - 7) * unit, unit, style.eyeStyle || 'leaf', eye, bg, transparentBg),
  ].join('');

  // Center icon or custom logo
  let centerGraphic = '';
  if (hasCenter) {
    const cx = qrOffsetX + qrInnerPx / 2;
    const cy = qrOffsetY + qrInnerPx / 2;
    const boxSize = cutoutModules * unit;
    const badgePad = unit * 0.5;
    const rBadge = boxSize / 2 + badgePad * 0.45;

    const badgeBg = transparentBg
      ? ''
      : `<circle cx="${cx}" cy="${cy}" r="${rBadge}" fill="${bg}" stroke="${accent}" stroke-width="1.6" stroke-opacity="0.55"/>`;

    if (style.centerMode === 'logo' && style.logoDataUrl) {
      const clipId = 'qr-center-clip';
      const imgSize = boxSize * 0.88;
      centerGraphic = `
        <defs>
          <clipPath id="${clipId}">
            <rect x="${cx - imgSize / 2}" y="${cy - imgSize / 2}" width="${imgSize}" height="${imgSize}" rx="${imgSize * 0.22}"/>
          </clipPath>
        </defs>
        ${badgeBg}
        <image href="${escapeXml(style.logoDataUrl)}" x="${cx - imgSize / 2}" y="${cy - imgSize / 2}" width="${imgSize}" height="${imgSize}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clipId})"/>
      `;
    } else if (style.centerMode === 'icon') {
      const iconObj = BOTANICAL_ICONS.find((i) => i.id === style.iconId);
      if (iconObj && typeof iconObj.svgInner === 'function') {
        const iconDim = boxSize * 0.86;
        const scale = iconDim / 100;
        centerGraphic = `
          ${badgeBg}
          <g transform="translate(${(cx - iconDim / 2).toFixed(2)}, ${(cy - iconDim / 2).toFixed(2)}) scale(${scale.toFixed(4)})">
            ${iconObj.svgInner(eye, accent)}
          </g>
        `;
      }
    }
  }

  // Frame layer
  let frameBgLayer = '';
  let frameDecorLayer = '';
  let captionLayer = '';

  if (!transparentBg) {
    const outerRadius = hasFrame ? (style.frameStyle === 'sello' ? 32 : 24) : 14;
    frameBgLayer = `<rect x="0" y="0" width="${width}" height="${height}" rx="${outerRadius}" fill="${bg}"/>`;
  }

  if (hasFrame) {
    if (style.frameStyle === 'postal') {
      frameDecorLayer = `
        <rect x="14" y="14" width="${width - 28}" height="${height - 28}" rx="18" fill="none" stroke="${accent}" stroke-width="1.6" stroke-opacity="0.72"/>
        <rect x="22" y="22" width="${width - 44}" height="${height - 44}" rx="12" fill="none" stroke="${eye}" stroke-width="0.9" stroke-dasharray="4 4" stroke-opacity="0.45"/>
        ${cornerFlourishSvg(18, 18, 1, 1, eye, accent)}
        ${cornerFlourishSvg(width - 18, 18, -1, 1, eye, accent)}
        ${cornerFlourishSvg(18, height - 18, 1, -1, eye, accent)}
        ${cornerFlourishSvg(width - 18, height - 18, -1, -1, eye, accent)}
      `;
    } else if (style.frameStyle === 'herbario') {
      frameDecorLayer = `
        <rect x="14" y="14" width="${width - 28}" height="${height - 28}" rx="4" fill="none" stroke="${fg}" stroke-width="1.5" stroke-opacity="0.55"/>
        <rect x="21" y="21" width="${width - 42}" height="${height - 42}" rx="2" fill="none" stroke="${accent}" stroke-width="1" stroke-opacity="0.75"/>
        ${tinyBlossomSvg(width / 2, 21, eye, accent)}
        <line x1="${width * 0.24}" y1="${qrTotalPx + framePadTop + 8}" x2="${width * 0.76}" y2="${qrTotalPx + framePadTop + 8}" stroke="${accent}" stroke-width="1.1" stroke-opacity="0.65"/>
      `;
    } else if (style.frameStyle === 'etiqueta') {
      frameDecorLayer = `
        <rect x="16" y="16" width="${width - 32}" height="${height - 32}" rx="22" fill="none" stroke="${accent}" stroke-width="1.8" stroke-opacity="0.65"/>
        <circle cx="${width / 2}" cy="16" r="4" fill="${transparentBg ? accent : bg}" stroke="${eye}" stroke-width="1.5"/>
      `;
    } else if (style.frameStyle === 'sello') {
      const topArcY = 30;
      frameDecorLayer = `
        <path d="M 22 ${height - 22} L 22 ${width * 0.34} A ${width / 2 - 22} ${width * 0.32} 0 0 1 ${width - 22} ${width * 0.34} L ${width - 22} ${height - 22} Z" fill="none" stroke="${accent}" stroke-width="1.7" stroke-opacity="0.72"/>
        <path d="M 30 ${height - 30} L 30 ${width * 0.34} A ${width / 2 - 30} ${width * 0.30} 0 0 1 ${width - 30} ${width * 0.34} L ${width - 30} ${height - 30} Z" fill="none" stroke="${eye}" stroke-width="0.9" stroke-opacity="0.45"/>
        ${tinyBlossomSvg(width / 2, topArcY, eye, accent)}
      `;
    }

    if (hasCaption) {
      const baseTextY = qrTotalPx + framePadTop + (hasSub ? 40 : 46);
      const captionSize = Math.max(19, Math.min(27, Math.round(width * 0.058)));
      captionLayer = `
        <text x="${width / 2}" y="${baseTextY}" text-anchor="middle" fill="${fg}" font-family="${fontFamily}" font-size="${captionSize}" font-weight="600" letter-spacing="${style.frameFont === 'serif' ? '0.02em' : '0.01em'}">${escapeXml(style.frameText.trim())}</text>
        ${
          hasSub
            ? `<text x="${width / 2}" y="${baseTextY + 25}" text-anchor="middle" fill="${eye}" font-family="'Plus Jakarta Sans', -apple-system, sans-serif" font-size="11.5" font-weight="600" letter-spacing="0.16em" opacity="0.82">${escapeXml(style.frameSubtext.trim().toUpperCase())}</text>`
            : ''
        }
      `;
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Código QR botánico">
  ${frameBgLayer}
  ${frameDecorLayer}
  <g>${moduleElements.join('')}</g>
  <g>${finders}</g>
  ${centerGraphic}
  ${captionLayer}
</svg>`;

  return {
    svg,
    width,
    height,
    version: qr.version,
    ecLevel: qr.ecLevel,
    size: qr.size,
  };
}

export async function svgToPngBlob(svgString, targetWidth = 1200) {
  return new Promise((resolve, reject) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgString, 'image/svg+xml');
    const svgEl = doc.documentElement;
    const vb = (svgEl.getAttribute('viewBox') || '0 0 400 400').split(/\s+/).map(Number);
    const aspect = vb[3] / vb[2] || 1;
    const outW = Math.max(256, Math.round(targetWidth));
    const outH = Math.round(outW * aspect);

    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, outW, outH);
      URL.revokeObjectURL(url);
      canvas.toBlob(
        (pngBlob) => {
          if (pngBlob) resolve(pngBlob);
          else reject(new Error('No se pudo generar la imagen PNG.'));
        },
        'image/png',
        1.0
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Error al renderizar el QR a imagen.'));
    };
    img.src = url;
  });
}

export function buildPrintSheetHtml({ svgString, title, paper, cols, rows, showCutLines, gapMm }) {
  const isA4 = paper === 'a4';
  const pageW = isA4 ? '210mm' : '215.9mm';
  const pageH = isA4 ? '297mm' : '279.4mm';
  const total = cols * rows;
  const cells = Array.from({ length: total })
    .map(
      () => `
      <div class="cell ${showCutLines ? 'cut' : ''}">
        <div class="qr-wrap">${svgString}</div>
      </div>`
    )
    .join('');

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Hoja de Etiquetas QR — ${escapeXml(title || 'Atelier QR Floral')}</title>
  <style>
    @page { size: ${isA4 ? 'A4' : 'letter'} portrait; margin: 10mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 16px;
      background: #F4EFE9;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: #4A3540;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }
    .toolbar {
      display: flex;
      gap: 10px;
      align-items: center;
      background: #FFFDFB;
      padding: 10px 18px;
      border-radius: 999px;
      border: 1px solid #E5D6CE;
      box-shadow: 0 6px 20px rgba(74, 53, 64, 0.08);
    }
    .toolbar button {
      background: #8F4F61;
      color: #FFFDFB;
      border: none;
      padding: 8px 18px;
      border-radius: 999px;
      font-weight: 600;
      cursor: pointer;
    }
    .sheet {
      width: ${pageW};
      height: ${pageH};
      padding: 10mm;
      background: #FFFFFF;
      box-shadow: 0 12px 40px rgba(74, 53, 64, 0.14);
      display: grid;
      grid-template-columns: repeat(${cols}, minmax(0, 1fr));
      grid-template-rows: repeat(${rows}, minmax(0, 1fr));
      gap: ${gapMm}mm;
    }
    .cell {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2mm;
      overflow: hidden;
    }
    .cell.cut {
      border: 0.4mm dashed #D2BFC7;
      border-radius: 2mm;
    }
    .qr-wrap {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .qr-wrap svg {
      max-width: 100%;
      max-height: 100%;
      width: auto;
      height: auto;
      display: block;
    }
    @media print {
      body { background: #FFF; padding: 0; }
      .toolbar { display: none !important; }
      .sheet {
        width: 100%;
        height: calc(${pageH} - 20mm);
        padding: 0;
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <span>Hoja ${isA4 ? 'A4' : 'Carta'} · ${cols}×${rows} (${total} etiquetas)</span>
    <button onclick="window.print()">Imprimir / Guardar PDF</button>
  </div>
  <main class="sheet">${cells}</main>
</body>
</html>`;
}
