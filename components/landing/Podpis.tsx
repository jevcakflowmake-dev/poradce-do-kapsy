/**
 * Jakubův podpis, který se při najetí na obrazovku dokreslí.
 *
 * Tvar je přesně jeho (public/images/podpis.png, bílé tahy na průhledném
 * pozadí, použité jako maska – barvu tak určuje `currentColor`). Kreslení
 * dělá druhá maska: dvě tlusté čáry vedené přibližně po tazích pera, které
 * se postupně odkrývají (třída `podpis-tah`, globals.css). Nemusí sedět
 * přesně, jen musí tah celý překrýt.
 *
 * Bez podpory animací řízených posunem nebo při omezeném pohybu je podpis
 * vidět rovnou celý.
 */
export default function Podpis({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1170 1006"
      role="img"
      aria-label="Podpis Jakuba Jevčáka"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <mask id="podpis-tvar" maskUnits="userSpaceOnUse" x="0" y="0" width="1170" height="1006">
          <image href="/images/podpis.png" width="1170" height="1006" />
        </mask>
        <mask id="podpis-kresleni" maskUnits="userSpaceOnUse" x="0" y="0" width="1170" height="1006">
          <g fill="none" stroke="#fff" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round">
            <path
              className="podpis-tah podpis-tah-1"
              pathLength={1}
              d="M195 285 C300 170 420 95 500 88 C525 100 524 170 522 215 C505 300 420 480 300 640 C230 720 160 775 130 772 C120 745 190 640 280 520 C400 390 560 270 720 202 C760 195 750 225 640 330 C590 380 540 430 500 467 C580 400 700 300 790 244 C760 290 660 390 622 442 C650 440 740 350 792 331 C790 370 745 420 744 452 C790 458 830 452 868 435"
            />
            <path
              className="podpis-tah podpis-tah-2"
              pathLength={1}
              d="M775 58 C710 110 665 170 662 228 C670 262 760 252 800 232 C850 208 890 185 916 180 C900 215 855 270 856 298 C900 305 990 262 1100 236 C1115 262 1060 320 960 400 C820 520 620 720 430 940"
            />
          </g>
        </mask>
      </defs>
      <g mask="url(#podpis-kresleni)">
        <rect width="1170" height="1006" fill="currentColor" mask="url(#podpis-tvar)" />
      </g>
    </svg>
  )
}
