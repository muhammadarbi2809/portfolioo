/* Crystalline "MA" monogram — two intersecting faceted planes, cyan-edged. */
export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-label="Muhammad Arbi">
      <defs>
        <linearGradient id="ma-g" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path d="M4 40V8l10 16L24 8v32" stroke="url(#ma-g)" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M28 40l8-32 8 32M31 28h10" stroke="url(#ma-g)" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="14" cy="24" r="1.6" fill="#22d3ee" />
    </svg>
  );
}
