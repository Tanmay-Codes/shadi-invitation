const rings = [
  { n: 32, r: 46, rx: 2.6, ry: 8 }, { n: 24, r: 38, rx: 3, ry: 9 },
  { n: 16, r: 28, rx: 3.6, ry: 10 }, { n: 12, r: 17, rx: 3.6, ry: 8 }, { n: 8, r: 8, rx: 2.6, ry: 6 },
]
export default function Mandala({ className = '', style }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} style={style} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth=".3">
        {rings.map((g, i) => Array.from({ length: g.n }).map((_, k) => (
          <ellipse key={`${i}-${k}`} cy={-g.r} rx={g.rx} ry={g.ry} transform={`rotate(${(k * 360) / g.n + (i % 2) * 5})`} />
        )))}
        <circle r="49.5" /><circle r="48" strokeDasharray="1 1.4" /><circle r="2.4" fill="currentColor" />
      </g>
    </svg>
  )
}

// Hanging marigold garland (toran)
export function Toran({ className = '' }) {
  const n = 9
  return (
    <svg viewBox="0 0 360 120" className={className} aria-hidden>
      <path d="M0 6 Q180 46 360 6" stroke="#fbbf24" strokeWidth="2" fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const x = 20 + i * 40, y = 6 + 40 * Math.sin((Math.PI * (x / 360)))
        return (
          <g key={i} className="sway" style={{ animationDelay: `${i * 0.25}s` }}>
            <line x1={x} y1={y} x2={x} y2={y + 36} stroke="#f59e0b" strokeWidth="1.5" />
            {[0, 1, 2].map((k) => <circle key={k} cx={x} cy={y + 10 + k * 10} r="5.5" fill={['#f59e0b', '#f97316', '#fbbf24'][(i + k) % 3]} />)}
            <path d={`M${x} ${y + 44} l-7 -8 h14 z`} fill="#e11d48" />
          </g>
        )
      })}
    </svg>
  )
}
