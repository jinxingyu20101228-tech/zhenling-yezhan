// 二维码：字节模式，纠错等级 M，版本 1–6（最多 106 字节），不依赖任何外部服务
const qrMatrix = text => {
  const bytes = [...new TextEncoder().encode(text)];
  // [每块纠错码字, 块数, 每块数据码字]
  const SPEC = [null, [10, 1, 16], [16, 1, 28], [26, 1, 44], [18, 2, 32], [24, 2, 43], [16, 4, 27]];
  let ver = 1;
  while (ver <= 6 && bytes.length + 2 > SPEC[ver][1] * SPEC[ver][2]) ver++;
  if (ver > 6) return null;
  const [EC, NB, ND] = SPEC[ver], N = 17 + ver * 4;

  // 数据码字
  const bits = [];
  const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push(v >> i & 1); };
  put(4, 4); put(bytes.length, 8);
  bytes.forEach(b => put(b, 8));
  const cap = NB * ND * 8;
  put(0, Math.min(4, cap - bits.length));
  while (bits.length % 8) bits.push(0);
  for (let i = 0; bits.length < cap; i++) put(i % 2 ? 17 : 236, 8);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));

  // GF(256) 里德-所罗门
  const EXP = [], LOG = [];
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x > 255) x ^= 285; }
  const mul = (a, b) => a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0;
  let gen = [1];
  for (let i = 0; i < EC; i++) {
    const g = Array(gen.length + 1).fill(0);
    gen.forEach((c, j) => { g[j] ^= c; g[j + 1] ^= mul(c, EXP[i]); });
    gen = g;
  }
  const blocks = [];
  for (let b = 0; b < NB; b++) {
    const d = data.slice(b * ND, b * ND + ND), r = d.concat(Array(EC).fill(0));
    for (let i = 0; i < ND; i++) { const f = r[i]; if (f) gen.forEach((c, j) => { r[i + j] ^= mul(c, f); }); }
    blocks.push([d, r.slice(ND)]);
  }
  const out = [];
  for (let i = 0; i < ND; i++) for (const b of blocks) out.push(b[0][i]);
  for (let i = 0; i < EC; i++) for (const b of blocks) out.push(b[1][i]);

  // 固定图形
  const m = Array.from({ length: N }, () => Array(N).fill(0)), fix = Array.from({ length: N }, () => Array(N).fill(false));
  const set = (r, c, v) => { if (r >= 0 && c >= 0 && r < N && c < N) { m[r][c] = v ? 1 : 0; fix[r][c] = true; } };
  for (const [R, C] of [[0, 0], [0, N - 7], [N - 7, 0]])
    for (let r = -1; r < 8; r++) for (let c = -1; c < 8; c++) {
      const e = Math.max(Math.abs(r - 3), Math.abs(c - 3));
      set(R + r, C + c, e !== 2 && e < 4);
    }
  for (let i = 8; i < N - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  if (ver > 1) for (let r = -2; r < 3; r++) for (let c = -2; c < 3; c++) set(N - 7 + r, N - 7 + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
  const format = mask => {
    const d = mask; // 等级 M 的两位是 00
    let v = d << 10;
    for (let i = 14; i >= 10; i--) if (v >> i & 1) v ^= 1335 << (i - 10);
    const f = ((d << 10) | v) ^ 21522, bit = i => f >> i & 1;
    for (let i = 0; i < 6; i++) set(i, 8, bit(i));
    set(7, 8, bit(6)); set(8, 8, bit(7)); set(8, 7, bit(8));
    for (let i = 9; i < 15; i++) set(8, 14 - i, bit(i));
    for (let i = 0; i < 8; i++) set(8, N - 1 - i, bit(i));
    for (let i = 8; i < 15; i++) set(N - 15 + i, 8, bit(i));
    set(N - 8, 8, 1);
  };
  format(0);

  // 之字形填入数据
  const seq = out.flatMap(b => [7, 6, 5, 4, 3, 2, 1, 0].map(i => b >> i & 1));
  let k = 0, up = true;
  for (let c = N - 1; c > 0; c -= 2) {
    if (c === 6) c--;
    for (let i = 0; i < N; i++) {
      const r = up ? N - 1 - i : i;
      for (const x of [c, c - 1]) if (!fix[r][x]) m[r][x] = seq[k++] || 0;
    }
    up = !up;
  }

  // 选罚分最低的掩码
  const MASK = [(r, c) => (r + c) % 2, r => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => ((r >> 1) + (c / 3 | 0)) % 2, (r, c) => r * c % 2 + r * c % 3, (r, c) => (r * c % 2 + r * c % 3) % 2, (r, c) => ((r + c) % 2 + r * c % 3) % 2];
  const flip = i => { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!fix[r][c] && MASK[i](r, c) === 0) m[r][c] ^= 1; };
  const score = () => {
    let s = 0, dark = 0;
    for (const at of [(a, b) => m[a][b], (a, b) => m[b][a]]) for (let a = 0; a < N; a++) {
      let run = 1, line = '';
      for (let b = 0; b < N; b++) {
        line += at(a, b);
        if (b && at(a, b) === at(a, b - 1)) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else run = 1;
      }
      for (const p of ['10111010000', '00001011101']) for (let i = line.indexOf(p); i >= 0; i = line.indexOf(p, i + 1)) s += 40;
    }
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      dark += m[r][c];
      if (r && c && m[r][c] === m[r - 1][c] && m[r][c] === m[r][c - 1] && m[r][c] === m[r - 1][c - 1]) s += 3;
    }
    return s + Math.floor(Math.abs(dark / N / N * 20 - 10)) * 10;
  };
  let best = 0, low = Infinity;
  for (let i = 0; i < 8; i++) { flip(i); format(i); const s = score(); if (s < low) { low = s; best = i; } flip(i); }
  flip(best); format(best);
  return m;
};
// 画到画布上，四周留 4 格白边，黑白对比拉满，保证好扫
const qrCanvas = (text, px = 8) => {
  const m = qrMatrix(text);
  if (!m) return null;
  const n = m.length, c = document.createElement('canvas');
  c.width = c.height = (n + 8) * px;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = '#000';
  m.forEach((r, y) => r.forEach((v, x) => { if (v) g.fillRect((x + 4) * px, (y + 4) * px, px, px); }));
  return c;
};
