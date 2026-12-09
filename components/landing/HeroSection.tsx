import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import PhoneMockup from '@/components/landing/PhoneMockup'
import VizitkaPoradce from '@/components/landing/VizitkaPoradce'
import Zaruky from '@/components/landing/Zaruky'

/**
 * Hero má jediný úkol: dostat člověka do analýzy. Vše na střed: kdo za
 * službou stojí, obří nadpis se zvýrazněnou částí, jedno tlačítko, tři
 * záruky a pod nimi produkt. Bez animací a bez videa — hero se musí
 * vykreslit hned, ne až doběhne skript.
 *
 * Horní odsazení počítá s plovoucí hlavičkou, která leží přes začátek sekce.
 */
export default function HeroSection() {
  return (
    <section className="bg-navy text-cream textura-navy">
      <div className="max-w-8xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-5xl text-center">
          <VizitkaPoradce naTmavem className="justify-center text-left" />

          <h1 className="mt-10 font-display text-mega text-cream text-balance">
            Finanční poradce,{' '}
            <span className="zvyrazneni">kterého máte</span> v&nbsp;mobilu.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lead text-cream/80 text-pretty">
            Vyplníte analýzu za 15&nbsp;minut, do 48&nbsp;hodin dostanete návrh na míru. Bez schůzek, bez tlaku.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/analyza" data-mereni-klik="klik_hero_analyza" className={buttonVariants({ size: 'lg' })}>
              Vyplnit analýzu zdarma
            </Link>
            <a
              href="#jak-to-funguje"
              data-mereni-klik="klik_hero_jak_to_funguje"
              className={buttonVariants({ variant: 'onDark', size: 'lg' })}
            >
              Jak to funguje
            </a>
          </div>

          <Zaruky className="mt-14" />
        </div>

        <div className="mt-16 md:mt-20">
          <PhoneMockup />
          <p className="mt-6 text-center text-base text-cream/60">Ukázka přehledu v aplikaci · Data v EU</p>
        </div>
      </div>
    </section>
  )
}
