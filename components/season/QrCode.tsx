import { qrMatrix, qrPath } from "@/lib/qr";

// QR コード（2026-12-19 流入づくり F7）。紙に刷ったプリントや計画表から、スマホでページを開けるようにする。
// まわりに4マスの余白をつける（読み取りに要る）。色は白地に黒（印刷でも読めるように）。
export function QrCode({ url, size = 96, className, label }: { url: string; size?: number; className?: string; label?: string }) {
  const m = qrMatrix(url);
  if (!m) return null;
  const n = m.length + 8;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`-4 -4 ${n} ${n}`} width={size} height={size} role="img" aria-label={label ?? `QRコード：${url}`} className={className} shapeRendering="crispEdges">
      <rect x={-4} y={-4} width={n} height={n} fill="#fff" />
      <path d={qrPath(m)} fill="#000" />
    </svg>
  );
}
