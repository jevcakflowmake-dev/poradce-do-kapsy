/** Tři záruky pod hlavním tlačítkem – odpovídají na první tři obavy. */
const ZARUKY = [
  { titul: 'Zdarma a nezávazně', popis: 'Nic neplatíte a nic nepodepisujete.' },
  { titul: 'Bez schůzek', popis: 'Nikdo vám nezavolá, dokud si o to neřeknete.' },
  { titul: 'Návrh do 48 hodin', popis: 'Písemně a s vysvětlením, proč zrovna takhle.' },
]

/** Stejné na úvodní stránce i na stránkách oblastí, proto na jednom místě. */
export default function Zaruky({ className = '', naSvetlem = false }: { className?: string; naSvetlem?: boolean }) {
  return (
    <ul className={`mx-auto grid max-w-4xl gap-8 text-center sm:grid-cols-3 sm:gap-6 ${className}`}>
      {ZARUKY.map((z) => (
        <li key={z.titul}>
          <p className={`font-display text-lg ${naSvetlem ? 'text-navy' : 'text-cream'}`}>{z.titul}</p>
          <p className={`mt-1 text-base text-pretty ${naSvetlem ? 'text-slate' : 'text-cream/60'}`}>{z.popis}</p>
        </li>
      ))}
    </ul>
  )
}
