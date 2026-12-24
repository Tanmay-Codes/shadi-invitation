function CoupleFigures() {
  return (
    <g>
      <g>
        <circle cx="124" cy="61" r="6.5" fill="#d99b76" />
        <path d="M118 59q5-10 12-4l4 4" fill="#4a2038" />
        <path d="M117 69q7-5 14 0l7 23h-28z" fill="#2563a6" stroke="#fcd98a" strokeWidth="1.5" />
        <path d="m116 74-8 12m24-12 8 10" fill="none" stroke="#d99b76" strokeWidth="3" strokeLinecap="round" />
        <path d="m116 91-2 14m13-14 3 14" stroke="#f3c6a5" strokeWidth="3" strokeLinecap="round" />
        <path d="M114 105h-5m21 0h5" stroke="#5b2941" strokeWidth="3" strokeLinecap="round" />
        <path d="m120 70 4 8 5-8" fill="#fcd98a" />
      </g>
      <g>
        <circle cx="155" cy="61" r="6.5" fill="#f3c6a5" />
        <path d="M149 60q5-10 13-4l4 8-5-3-7 1-4 5z" fill="#4a2038" />
        <path d="M148 69q7-5 14 0l10 24h-34z" fill="#e84f7a" stroke="#fcd98a" strokeWidth="1.5" />
        <path d="m149 74-8 11m23-11 8 10" fill="none" stroke="#f3c6a5" strokeWidth="3" strokeLinecap="round" />
        <path d="m148 92-4 13m13-13 5 13" stroke="#f3c6a5" strokeWidth="3" strokeLinecap="round" />
        <path d="M142 105h-5m21 0h5" stroke="#5b2941" strokeWidth="3" strokeLinecap="round" />
        <path d="M147 69q8 6 16 0M151 68q4 13 8 0" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
        <path d="M149 55q6-10 13 0l-2 4h-10z" fill="#7c2d5a" stroke="#fbbf24" strokeWidth="1.5" />
      </g>
    </g>
  )
}

export default function MandapPhere() {
  return (
    <svg className="event-scene mandap-scene mx-auto h-[52px] w-full max-w-[200px] sm:h-[80px] sm:max-w-[270px]" viewBox="0 0 280 140" aria-hidden="true" focusable="false">
      <path d="M38 122V57a102 102 0 0 1 204 0v65M53 122V59a87 87 0 0 1 174 0v63" fill="none" stroke="#fbbf24" strokeWidth="2" opacity=".8" />
      <path d="M34 58q106-62 212 0M49 66q91-53 182 0" fill="none" stroke="#fb7185" strokeWidth="2" />
      <path d="M31 122h218" stroke="#fbbf24" strokeWidth="2" />
      <g className="phere-back">
        <CoupleFigures />
      </g>
      <ellipse cx="140" cy="115" rx="34" ry="5" fill="#fbbf24" opacity=".18" />
      <path d="M110 132h60l-8-14h-44z" fill="#7c2d5a" stroke="#fbbf24" strokeWidth="2" />
      <path className="yag-flame yag-flame-one" d="M130 118q-12-17 1-28 0 10 8 12 4-13 12-18 2 17 9 23 5 10-5 17z" fill="#fb923c" />
      <path className="yag-flame yag-flame-two" d="M138 118q-5-10 2-17 1 6 5 8 4-8 7-10 2 11 6 19z" fill="#fde68a" />
      <g className="phere-front">
        <CoupleFigures />
      </g>
      <circle className="mandap-sparkle" cx="73" cy="46" r="2.5" fill="#fff1b8" />
      <circle className="mandap-sparkle mandap-sparkle-late" cx="208" cy="42" r="2.5" fill="#fff1b8" />
    </svg>
  )
}
