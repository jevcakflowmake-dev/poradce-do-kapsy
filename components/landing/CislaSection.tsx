/**
 * Tři čísla, na kterých služba stojí. Číslo se při najetí na obrazovku
 * dopočítá (třída `pocitadlo`, globals.css); čtečka dostane hotovou větu.
 */
const CISLA = [
  { cil: 15, jednotka: 'minut', popis: 'zabere vyplnění analýzy', veta: '15 minut zabere vyplnění analýzy' },
  { cil: 48, jednotka: 'hodin', popis: 'a máte návrh na míru', veta: 'Do 48 hodin máte návrh na míru' },
  { cil: 0, jednotka: 'Kč', popis: 'za analýzu i za návrh', veta: '0 Kč za analýzu i za návrh' },
]

export default function CislaSection() {
  return (
    <section data-mereni-videno="sekce_cisla" className="bg-cream py-20 md:py-28">
      <div className="max-w-8xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20">
        <ul className="grid gap-12 text-center md:grid-cols-3 md:gap-6">
          {CISLA.map((c) => (
            <li key={c.jednotka} className="najezd">
              <p className="sr-only">{c.veta}</p>
              <p aria-hidden className="font-display text-mega text-navy leading-none tabular-nums">
                <span className="pocitadlo" style={{ '--cil': c.cil } as React.CSSProperties} />
                <span className="ml-3 text-h2 text-mint-dark">{c.jednotka}</span>
              </p>
              <p aria-hidden className="mt-3 text-lead text-slate">{c.popis}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
