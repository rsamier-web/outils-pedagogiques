import React from "react";

// ---------- éléments de verrerie (SVG) ----------
// Tube à essais : x = gauche, y = haut, w = largeur, h = hauteur ; level = hauteur du liquide (0-1)
export function Tube({ x, y, w = 44, h = 190, level = .5, color = "rgba(160,200,230,.35)", children, label, lfs = 13, flip }) {
  const r = w / 2, ly = y + h - level * (h - 8);
  const clip = "tube" + Math.round(x) + "_" + Math.round(y) + (flip ? "f" : "");
  const shape = `M${x} ${y} V${y + h - r} A${r} ${r} 0 0 0 ${x + w} ${y + h - r} V${y}`;
  return <g transform={flip ? `rotate(180 ${x + w / 2} ${y + h / 2})` : undefined}>
    <defs><clipPath id={clip}><path d={shape + " Z"} /></clipPath></defs>
    <g clipPath={`url(#${clip})`}>
      {level > 0 && <rect x={x - 2} y={ly} width={w + 4} height={h} fill={color} style={{ transition: "fill .6s, y .6s" }} />}
      {children}
    </g>
    <path d={shape} fill="none" stroke="var(--muted)" strokeWidth={2} />
    <path d={`M${x - 4} ${y} H${x + w + 4}`} stroke="var(--muted)" strokeWidth={2} />
    {label && <text x={x + w / 2} y={y + h + 20} textAnchor="middle" fontSize={lfs} fontWeight={600}>{label}</text>}
  </g>;
}
// Bulles qui montent (animation CSS .bub)
export function Bubbles({ x, y, w, h, n = 10, on = true, big }) {
  if (!on) return null;
  return <g>{Array.from({ length: n }, (_, i) => { const bx = x + ((i * 37) % 100) / 100 * w; const r = (big ? 3 : 2) + (i % 3); return <circle key={i} cx={bx} cy={y + h} r={r} className="bub" style={{ animationDelay: (i * .23) % 1.6 + "s", "--rise": -h + "px" }} fill="rgba(255,255,255,.85)" stroke="rgba(120,140,160,.8)" strokeWidth={.8} />; })}</g>;
}
// Berlin (bécher) : x, y = coin haut gauche ; level 0-1
export function Berlin({ x, y, w = 150, h = 150, level = .4, color = "rgba(170,205,235,.45)", children, label, grad = true }) {
  const ly = y + h - level * h; const clip = "berlin" + Math.round(x) + "_" + Math.round(y);
  const shape = `M${x} ${y} L${x} ${y + h - 6} Q${x} ${y + h} ${x + 6} ${y + h} L${x + w - 6} ${y + h} Q${x + w} ${y + h} ${x + w} ${y + h - 6} L${x + w} ${y}`;
  return <g>
    <defs><clipPath id={clip}><path d={shape + " Z"} /></clipPath></defs>
    <g clipPath={`url(#${clip})`}>
      {level > 0 && <rect x={x} y={ly} width={w} height={h} fill={color} style={{ transition: "fill .7s, y .7s" }} />}
      {children}
    </g>
    <path d={shape} fill="none" stroke="var(--muted)" strokeWidth={2.2} />
    <path d={`M${x - 8} ${y} Q${x - 2} ${y} ${x} ${y + 6}`} fill="none" stroke="var(--muted)" strokeWidth={2.2} />
    {grad && [1, 2, 3].map(k => <line key={k} x1={x + 8} x2={x + 22} y1={y + h - k * h / 4} y2={y + h - k * h / 4} stroke="var(--muted)" strokeWidth={1} opacity={.6} />)}
    {label && <text x={x + w / 2} y={y + h + 20} textAnchor="middle" fontSize={13} fontWeight={600}>{label}</text>}
  </g>;
}
// Erlenmeyer : cx = centre, y = haut du col
export function Erlen({ cx, y, w = 150, h = 170, neck = 30, level = .3, color = "rgba(170,205,235,.45)", children, stopper, label }) {
  const nh = h * .32, bx = w / 2;
  const shape = `M${cx - neck / 2} ${y} V${y + nh} L${cx - bx} ${y + h - 8} Q${cx - bx} ${y + h} ${cx - bx + 8} ${y + h} H${cx + bx - 8} Q${cx + bx} ${y + h} ${cx + bx} ${y + h - 8} L${cx + neck / 2} ${y + nh} V${y}`;
  const clip = "erl" + Math.round(cx) + "_" + Math.round(y);
  const ly = y + h - level * (h - nh);
  return <g>
    <defs><clipPath id={clip}><path d={shape + " Z"} /></clipPath></defs>
    <g clipPath={`url(#${clip})`}>
      {level > 0 && <rect x={cx - bx} y={ly} width={w} height={h} fill={color} style={{ transition: "fill .7s, y .7s" }} />}
      {children}
    </g>
    <path d={shape} fill="none" stroke="var(--muted)" strokeWidth={2.2} />
    {stopper && <rect x={cx - neck / 2 - 3} y={y - 16} width={neck + 6} height={22} rx={3} fill="#c49a6c" stroke="#7d6b4b" />}
    {label && <text x={cx} y={y + h + 20} textAnchor="middle" fontSize={13} fontWeight={600}>{label}</text>}
  </g>;
}
// Thermomètre : x = axe, y = haut, h = hauteur ; t = température en °C (échelle −30 à 50)
export const TMIN = -30, TMAX = 50;
export function Thermo({ x, y, h = 200, t = 20, show = true, label = true, fs = 15 }) {
  const top = y + 8, bot = y + h - 22; const frac = (Math.max(TMIN, Math.min(TMAX, t)) - TMIN) / (TMAX - TMIN);
  const ty = bot - frac * (bot - top);
  const col = t <= 0 ? "#2e86c1" : "#c0392b";
  return <g>
    <rect x={x - 7} y={y} width={14} height={h - 14} rx={7} fill="var(--view)" stroke="var(--muted)" strokeWidth={1.6} />
    <circle cx={x} cy={y + h - 10} r={12} fill={col} stroke="var(--muted)" strokeWidth={1.6} />
    <rect x={x - 3} y={ty} width={6} height={bot - ty + 8} fill={col} style={{ transition: "y 1.2s ease, height 1.2s ease, fill .6s" }} />
    {[-20, 0, 20, 40].map(v => { const yy = bot - (v - TMIN) / (TMAX - TMIN) * (bot - top); return <g key={v}><line x1={x + 7} x2={x + 13} y1={yy} y2={yy} stroke="var(--muted)" /><text x={x + 16} y={yy + 4} fontSize={10} className="axis">{v}</text></g>; })}
    {show && label && <g><rect x={x - 34} y={y - 30} width={68} height={24} rx={4} fill="var(--view)" stroke={col} strokeWidth={1.6} /><text x={x} y={y - 12} textAnchor="middle" fontSize={fs} fontWeight={700} fill={col} className="nostroke" style={{ fill: col }}>{(Math.round(t * 10) / 10).toString().replace(".", ",").replace("-", "−")} °C</text></g>}
  </g>;
}
// Allumette enflammée
export function Match({ x, y, rot = -25, flame = true }) {
  return <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={0} y={0} width={54} height={4} rx={2} fill="#c49a6c" />{flame && <path d="M54 2 q12 -12 7 -21 q-2 9 -9 7 q5 -7 2 -11 q-7 7 -5 16 z" fill="#f39c12" />}</g>;
}
// Pictogramme « odeur » (on ventile avec la main)
export function Smell({ x, y }) {
  return <g fill="none" stroke="#8e44ad" strokeWidth={2} strokeLinecap="round" opacity={.85}>
    {[0, 14, 28].map(d => <path key={d} d={`M${x + d} ${y} q-6 -10 0 -20 q6 -10 0 -20`} className="waft" style={{ animationDelay: d / 30 + "s" }} />)}
  </g>;
}
