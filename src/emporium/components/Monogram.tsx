function Monogram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 80" aria-hidden="true" focusable="false">
      <path d="M14 2H50L62 14V66L50 78H14L2 66V14Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M17 7H47L57 17V63L47 73H17L7 63V17Z" fill="none" stroke="currentColor" strokeWidth="1" />
      <path
        d="M21 20H44V27H42L40.5 24H28V37.5H36L37 35H38.5V44.5H37L36 42.5H28V56H40.5L42 53H44V60H21V58.5L23.5 57.5V22.5L21 21.5Z"
        fill="currentColor"
      />
      <path d="M45.5 40L49.5 36L53.5 40L49.5 44Z" fill="currentColor" />
      <path d="M32 11L33.2 13.8L36 15L33.2 16.2L32 19L30.8 16.2L28 15L30.8 13.8Z" fill="currentColor" />
    </svg>
  )
}

export default Monogram
