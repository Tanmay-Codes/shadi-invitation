/** Soft marigold / rose petal drift — matches the Rajasthan Palace hero layer */
const PETALS = [
  { kind: 'is-rose', y: '18%', s: 1, dur: '15s', delay: '0s', drift: '0.055' },
  { kind: 'is-marigold', y: '30%', s: 0.8, dur: '18s', delay: '-4s', drift: '0.035' },
  { kind: 'is-rose', y: '42%', s: 1.2, dur: '16s', delay: '-9s', drift: '0.045' },
  { kind: 'is-blush', y: '24%', s: 0.7, dur: '21s', delay: '-13s', drift: '0.065' },
  { kind: 'is-marigold', y: '52%', s: 1, dur: '14s', delay: '-6s', drift: '0.03' },
  { kind: 'is-rose', y: '60%', s: 0.85, dur: '19s', delay: '-2s', drift: '0.04' },
  { kind: 'is-blush', y: '36%', s: 1.1, dur: '17s', delay: '-11s', drift: '0.05' },
  { kind: 'is-marigold', y: '14%', s: 0.75, dur: '20s', delay: '-15s', drift: '0.06' },
  { kind: 'is-rose', y: '48%', s: 0.7, dur: '22s', delay: '-18s', drift: '0.025' },
  { kind: 'is-blush', y: '66%', s: 0.9, dur: '16s', delay: '-7s', drift: '0.02' },
  { kind: 'is-marigold', y: '38%', s: 1.15, dur: '18.5s', delay: '-16.5s', drift: '0.0375' },
  { kind: 'is-rose', y: '28%', s: 0.95, dur: '20.5s', delay: '-10s', drift: '0.0475' },
]

export default function HeroPetals() {
  return (
    <span className="rp-petals" aria-hidden="true">
      {PETALS.map((p, i) => (
        <i
          key={i}
          className={p.kind}
          style={{
            '--y': p.y,
            '--s': p.s,
            '--dur': p.dur,
            '--delay': p.delay,
            '--drift-f': p.drift,
          }}
        />
      ))}
    </span>
  )
}
