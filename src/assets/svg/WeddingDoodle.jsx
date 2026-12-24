export default function WeddingDoodle() {
  return (
    <svg className="wedding-doodle mx-auto h-[44px] w-full max-w-[200px] sm:h-[64px] sm:max-w-[270px]" viewBox="0 0 280 120" aria-hidden="true" focusable="false">
      <path d="M37 106V66a103 103 0 0 1 206 0v40" fill="none" stroke="#fbbf24" strokeWidth="2" opacity=".8" />
      <path d="M54 106V67a86 86 0 0 1 172 0v39" fill="none" stroke="#f9a8d4" strokeWidth="1.5" opacity=".65" />
      <path d="M26 106h228M48 106V80m184 26V80" stroke="#fbbf24" strokeWidth="2" />
      <path d="M65 70q75 21 150 0" fill="none" stroke="#fbbf24" strokeWidth="2" />
      {[75, 96, 117, 140, 163, 184, 205].map((x, i) => (
        <g key={x} className="doodle-flower" style={{ animationDelay: `${i * 90}ms` }}>
          <circle cx={x} cy={70 + Math.abs(140 - x) * .12} r="3.5" fill={i % 2 ? '#fb7185' : '#fbbf24'} />
          <circle cx={x} cy={70 + Math.abs(140 - x) * .12} r="1.3" fill="#fff1b8" />
        </g>
      ))}
      <path d="M105 105V78q35-25 70 0v27" fill="#7c2d5a" stroke="#fbbf24" strokeWidth="1.5" />
      <circle cx="127" cy="70" r="9" fill="#f3c6a5" />
      <circle cx="153" cy="70" r="9" fill="#d99b76" />
      <path d="M115 105V88q12-12 24 0v17" fill="#2563a6" stroke="#fcd98a" strokeWidth="1.5" />
      <path d="M141 105V87q12-12 24 0v18" fill="#e84f7a" stroke="#fcd98a" strokeWidth="1.5" />
      <path d="M115 87q12 10 24 0m2 0q12 10 24 0" fill="none" stroke="#fbbf24" strokeWidth="2" />
      <path d="M127 61q-7-8-13 0m39 0q7-8 13 0" fill="none" stroke="#4a2038" strokeWidth="3" strokeLinecap="round" />
      <path className="doodle-petal petal-one" d="M60 40q7-9 10 0t-8 5" fill="#fb7185" />
      <path className="doodle-petal petal-two" d="M213 33q7-9 10 0t-8 5" fill="#fbbf24" />
      <path className="doodle-sparkle" d="M84 29v10m-5-5h10M194 48v8m-4-4h8" stroke="#fff1b8" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
