export default function Varmala() {
  return (
    <svg className="event-scene varmala-scene mx-auto h-[48px] w-full max-w-[200px] sm:h-[72px] sm:max-w-[270px]" viewBox="0 0 280 130" aria-hidden="true" focusable="false">
      <path d="M26 116h228" stroke="#fbbf24" strokeWidth="2" opacity=".65" />
      <path d="M48 116V72q92-69 184 0v44" fill="none" stroke="#fbbf24" strokeWidth="2" opacity=".7" />
      <g className="varmala-bride">
        <circle cx="96" cy="48" r="8" fill="#f3c6a5" />
        <path d="M88 57q8-6 16 0l14 45H76z" fill="#e84f7a" stroke="#fcd98a" strokeWidth="1.5" />
        <path d="M82 61q-9-5-13 4l13 17m25-18q9-5 13 4l-10 14" fill="none" stroke="#f3c6a5" strokeWidth="4" strokeLinecap="round" />
        <path d="M88 42q8-12 17 0" fill="none" stroke="#7c2d5a" strokeWidth="5" strokeLinecap="round" />
        <path d="M84 67q12 11 24 0" fill="none" stroke="#fbbf24" strokeWidth="2" />
      </g>
      <g className="varmala-groom">
        <circle cx="184" cy="48" r="8" fill="#d99b76" />
        <path d="M176 57q8-6 16 0l13 45h-42z" fill="#2563a6" stroke="#fcd98a" strokeWidth="1.5" />
        <path d="M172 61q-9-5-13 4l11 15m24-18q9-5 13 4l-12 14" fill="none" stroke="#d99b76" strokeWidth="4" strokeLinecap="round" />
        <path d="M176 42q8-11 17 0" fill="none" stroke="#4a2038" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path className="varmala-loop" d="M93 58q47 59 94 0" fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      {[104, 119, 134, 149, 164, 179].map((x, i) => <circle key={x} className="varmala-bloom" style={{ animationDelay: `${i * 120}ms` }} cx={x} cy={62 + Math.abs(141 - x) * .55} r="3.2" fill={i % 2 ? '#fb7185' : '#fff1b8'} />)}
      <path className="varmala-heart" d="M140 31c-8-8-19 4 0 18 19-14 8-26 0-18z" fill="#fb7185" />
      <circle className="varmala-glint" cx="140" cy="24" r="2.5" fill="#fff1b8" />
    </svg>
  )
}
