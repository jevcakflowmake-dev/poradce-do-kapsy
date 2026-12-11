import Image from 'next/image'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import Zaruky from '@/components/landing/Zaruky'
import { PORADCE, rokyPraxe } from '@/lib/poradce'
import { plural } from '@/lib/utils'

/** Teď – mimo komponentu, React Compiler nechce `new Date()` v renderu. */
function dnes() {
  return new Date()
}

/** Slova nadpisu; každé vyjede zvlášť (třída `slovo`, zpoždění podle pořadí). */
const NADPIS: ReadonlyArray<{ text: string; zvyraznit?: boolean }> = [
  { text: 'Finanční' },
  { text: 'poradce,' },
  { text: 'kterého\u00a0máte', zvyraznit: true },
  { text: 'v\u00a0mobilu.' },
]

/**
 * Hero má jediný úkol: dostat člověka do analýzy. Vlevo sdělení a tlačítko,
 * vpravo velká fotka poradce s plovoucími štítky z aplikace – web má tvář
 * a produkt hned na první obrazovce. Pohyb je jen v CSS (globals.css):
 * nadpis vyjede po slovech, štítky se pomalu vznášejí. Bez skriptů, takže
 * se hero vykreslí hned.
 *
 * Horní odsazení počítá s plovoucí hlavičkou, která leží přes začátek sekce.
 */
export default function HeroSection() {
  const roky = rokyPraxe(dnes())
  return (
    <section className="relative bg-surface text-navy overflow-hidden">
      {/* Animovaná vlna ve dvou modrých palety (globals.css, třída `vlna`). */}
      <div aria-hidden className="vlna" />
      <div className="relative max-w-8xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-16">
          <div className="text-center lg:text-left">
            <h1 className="font-display text-mega text-navy">
              {NADPIS.map((s, i) => (
                <span key={s.text}>
                  <span className={`slovo ${s.zvyraznit ? 'zvyrazneni' : ''}`} style={{ '--i': i } as React.CSSProperties}>
                    {s.text}
                  </span>{' '}
                </span>
              ))}
            </h1>
            <p className="mx-auto lg:mx-0 mt-8 max-w-xl text-lead text-slate text-pretty">
              Vyplníte analýzu za 15&nbsp;minut, do 48&nbsp;hodin dostanete návrh na míru. Bez schůzek, bez tlaku.
            </p>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/analyza" data-mereni-klik="klik_hero_analyza" className={buttonVariants({ size: 'lg' })}>
                Vyplnit analýzu zdarma
              </Link>
              <a
                href="#jak-to-funguje"
                data-mereni-klik="klik_hero_jak_to_funguje"
                className={buttonVariants({ variant: 'outline', size: 'lg' })}
              >
                Jak to funguje
              </a>
            </div>
          </div>

          {/* Fotka se štítky. Štítky jsou ukázka z aplikace, pro čtečky ozdoba. */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div aria-hidden className="vlna-mala" />
            <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] border border-surface bg-navy-soft shadow-card">
              {PORADCE.fotka && (
                <Image
                  src={PORADCE.fotka}
                  alt={`${PORADCE.jmeno}, finanční poradce`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 24rem, 30rem"
                  className="object-cover"
                />
              )}
              <div className="absolute inset-x-4 bottom-4 rounded-card bg-navy/90 px-5 py-4">
                <p className="font-display text-lg text-cream">{PORADCE.jmeno}</p>
                <p className="text-base text-cream/70">
                  Finanční poradce, {roky}&nbsp;{plural(roky, 'rok', 'roky', 'let')} praxe
                </p>
              </div>
            </div>

            <div aria-hidden className="vznaseni absolute -left-3 top-8 sm:-left-8 rounded-card bg-surface px-4 py-3 shadow-card text-navy">
              <p className="text-sm text-slate">Návrh hotový</p>
              <p className="font-display text-lg">do 48 hodin</p>
            </div>
            <div aria-hidden className="vznaseni vznaseni-2 absolute -right-3 top-[58%] sm:-right-8 rounded-card bg-mint px-4 py-3 shadow-card text-navy">
              <p className="text-sm font-medium">Možná úspora</p>
              <p className="font-display text-lg">1&nbsp;140&nbsp;Kč měsíčně</p>
            </div>
          </div>
        </div>

        <Zaruky naSvetlem className="mt-16 md:mt-20" />
        <p className="mt-8 text-center text-base text-slate">Štítky u fotky jsou ukázka z aplikace · Data v EU</p>
      </div>
    </section>
  )
}
