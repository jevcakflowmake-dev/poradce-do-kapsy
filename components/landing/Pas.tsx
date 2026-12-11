/**
 * Jedoucí pás velkého textu mezi sekcemi. Čistě ozdobný – stejná sdělení
 * jsou v textu stránky, proto je pro čtečky schovaný. Pohyb je v CSS
 * (globals.css) a při omezeném pohybu pás stojí.
 */
export default function Pas({
  slova,
  zpet = false,
  tmavy = false,
}: {
  slova: readonly string[]
  zpet?: boolean
  tmavy?: boolean
}) {
  const rada = (klic: string) => (
    <div key={klic} className="flex shrink-0 items-center">
      {slova.map((s, i) => (
        <span key={`${klic}-${s}`} className="flex items-center">
          <span className={`px-6 md:px-10 ${i % 2 === 1 ? 'obrys' : ''}`}>{s}</span>
          <span className={`block size-3 md:size-4 rounded-pill ${tmavy ? 'bg-mint' : 'bg-navy'}`} />
        </span>
      ))}
    </div>
  )
  return (
    <div
      aria-hidden
      className={`pas ${zpet ? 'pas-zpet' : ''} ${tmavy ? 'bg-navy text-cream' : 'bg-mint text-navy'} py-5 md:py-7 font-display text-h2 md:text-display uppercase whitespace-nowrap select-none`}
    >
      <div className="pas-obsah">
        {rada('a')}
        {rada('b')}
      </div>
    </div>
  )
}
