// 小さな QR コードの符号化（2026-12-19 流入づくり F7）。紙のプリントから単元ページへ行けるようにするためのもの。
// 外のライブラリは足さない。対応：8ビットバイトモード・誤り訂正レベル M・型番 1〜9（180バイトまで。URL には十分）。
// 仕様は JIS X 0510（ISO/IEC 18004）。手元で、できた画像を別のデコーダ（OpenCV・jsQR）で読んで確かめてある。

/** 型番ごとの [誤り訂正コード語の数（1ブロック）, [ブロック数, データコード語の数][]]（レベル M） */
const BLOCKS: [number, [number, number][]][] = [
  [10, [[1, 16]]],
  [16, [[1, 28]]],
  [26, [[1, 44]]],
  [18, [[2, 32]]],
  [24, [[2, 43]]],
  [16, [[4, 27]]],
  [18, [[4, 31]]],
  [22, [[2, 38], [2, 39]]],
  [22, [[3, 36], [2, 37]]],
];
const ALIGN: number[][] = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46]];

// GF(256)（原始多項式 x^8+x^4+x^3+x^2+1）
const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
{
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
}
const mul = (a: number, b: number) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

function rsRemainder(data: number[], ecLen: number): number[] {
  // 生成多項式 (x - a^0)(x - a^1)…(x - a^(ecLen-1))
  const gen = new Array<number>(ecLen).fill(0);
  gen[ecLen - 1] = 1;
  let root = 1;
  for (let i = 0; i < ecLen; i++) {
    for (let j = 0; j < ecLen; j++) {
      gen[j] = mul(gen[j], root);
      if (j + 1 < ecLen) gen[j] ^= gen[j + 1];
    }
    root = mul(root, 2);
  }
  const rem = new Array<number>(ecLen).fill(0);
  for (const b of data) {
    const f = b ^ (rem.shift() as number);
    rem.push(0);
    for (let i = 0; i < ecLen; i++) rem[i] ^= mul(gen[i], f);
  }
  return rem;
}

/** 文字列（URL など）を QR コードにする。true が黒。入りきらないときは null。 */
export function qrMatrix(text: string): boolean[][] | null {
  const bytes = [...new TextEncoder().encode(text)];
  let ver = 0;
  for (let v = 1; v <= BLOCKS.length; v++) {
    const cap = BLOCKS[v - 1][1].reduce((a, [n, d]) => a + n * d, 0);
    if (bytes.length + 2 <= cap) {
      ver = v;
      break;
    }
  }
  if (!ver) return null;
  const [ecLen, groups] = BLOCKS[ver - 1];
  const dataLen = groups.reduce((a, [n, d]) => a + n * d, 0);

  // データのビット列：モード(0100)・文字数(8ビット)・データ・終端・うめ草
  const bits: number[] = [];
  const push = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  push(4, 4);
  push(bytes.length, 8);
  for (const b of bytes) push(b, 8);
  push(0, Math.min(4, dataLen * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
  for (let pad = 0xec; data.length < dataLen; pad ^= 0xec ^ 0x11) data.push(pad);

  // ブロックに分けて誤り訂正をつけ、交互に並べる
  const blocks: number[][] = [];
  const ecs: number[][] = [];
  let k = 0;
  for (const [n, d] of groups)
    for (let i = 0; i < n; i++) {
      const blk = data.slice(k, k + d);
      k += d;
      blocks.push(blk);
      ecs.push(rsRemainder(blk, ecLen));
    }
  const all: number[] = [];
  const maxD = Math.max(...blocks.map((b) => b.length));
  for (let i = 0; i < maxD; i++) for (const b of blocks) if (i < b.length) all.push(b[i]);
  for (let i = 0; i < ecLen; i++) for (const e of ecs) all.push(e[i]);

  const size = ver * 4 + 17;
  const m: boolean[][] = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const fn: boolean[][] = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const set = (x: number, y: number, dark: boolean) => {
    m[y][x] = dark;
    fn[y][x] = true;
  };
  // タイミング
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  // 位置検出（3すみ）と分離
  const finder = (cx: number, cy: number) => {
    for (let dy = -4; dy <= 4; dy++)
      for (let dx = -4; dx <= 4; dx++) {
        const x = cx + dx;
        const y = cy + dy;
        if (x < 0 || x >= size || y < 0 || y >= size) continue;
        const d = Math.max(Math.abs(dx), Math.abs(dy));
        set(x, y, d !== 2 && d !== 4);
      }
  };
  finder(3, 3);
  finder(size - 4, 3);
  finder(3, size - 4);
  // 位置合わせ
  const al = ALIGN[ver - 1];
  for (const ay of al)
    for (const ax of al) {
      if ((ax === 6 && ay === 6) || (ax === 6 && ay === size - 7) || (ax === size - 7 && ay === 6)) continue;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
  // 形式情報（マスクを決めたあとで上書きする。先に場所を取っておく）
  const drawFormat = (mask: number) => {
    const d = (0 << 3) | mask; // レベル M = 00
    let rem = d;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    const f = ((d << 10) | rem) ^ 0x5412;
    const bit = (i: number) => ((f >>> i) & 1) !== 0;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6));
    set(8, 8, bit(7));
    set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
    set(8, size - 8, true);
  };
  drawFormat(0);
  // 型番情報（7以上）
  if (ver >= 7) {
    let rem = ver;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    const v = (ver << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const dark = ((v >>> i) & 1) !== 0;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      set(a, b, dark);
      set(b, a, dark);
    }
  }
  // データをジグザグに置く
  let i = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++)
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vert : vert;
        if (!fn[y][x] && i < all.length * 8) {
          m[y][x] = ((all[i >>> 3] >>> (7 - (i & 7))) & 1) !== 0;
          i++;
        }
      }
  }
  // マスク：8通りためして、失点の少ないものを使う
  const maskFn: ((x: number, y: number) => boolean)[] = [
    (x, y) => (x + y) % 2 === 0,
    (_x, y) => y % 2 === 0,
    (x) => x % 3 === 0,
    (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
    (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
    (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
    (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
  ];
  const apply = (mask: number) => {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && maskFn[mask](x, y)) m[y][x] = !m[y][x];
  };
  const penalty = () => {
    let p = 0;
    for (let y = 0; y < size; y++) {
      let runX = 1;
      let runY = 1;
      for (let x = 1; x < size; x++) {
        if (m[y][x] === m[y][x - 1]) runX++;
        else {
          if (runX >= 5) p += runX - 2;
          runX = 1;
        }
        if (m[x][y] === m[x - 1][y]) runY++;
        else {
          if (runY >= 5) p += runY - 2;
          runY = 1;
        }
      }
      if (runX >= 5) p += runX - 2;
      if (runY >= 5) p += runY - 2;
    }
    for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
    let dark = 0;
    for (const row of m) for (const c of row) if (c) dark++;
    p += Math.floor(Math.abs((dark * 20) / (size * size) - 10)) * 10;
    return p;
  };
  let best = 0;
  let bestP = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    apply(mask);
    drawFormat(mask);
    const p = penalty();
    if (p < bestP) {
      bestP = p;
      best = mask;
    }
    apply(mask); // もどす
  }
  apply(best);
  drawFormat(best);
  return m;
}

/** SVG の path（1マス＝1。まわりの余白は入れない） */
export function qrPath(m: boolean[][]): string {
  let d = "";
  for (let y = 0; y < m.length; y++) for (let x = 0; x < m.length; x++) if (m[y][x]) d += `M${x} ${y}h1v1h-1z`;
  return d;
}
