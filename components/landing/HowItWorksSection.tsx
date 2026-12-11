import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

/**
 * Tři kroky procesu na tmavých kartách. Číslo je mátové: na navy má
 * kontrast 5,6:1, jantar zůstává vyhrazený pro „0 Kč“ v ceníku.
 */
const KROKY = [
  {
    titul: 'Vyplníte online analýzu.',
    popis: 'Patnáct minut, kdykoliv, i večer po uložení dětí.',
  },
  {
    titul: 'Připravím návrh na míru.',
    popis: 'Do 48 hodin, s vysvětlením, proč zrovna takhle.',
  },
  {
    titul: 'Vše máte v aplikaci.',
    popis: 'Smlouvy, přehled i chat se mnou. Bez šanonu.',
  },
]

export default function HowItWorksSection() {
  return (
    <section id="jak-to-funguje" data-mereni-videno="sekce_jak_to_funguje" className="bg-cream pb-20 md:pb-32 scroll-mt-28">
      <div className="max-w-8xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20">
        <h2 className="mx-auto max-w-3xl text-center font-display text-h2 md:text-display text-navy text-balance">
          Tři kroky. Žádná schůzka.
        </h2>

        <ol className="mt-12 md:mt-16 grid gap-5 md:grid-cols-3">
          {KROKY.map((krok, i) => (
            <li key={krok.titul} className="najezd rounded-card bg-navy textura-navy p-8 md:p-10">
              <span aria-hidden className="block font-display text-display text-mint leading-none">
                {i + 1}
              </span>
              <h3 className="font-display text-h3 text-cream mt-8">{krok.titul}</h3>
              <p className="text-base text-cream/70 mt-2 text-pretty">{krok.popis}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <Link href="/analyza" data-mereni-klik="klik_kroky_analyza" className={buttonVariants({ size: 'lg' })}>
            Začít prvním krokem
          </Link>
        </div>
      </div>
    </section>
  )
}
