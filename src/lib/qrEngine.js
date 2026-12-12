/**
 * Pure-JS ISO/IEC 18004 QR Code Matrix Generator (Versions 1–15, UTF-8 Byte Mode, L/M/Q/H).
 * Zero external dependencies. Returns exact module matrix + finder metadata
 * for crisp botanical SVG and high-resolution Canvas rendering.
 */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(data.length + ecCount);
  res.set(data);
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

// [ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data]
const EC_TABLE = {
  1:  { L: [7,  1, 19, 0, 0], M: [10, 1, 16, 0, 0], Q: [13, 1, 13, 0, 0], H: [17, 1,  9, 0, 0] },
  2:  { L: [10, 1, 34, 0, 0], M: [16, 1, 28, 0, 0], Q: [22, 1, 22, 0, 0], H: [28, 1, 16, 0, 0] },
  3:  { L: [15, 1, 55, 0, 0], M: [26, 1, 44, 0, 0], Q: [18, 2, 17, 0, 0], H: [22, 2, 13, 0, 0] },
  4:  { L: [20, 1, 80, 0, 0], M: [18, 2, 32, 0, 0], Q: [26, 2, 24, 0, 0], H: [16, 4,  9, 0, 0] },
  5:  { L: [26, 1,108, 0, 0], M: [24, 2, 43, 0, 0], Q: [18, 2, 15, 2,16], H: [22, 2, 11, 2,12] },
  6:  { L: [18, 2, 68, 0, 0], M: [16, 4, 27, 0, 0], Q: [24, 4, 19, 0, 0], H: [28, 4, 15, 0, 0] },
  7:  { L: [20, 2, 78, 0, 0], M: [18, 4, 31, 0, 0], Q: [18, 2, 14, 4,15], H: [26, 4, 13, 1,14] },
  8:  { L: [24, 2, 97, 0, 0], M: [22, 2, 38, 2,39], Q: [22, 4, 18, 2,19], H: [26, 4, 14, 2,15] },
  9:  { L: [30, 2,116, 0, 0], M: [22, 3, 36, 2,37], Q: [20, 4, 16, 4,17], H: [24, 4, 12, 4,13] },
  10: { L: [18, 2, 68, 2,69], M: [26, 4, 43, 1,44], Q: [24, 6, 19, 2,20], H: [28, 6, 15, 2,16] },
  11: { L: [20, 4, 81, 0, 0], M: [30, 1, 50, 4,51], Q: [28, 4, 22, 4,23], H: [24, 3, 12, 8,13] },
  12: { L: [24, 2, 92, 2,93], M: [22, 6, 36, 2,37], Q: [26, 4, 20, 6,21], H: [28, 7, 14, 4,15] },
  13: { L: [26, 4,107, 0, 0], M: [22, 8, 37, 1,38], Q: [24, 8, 20, 4,21], H: [22,12, 11, 4,12] },
  14: { L: [30, 3,115, 1,116],M: [24, 4, 40, 5,41], Q: [20,11, 16, 5,17], H: [24,11, 12, 5,13] },
  15: { L: [22, 5, 87, 1,88], M: [24, 5, 41, 5,42], Q: [30, 5, 24, 7,25], H: [24,11, 12, 7,13] },
  16: { L: [24, 5, 98, 1,99], M: [28, 7, 45, 3,46], Q: [24,15, 19, 2,20], H: [30, 3, 15,13,16] },
  17: { L: [28, 1,107, 5,108],M: [28,10, 46, 1,47], Q: [28, 1, 22,15,23], H: [28, 2, 14,17,15] },
  18: { L: [30, 5,120, 1,121],M: [26, 9, 43, 4,44], Q: [28,17, 22, 1,23], H: [28, 2, 14,19,15] },
  19: { L: [28, 3,113, 4,114],M: [26, 3, 44,11,45], Q: [26,17, 21, 4,22], H: [26, 9, 13,16,14] },
  20: { L: [28, 3,107, 5,108],M: [26, 3, 41,13,42], Q: [30,15, 24, 5,25], H: [28,15, 15,10,16] },
};

const ALIGN_POS = {
  1: [],
  2: [6, 18],
  3: [6, 22],
  4: [6, 26],
  5: [6, 30],
  6: [6, 34],
  7: [6, 22, 38],
  8: [6, 24, 42],
  9: [6, 26, 46],
  10: [6, 28, 50],
  11: [6, 30, 54],
  12: [6, 32, 58],
  13: [6, 34, 62],
  14: [6, 26, 46, 66],
  15: [6, 26, 48, 70],
  16: [6, 26, 50, 74],
  17: [6, 30, 54, 78],
  18: [6, 30, 56, 82],
  19: [6, 30, 58, 86],
  20: [6, 34, 62, 90],
};

const EC_FORMAT_BITS = { L: 1, M: 0, Q: 3, H: 2 };

function encodeUtf8(str) {
  return new TextEncoder().encode(str);
}

function getTotalDataCodewords(version, ecLevel) {
  const [, g1b, g1d, g2b, g2d] = EC_TABLE[version][ecLevel];
  return g1b * g1d + g2b * g2d;
}

function chooseVersion(byteLen, ecLevel) {
  for (let v = 1; v <= 20; v++) {
    const totalDataBytes = getTotalDataCodewords(v, ecLevel);
    const charCountBits = v <= 9 ? 8 : 16;
    const neededBits = 4 + charCountBits + byteLen * 8;
    if (neededBits <= totalDataBytes * 8) return v;
  }
  throw new Error('El texto supera el límite recomendado para un QR legible (acorta un poco el texto).');
}

function buildCodewords(bytes, version, ecLevel) {
  const [ecPerBlock, g1b, g1d, g2b, g2d] = EC_TABLE[version][ecLevel];
  const totalDataBytes = g1b * g1d + g2b * g2d;
  const charCountBits = version <= 9 ? 8 : 16;

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };

  pushBits(0b0100, 4);
  pushBits(bytes.length, charCountBits);
  for (const b of bytes) pushBits(b, 8);

  const maxBits = totalDataBytes * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  for (let i = 0; i < termLen; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    dataBytes.push(byte);
  }
  const padPattern = [0xec, 0x11];
  let p = 0;
  while (dataBytes.length < totalDataBytes) {
    dataBytes.push(padPattern[p++ & 1]);
  }

  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let i = 0; i < g1b; i++) {
    const blk = Uint8Array.from(dataBytes.slice(offset, offset + g1d));
    offset += g1d;
    dataBlocks.push(blk);
    ecBlocks.push(rsEncode(blk, ecPerBlock));
  }
  for (let i = 0; i < g2b; i++) {
    const blk = Uint8Array.from(dataBytes.slice(offset, offset + g2d));
    offset += g2d;
    dataBlocks.push(blk);
    ecBlocks.push(rsEncode(blk, ecPerBlock));
  }

  const result = [];
  const maxDataLen = Math.max(g1d, g2d);
  for (let i = 0; i < maxDataLen; i++) {
    for (const blk of dataBlocks) {
      if (i < blk.length) result.push(blk[i]);
    }
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (const blk of ecBlocks) {
      result.push(blk[i]);
    }
  }
  return result;
}

function createFunctionMatrix(version) {
  const size = version * 4 + 17;
  const modules = Array.from({ length: size }, () => new Uint8Array(size));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

  const setFunc = (r, c, dark) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    modules[r][c] = dark ? 1 : 0;
    isFunc[r][c] = 1;
  };

  const drawFinder = (top, left) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = top + r;
        const cc = left + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setFunc(rr, cc, inOuter && (isBorder || isCenter));
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  const pos = ALIGN_POS[version];
  for (let i = 0; i < pos.length; i++) {
    for (let j = 0; j < pos.length; j++) {
      const r = pos[i];
      const c = pos[j];
      if (isFunc[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          setFunc(r + dr, c + dc, dist !== 1);
        }
      }
    }
  }

  for (let i = 8; i < size - 8; i++) {
    if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
    if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
  }

  setFunc(size - 8, 8, true);

  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      isFunc[8][i] = 1;
      isFunc[i][8] = 1;
    }
  }
  for (let i = 0; i < 8; i++) isFunc[8][size - 1 - i] = 1;
  for (let i = 0; i < 7; i++) isFunc[size - 1 - i][8] = 1;

  if (version >= 7) {
    let rem = version;
    for (let i = 0; i < 12; i++) {
      rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    }
    const vBits = (version << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = ((vBits >>> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setFunc(b, a, bit);
      setFunc(a, b, bit);
    }
  }

  return { size, modules, isFunc };
}

function placeData(modules, isFunc, codewords) {
  const size = modules.length;
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  let upward = true;

  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      const r = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (!isFunc[r][c]) {
          let dark = 0;
          if (bitIdx < totalBits) {
            dark = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          modules[r][c] = dark;
        }
      }
    }
    upward = !upward;
  }
}

function getFormatBits(ecLevel, mask) {
  const data = (EC_FORMAT_BITS[ecLevel] << 3) | mask;
  let rem = data;
  for (let i = 0; i < 10; i++) {
    rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function writeFormatInfo(modules, ecLevel, mask) {
  const size = modules.length;
  const bits = getFormatBits(ecLevel, mask);

  for (let i = 0; i <= 5; i++) modules[8][i] = (bits >>> (14 - i)) & 1;
  modules[8][7] = (bits >>> 8) & 1;
  modules[8][8] = (bits >>> 7) & 1;
  modules[7][8] = (bits >>> 6) & 1;
  for (let i = 9; i < 15; i++) modules[14 - i][8] = (bits >>> (14 - i)) & 1;

  for (let i = 0; i < 7; i++) modules[size - 1 - i][8] = (bits >>> (14 - i)) & 1;
  for (let i = 7; i < 15; i++) modules[8][size - 15 + i] = (bits >>> (14 - i)) & 1;
}

function maskCondition(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return false;
  }
}

function computePenalty(modules) {
  const size = modules.length;
  let penalty = 0;

  for (let r = 0; r < size; r++) {
    let runColor = modules[r][0];
    let runLen = 1;
    for (let c = 1; c < size; c++) {
      if (modules[r][c] === runColor) runLen++;
      else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = modules[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }
  for (let c = 0; c < size; c++) {
    let runColor = modules[0][c];
    let runLen = 1;
    for (let r = 1; r < size; r++) {
      if (modules[r][c] === runColor) runLen++;
      else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = modules[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }

  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = modules[r][c];
      if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
        penalty += 3;
      }
    }
  }

  const checkPattern = (arr) => {
    let count = 0;
    for (let i = 0; i <= arr.length - 11; i++) {
      if (
        (arr[i] === 1 && arr[i+1] === 0 && arr[i+2] === 1 && arr[i+3] === 1 && arr[i+4] === 1 && arr[i+5] === 0 && arr[i+6] === 1 && arr[i+7] === 0 && arr[i+8] === 0 && arr[i+9] === 0 && arr[i+10] === 0) ||
        (arr[i] === 0 && arr[i+1] === 0 && arr[i+2] === 0 && arr[i+3] === 0 && arr[i+4] === 1 && arr[i+5] === 0 && arr[i+6] === 1 && arr[i+7] === 1 && arr[i+8] === 1 && arr[i+9] === 0 && arr[i+10] === 1)
      ) {
        count++;
      }
    }
    return count * 40;
  };
  for (let r = 0; r < size; r++) penalty += checkPattern(modules[r]);
  const col = new Uint8Array(size);
  for (let c = 0; c < size; c++) {
    for (let r = 0; r < size; r++) col[r] = modules[r][c];
    penalty += checkPattern(col);
  }

  let dark = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) dark += modules[r][c];
  }
  const pct = (dark * 100) / (size * size);
  const prev5 = Math.floor(pct / 5) * 5;
  const next5 = prev5 + 5;
  penalty += Math.min(Math.abs(prev5 - 50), Math.abs(next5 - 50)) * 2;

  return penalty;
}

export function generateQrMatrix(text, ecLevel = 'M') {
  const level = ['L', 'M', 'Q', 'H'].includes(ecLevel) ? ecLevel : 'M';
  const bytes = encodeUtf8(text || ' ');
  const version = chooseVersion(bytes.length, level);
  const codewords = buildCodewords(bytes, version, level);
  const { size, modules: baseModules, isFunc } = createFunctionMatrix(version);
  placeData(baseModules, isFunc, codewords);

  let bestMask = 0;
  let bestPenalty = Infinity;
  let bestModules = null;

  for (let mask = 0; mask < 8; mask++) {
    const candidate = baseModules.map((row) => Uint8Array.from(row));
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!isFunc[r][c] && maskCondition(mask, r, c)) {
          candidate[r][c] ^= 1;
        }
      }
    }
    writeFormatInfo(candidate, level, mask);
    const p = computePenalty(candidate);
    if (p < bestPenalty) {
      bestPenalty = p;
      bestMask = mask;
      bestModules = candidate;
    }
  }

  return {
    version,
    size,
    ecLevel: level,
    mask: bestMask,
    modules: bestModules,
  };
}

export function isInFinderZone(r, c, size) {
  const topLeft = r < 7 && c < 7;
  const topRight = r < 7 && c >= size - 7;
  const bottomLeft = r >= size - 7 && c < 7;
  return topLeft || topRight || bottomLeft;
}
