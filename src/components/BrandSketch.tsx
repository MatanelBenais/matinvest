/** Decorative financial chart with a motion-safe, hand-drawn entrance. */
const BrandSketch = () => (
  <svg viewBox="0 0 520 360" className="brand-sketch" fill="none" aria-hidden="true" data-testid="rising-chart">
    <defs>
      <linearGradient id="chartGoldFill" gradientUnits="userSpaceOnUse" x1="0" y1="45" x2="0" y2="340">
        <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity=".38" />
        <stop offset="55%" stopColor="hsl(var(--accent))" stopOpacity=".16" />
        <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g stroke="hsl(var(--primary))" strokeLinecap="round" strokeLinejoin="round">
      <path className="chart-fill" d="M20 290L88 256L153 267L218 197L283 212L350 128L414 145L494 45L494 340L20 340Z" fill="url(#chartGoldFill)" stroke="none" />
      <path className="chart-line" pathLength="1" d="M20 293L88 259L153 270L218 200L283 215L350 131L414 148L494 48" stroke="hsl(var(--accent))" strokeOpacity=".55" strokeWidth="7" />
      <path className="chart-line" data-testid="chart-line" pathLength="1" d="M20 290L88 256L153 267L218 197L283 212L350 128L414 145L494 45" strokeWidth="3" />
      <path className="chart-arrow" d="M470 52L499 38L491 69L486 53Z" fill="hsl(var(--primary))" strokeWidth="1.5" />
      {[[20, 290], [88, 256], [153, 267], [218, 197], [283, 212], [350, 128], [414, 145]].map(([cx, cy]) => (
        <circle className="chart-node" key={cx} cx={cx} cy={cy} r="5" fill="hsl(var(--background))" strokeWidth="2" />
      ))}
    </g>
  </svg>
);

export default BrandSketch;
