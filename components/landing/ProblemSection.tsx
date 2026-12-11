/**
 * Tři věty, ve kterých se má člověk poznat. Bez karet a bez ikon — velká
 * sazba na střed, oddělená vlasovou linkou.
 */
const OTAZKY = [
  'Máte tři pojistky a nevíte, co která kryje.',
  'Na schůzku s poradcem nemáte čas ani chuť.',
  'Peníze leží na účtu a inflace je ujídá.',
]

export default function ProblemSection() {
  return (
    <section data-mereni-videno="sekce_poznavate_se" className="bg-cream py-20 md:py-32">
      <div className="max-w-8xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-slate">Poznáváte se?</h2>
          <ul className="mt-8 divide-y divide-line">
            {OTAZKY.map((text) => (
              <li key={text} className="najezd py-6 md:py-8">
                <p className="font-display text-h2 text-navy text-balance">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
