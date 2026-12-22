import QRCode from "qrcode";

/** QR code as inline SVG, made when the site is built. Nothing is requested from another service. */
export function QrCode({ value, label, size = 176 }: { value: string; label: string; size?: number }) {
  const { modules } = QRCode.create(value, { errorCorrectionLevel: "M" });
  const quiet = 4; // white border every scanner needs
  const side = modules.size + quiet * 2;
  let path = "";
  for (let y = 0; y < modules.size; y++)
    for (let x = 0; x < modules.size; x++) if (modules.get(y, x)) path += `M${x + quiet} ${y + quiet}h1v1h-1z`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${side} ${side}`} role="img" aria-label={label} shapeRendering="crispEdges" className="shrink-0 rounded-input bg-white">
      <path d={path} className="fill-black" />
    </svg>
  );
}
