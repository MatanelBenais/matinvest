/** Decorative, original notebook-style financial illustration. */
const BrandSketch = () => (
  <svg viewBox="0 0 520 430" className="brand-sketch" fill="none" aria-hidden="true">
    <defs>
      <pattern id="sketchGrid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" stroke="currentColor" strokeOpacity=".09" /></pattern>
      <pattern id="sketchHatch" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0" stroke="currentColor" strokeOpacity=".22" strokeWidth=".7" /></pattern>
    </defs>
    <g className="sketch-paper">
      <path d="M66 54L446 39L461 319L441 324L426 320L408 330L390 324L373 334L351 329L330 337L307 331L286 338L266 334L243 341L221 336L198 343L178 336L156 344L134 339L112 345L89 339Z" fill="hsl(var(--card))" stroke="currentColor" strokeOpacity=".22" />
      <path d="M82 68L429 55L441 306L96 323Z" fill="url(#sketchGrid)" />
      <path d="M110 91L118 287L417 276" stroke="currentColor" strokeWidth="1.7" />
      <path d="M110 95L113 288L415 280" stroke="currentColor" strokeWidth=".6" />
      <g fill="hsl(var(--primary) / .1)" stroke="currentColor" strokeWidth="1.3">
        <path d="M148 245L171 244L173 281L150 282Z"/><path d="M199 213L223 212L226 279L201 280Z"/>
        <path d="M251 192L276 191L279 277L254 278Z"/><path d="M307 152L332 151L336 275L310 276Z"/><path d="M363 108L389 107L393 273L367 274Z"/>
      </g>
      <path d="M150 246L173 245L175 281L152 282ZM252 193L278 192L281 277L256 278ZM365 109L391 108L395 273L369 274Z" fill="url(#sketchHatch)" />
      <path d="M129 229L181 213L223 224L265 174L304 184L390 86" stroke="hsl(var(--accent))" strokeWidth="13" strokeLinecap="square" strokeLinejoin="round" />
      <path d="M129 227L181 211L223 222L265 172L304 182L392 84L367 91M392 84L385 110" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M218 43L304 38L307 66L222 70Z" fill="hsl(var(--accent) / .55)" />
      <path d="M224 44L228 66M233 43L236 65M244 43L247 64M256 42L259 64M267 41L270 63M278 40L281 62M290 40L293 61" stroke="hsl(var(--card))" strokeOpacity=".25" strokeWidth="3" />
    </g>
    <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M55 351L442 352M61 355L435 356" strokeOpacity=".4" />
      <ellipse cx="365" cy="336" rx="47" ry="12" fill="hsl(var(--accent))" /><path d="M318 335V349C319 365 410 365 412 349V335" fill="hsl(var(--accent))" /><ellipse cx="365" cy="334" rx="47" ry="12" fill="hsl(var(--accent))" />
      <path d="M326 342V352M335 346V356M345 348V358M356 348V359M368 348V359M380 347V358M392 346V355M403 342V351" strokeOpacity=".6" />
      <ellipse cx="365" cy="329" rx="47" ry="12" fill="hsl(var(--accent))" /><path d="M318 321V332C320 347 409 347 412 332V321" fill="hsl(var(--accent))" /><ellipse cx="365" cy="319" rx="47" ry="12" fill="hsl(var(--accent))" /><ellipse cx="365" cy="319" rx="35" ry="7" />
      <path d="M112 339L105 294L178 291L181 338Q148 377 112 339Z" fill="hsl(var(--background))" />
      <path d="M113 301L170 300M117 307L124 339L145 350L172 335L169 307" strokeDasharray="4 5" />
      <path d="M144 309Q147 246 159 220M149 273Q124 269 117 249Q144 246 149 273ZM153 253Q174 251 182 229Q161 228 153 253ZM155 237Q135 228 139 211Q158 216 155 237Z" fill="hsl(var(--accent) / .18)" />
      <path d="M125 254L147 270M160 247L176 235M144 218L154 234" strokeWidth="1" />
      <path d="M448 123L452 135L464 139L452 144L449 157L445 145L433 140L445 136Z" stroke="hsl(var(--accent))" />
      <path d="M64 170L67 179L76 181L67 185L65 195L62 185L52 182L62 179Z" />
      <path d="M433 70L440 62M454 87L466 85M436 181L447 189M81 230L70 237M99 370L96 380" stroke="hsl(var(--accent))" strokeWidth="2.5" />
    </g>
  </svg>
);

export default BrandSketch;