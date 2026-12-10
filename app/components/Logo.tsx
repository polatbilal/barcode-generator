/** polat.dev logo mark. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pd-fade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6ee7b7" />
          <stop offset=".55" stopColor="#34d399" stopOpacity=".25" />
          <stop offset="1" stopColor="#34d399" stopOpacity=".05" />
        </linearGradient>
        <radialGradient id="pd-glow" cx=".2" cy=".15" r=".9">
          <stop offset="0" stopColor="#34d399" stopOpacity=".28" />
          <stop offset=".7" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M18 1H46A17 17 0 0 1 63 18V48L37 63H18A17 17 0 0 1 1 46V18A17 17 0 0 1 18 1Z"
        fill="#08100d"
      />
      <path
        d="M18 1H46A17 17 0 0 1 63 18V48L37 63H18A17 17 0 0 1 1 46V18A17 17 0 0 1 18 1Z"
        fill="url(#pd-glow)"
        stroke="url(#pd-fade)"
        strokeWidth="1.4"
      />
      <path
        transform="translate(-2 -1)"
        fill="#34d399"
        fillRule="evenodd"
        d="M19 14H38A11 11 0 0 1 38 36H29V46.5L19 52.3ZM29 21H37A4 4 0 0 1 37 29H29Z"
      />
      <polygon points="63,54 63,63 47,63" fill="#34d399" />
    </svg>
  );
}
