/** Nudge Beat mark and wordmark. Do not recolour, rotate or close the gap in the frame. */
export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 64 64" width="36" height="36" aria-hidden="true">
        <g transform="translate(0 4)">
          <path
            d="M59 24 V18 a9 9 0 0 0 -9 -9 H14 a9 9 0 0 0 -9 9 V38 a9 9 0 0 0 9 9 H31"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <rect className="logo-card" x="37" y="31" width="25" height="19" rx="5.5" fill="#F0471F" />
        </g>
      </svg>
      <span>
        Nudge <b>Beat</b>
      </span>
    </span>
  );
}
