/** Decorative financial chart with a motion-safe, hand-drawn entrance. */
const BrandSketch = () => (
  <svg viewBox="0 0 520 430" className="brand-sketch" fill="none" aria-hidden="true" data-testid="rising-chart">
    <defs>
      <pattern id="sketchGrid" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M32 0H0V32" stroke="hsl(var(--secondary))" strokeWidth=".8" />
      </pattern>
      <linearGradient id="chartGoldFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity=".3" />
        <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity=".015" />
      </linearGradient>
    </defs>
    <path d="M41 55L473 40L482 347L465 344L447 352L429 347L410 355L391 349L371 358L350 352L329 361L308 354L287 363L266 357L244 366L222 359L201 369L181 362L160 370L139 364L118 374L97 368L75 376L53 369Z" fill="hsl(var(--background))" stroke="hsl(var(--secondary))" />
    <path d="M59 71L455 59L466 337L70 351Z" fill="url(#sketchGrid)" />
    <path d="M209 42L302 38L305 65L213 70Z" fill="hsl(var(--accent) / .6)" />
    <g stroke="hsl(var(--primary))" strokeLinecap="round" strokeLinejoin="round">
      <path d="M84 89L88 316L442 306" strokeWidth="1.6" />
      <path d="M81 91L85 319L440 310" strokeWidth=".6" strokeOpacity=".5" />
      <path className="chart-fill" d="M100 282L148 261L190 267L235 219L280 229L326 170L368 179L427 102L435 306L100 315Z" fill="url(#chartGoldFill)" stroke="none" />
      <path className="chart-line" data-testid="chart-line" pathLength="1" d="M100 282L148 261L190 267L235 219L280 229L326 170L368 179L427 102" stroke="hsl(var(--accent))" strokeWidth="9" />
      <path className="chart-line" pathLength="1" d="M100 280L148 259L190 265L235 217L280 227L326 168L368 177L427 100" strokeWidth="2" />
      <path className="chart-arrow" d="M406 107L434 90L423 121L421 105Z" fill="hsl(var(--accent))" strokeWidth="1.8" />
      {[[100, 280], [148, 259], [190, 265], [235, 217], [280, 227], [326, 168], [368, 177]].map(([cx, cy]) => (
        <circle className="chart-node" key={cx} cx={cx} cy={cy} r="4" fill="hsl(var(--background))" strokeWidth="1.7" />
      ))}
      <path d="M109 349L168 347M113 353L159 352M402 364L448 361" strokeWidth="1" strokeOpacity=".3" />
      <path d="M462 116L466 126L477 130L466 134L463 145L459 135L449 131L459 126Z" stroke="hsl(var(--accent))" strokeWidth="1.5" />
      <path d="M55 207L45 211M446 82L453 74M467 94L479 92M69 387L78 382" stroke="hsl(var(--accent))" strokeWidth="2" />
    </g>
  </svg>
);

export default BrandSketch;
