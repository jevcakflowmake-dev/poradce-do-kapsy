import { Check } from 'lucide-react'

/**
 * Srovnání s klasickým poradenstvím po schůzkách. Schválně ne s jinými
 * poradci nebo firmami: u vázaného zástupce by srovnávání s konkurencí
 * bez podkladů bylo zavádějící. Tady jde jen o to, jak spolupráce probíhá,
 * a řádek o ceně říká poctivě, že ta je v obou případech stejná.
 *
 * TODO (Jakub): znění řádků si projdi, ať sedí s tím, jak pracuješ.
 */
const RADKY = [
  { co: 'První krok', klasicky: 'Schůzka u vás doma nebo v kanceláři', tady: 'Online analýza, asi 15 minut' },
  { co: 'Kdy', klasicky: 'V termínu, na kterém se domluvíte', tady: 'Kdykoli, i večer' },
  { co: 'Návrh', klasicky: 'Obvykle na další schůzce', tady: 'Písemně do 48 hodin, s vysvětlením' },
  { co: 'Smlouvy a přehled', klasicky: 'V šanonu a v e-mailech', tady: 'Na jednom místě v aplikaci' },
  { co: 'Dotazy', klasicky: 'Telefonem nebo na schůzce', tady: 'Chat se mnou v aplikaci' },
  { co: 'Osobní schůzka', klasicky: 'Vždy', tady: 'Když o ni budete stát' },
  { co: 'Cena pro vás', klasicky: '0 Kč, poradce platí provize', tady: 'Stejně: 0 Kč, platí mě provize' },
]

export default function SrovnaniSection() {
  return (
    <section data-mereni-videno="sekce_srovnani" className="bg-navy text-cream py-20 md:py-32 textura-navy">
      <div className="max-w-8xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20">
        <h2 className="mx-auto max-w-3xl text-center font-display text-h2 md:text-display text-cream text-balance">
          Stejné poradenství, <span className="zvyrazneni">jiná cesta</span>.
        </h2>

        <div role="table" aria-label="Klasická schůzka a Poradce do kapsy" className="mx-auto mt-12 md:mt-16 max-w-5xl">
          <div role="row" className="hidden md:grid grid-cols-[1fr_1.2fr_1.2fr] gap-4 px-6 pb-4 text-sm font-bold uppercase tracking-[0.2em]">
            <span role="columnheader" className="sr-only">Co</span>
            <span role="columnheader" className="col-start-2 text-cream/60">Klasická schůzka</span>
            <span role="columnheader" className="text-mint">Poradce do kapsy</span>
          </div>

          <div role="rowgroup" className="space-y-3">
            {RADKY.map((r) => (
              <div
                key={r.co}
                role="row"
                className="najezd grid gap-x-4 gap-y-3 rounded-card border border-cream/10 bg-navy-deep p-5 md:grid-cols-[1fr_1.2fr_1.2fr] md:items-center md:px-6"
              >
                <p role="rowheader" className="font-display text-lg text-cream">{r.co}</p>
                <p role="cell" className="text-base text-cream/60 text-pretty">
                  <span className="md:hidden block text-sm font-bold uppercase tracking-[0.15em] text-cream/60">Klasická schůzka</span>
                  {r.klasicky}
                </p>
                <p role="cell" className="flex items-start gap-2 text-base text-cream text-pretty">
                  <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
                  <span>
                    <span className="md:hidden block text-sm font-bold uppercase tracking-[0.15em] text-mint">Poradce do kapsy</span>
                    {r.tady}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-base text-cream/60 text-pretty">
          Obě cesty jsou v pořádku. Tahle je pro ty, kdo nechtějí řešit finance po schůzkách.
        </p>
      </div>
    </section>
  )
}
