import { getImageProps } from 'next/image'
import VizitkaPoradce from '@/components/landing/VizitkaPoradce'
import Zaruky from '@/components/landing/Zaruky'
import Pas from '@/components/landing/Pas'
import CislaSection from '@/components/landing/CislaSection'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import SiteHeader from '@/components/landing/SiteHeader'
import SiteFooter from '@/components/landing/SiteFooter'
import CtaSection from '@/components/landing/CtaSection'
import FaqSeznam, { type Dotaz } from '@/components/landing/FaqSeznam'
import { TEMATA, type CestaTematu } from '@/lib/temata'

type Karta = { titul: string; popis: string }

export type ObsahTematu = {
  cesta: CestaTematu
  h1: string
  perex: string
  /** Název kliknutí na hlavní tlačítko v Google Analytics, např. klik_hypoteka_analyza. */
  udalostCta: string
  /**
   * Fotka do pravé části tmavého úvodu, soubor v public/images/temata.
   * `pozice` je CSS object-position – kam v záběru leží to podstatné, když se
   * fotka ořízne (výchozí je střed).
   */
  fotka?: { src: string; pozice?: string }
  uvod: {
    nadpis: string
    odstavce: readonly string[]
    /** Drobná poznámka pod textem, např. upozornění na riziko investic. */
    poznamka?: string
    /**
     * Věta zakončená odkazem na příbuznou oblast (hypotéka ↔ pojištění majetku,
     * životní pojištění ↔ zajištění dětí). Tečku za odkaz doplní stránka.
     */
    souvisi?: { veta: string; cesta: CestaTematu; odkaz: string }
  }
  situace: { nadpis: string; karty: readonly Karta[] }
  /** Tři kroky. Lhůty 15 minut a 48 hodin jsou slib celého webu, neměnit. */
  postup: readonly Karta[]
  proc: { nadpis: string; perex: string; karty: readonly Karta[] }
  dotazy: readonly Dotaz[]
}

const OBAL = 'max-w-8xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20'

/** Průhledný obrázek 1×1 – na mobilu ho <img> dostane místo fotky, aby nic nestahoval. */
const PRAZDNY_OBRAZEK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

/**
 * Fotka přes celý tmavý úvod, silně ztlumená (20 %), takže působí jako
 * pozadí a text na středu zůstává čitelný. Dřív byla jen v pravé půlce
 * s průhlednou maskou – to šlo, dokud byl text vlevo.
 *
 * Jen od `lg`. Proto <picture> s podmínkou na šířku – menší obrazovka fotku
 * vůbec nestáhne, což samotné skrytí přes CSS nezaručí. Je to dekorace,
 * proto prázdný alt.
 */
function FotkaVUvodu({ src, pozice = 'center' }: { src: string; pozice?: string }) {
  const { props } = getImageProps({ src, alt: '', fill: true, sizes: '100vw' })

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden lg:block"
    >
      <picture>
        <source media="(min-width: 1024px)" srcSet={props.srcSet} sizes={props.sizes} />
        <img
          alt=""
          src={PRAZDNY_OBRAZEK}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          style={{ objectPosition: pozice }}
        />
      </picture>
    </div>
  )
}

/**
 * Vstupní stránka jedné oblasti (hypotéka, pojištění, spoření a investice).
 * Sekce kopírují úvodní stránku – tmavý úvod, karty, kroky, pilíře, dotazy –
 * a všechny tři stránky sdílejí tuhle kostru, aby se sazba nerozešla.
 *
 * Cíl je stejný jako na úvodní stránce: analýza na /analyza.
 */
export default function TemaStranka({ obsah }: { obsah: ObsahTematu }) {
  const dalsi = TEMATA.filter((t) => t.cesta !== obsah.cesta)
  const souvisi = obsah.uvod.souvisi

  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader naUvod plovouci />

      <main>
        <section className="relative overflow-hidden bg-navy text-cream textura-navy">
          {obsah.fotka && <FotkaVUvodu src={obsah.fotka.src} pozice={obsah.fotka.pozice} />}
          {/* Horní odsazení počítá s plovoucí hlavičkou, která leží přes začátek sekce. */}
          <div className={`relative ${OBAL} pt-32 pb-16 md:pt-40 md:pb-24`}>
            <div className="mx-auto max-w-5xl text-center">
              <VizitkaPoradce naTmavem popis="Analýzu čtu a návrh připravuji osobně." className="justify-center text-left" />
              <h1 className="mt-10 font-display text-h2 md:text-display text-cream text-balance">
                {/* Slova vyjedou jedno po druhém (třída `slovo`, globals.css). */}
                {obsah.h1.split(' ').map((slovo, i) => (
                  <span key={`${slovo}-${i}`}>
                    <span className="slovo" style={{ '--i': i } as React.CSSProperties}>
                      {slovo}
                    </span>{' '}
                  </span>
                ))}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lead text-cream/80 text-pretty">{obsah.perex}</p>
              <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <Link href={`/analyza?oblast=${obsah.cesta.slice(1)}`} data-mereni-klik={obsah.udalostCta} className={buttonVariants({ size: 'lg' })}>
                  Vyplnit analýzu zdarma
                </Link>
                <a href="#jak-to-probiha" className={buttonVariants({ variant: 'onDark', size: 'lg' })}>
                  Jak to probíhá
                </a>
              </div>
              <Zaruky className="mt-14" />
            </div>
          </div>
        </section>

        <Pas slova={['Bez schůzek', 'Do 48 hodin', 'Zdarma', 'V mobilu']} />
        <CislaSection />

        <section className="bg-cream py-20 md:py-28">
          <div className={OBAL}>
            <h2 className="mx-auto max-w-3xl text-center font-display text-h2 md:text-display text-navy text-balance">{obsah.uvod.nadpis}</h2>
            <div className="mx-auto mt-10 space-y-5 text-lead text-navy max-w-3xl text-pretty">
              {obsah.uvod.odstavce.map((odstavec) => (
                <p key={odstavec}>{odstavec}</p>
              ))}
            </div>
            {souvisi && (
              <p className="mx-auto mt-5 text-lead text-navy max-w-3xl text-pretty">
                {souvisi.veta}{' '}
                <Link
                  href={souvisi.cesta}
                  data-mereni-klik={TEMATA.find((t) => t.cesta === souvisi.cesta)?.udalost}
                  className="font-semibold underline underline-offset-4 hover:text-mint-dark rounded-pill focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint/40"
                >
                  {souvisi.odkaz}
                </Link>
                .
              </p>
            )}
            {obsah.uvod.poznamka && (
              <p className="mx-auto mt-6 text-base text-slate max-w-3xl text-pretty">{obsah.uvod.poznamka}</p>
            )}
          </div>
        </section>

        <section className="bg-cream pb-20 md:pb-28">
          <div className={OBAL}>
            <h2 className="mx-auto max-w-3xl text-center font-display text-h2 md:text-display text-navy text-balance">{obsah.situace.nadpis}</h2>
            <ul className="mt-10 md:mt-14 grid gap-5 md:grid-cols-3">
              {obsah.situace.karty.map((k) => (
                <li key={k.titul} className="najezd rounded-card border border-line bg-surface shadow-card p-7 md:p-8">
                  <h3 className="font-display text-h3 text-navy">{k.titul}</h3>
                  <p className="text-base text-slate mt-2 text-pretty">{k.popis}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="jak-to-probiha" className="bg-cream pb-20 md:pb-28 scroll-mt-28">
          <div className={OBAL}>
            <h2 className="mx-auto max-w-3xl text-center font-display text-h2 md:text-display text-navy text-balance">Jak to probíhá</h2>
            <ol className="mt-12 md:mt-16 grid gap-5 md:grid-cols-3">
              {obsah.postup.map((krok, i) => (
                <li key={krok.titul} className="najezd rounded-card bg-navy textura-navy p-8 md:p-10">
                  <span aria-hidden className="block font-display text-display text-mint leading-none">
                    {i + 1}
                  </span>
                  <h3 className="font-display text-h3 text-cream mt-8">{krok.titul}</h3>
                  <p className="text-base text-cream/70 mt-2 text-pretty">{krok.popis}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Bílý podklad a verzálkové titulky jako u „Čtyři věci, kterých se držím“. */}
        <section className="bg-surface py-20 md:py-32">
          <div className={OBAL}>
            <h2 className="mx-auto max-w-3xl text-center font-display text-h2 md:text-display text-navy text-balance">{obsah.proc.nadpis}</h2>
            <p className="mx-auto text-center text-lead text-slate mt-4 max-w-2xl text-pretty">{obsah.proc.perex}</p>
            <ul className="mx-auto mt-12 md:mt-16 grid max-w-6xl gap-x-12 md:grid-cols-2">
              {obsah.proc.karty.map((k) => (
                <li key={k.titul} className="najezd border-t border-line py-8">
                  <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-navy">{k.titul}</h3>
                  <p className="text-lead text-navy mt-3 text-pretty">{k.popis}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-cream py-20 md:py-28">
          <div className={OBAL}>
            <h2 className="mx-auto max-w-3xl text-center font-display text-h2 md:text-display text-navy text-balance">Časté dotazy</h2>
            <FaqSeznam dotazy={obsah.dotazy} />
          </div>
        </section>

        <section className="bg-cream pb-20 md:pb-28">
          <div className={OBAL}>
            <h2 className="mx-auto max-w-3xl text-center font-display text-h2 md:text-display text-navy text-balance">S čím dalším pomůžu</h2>
            <ul className="mt-10 md:mt-14 grid gap-5 md:grid-cols-2">
              {dalsi.map((t) => (
                <li key={t.cesta} className="najezd">
                  <Link
                    href={t.cesta}
                    data-mereni-klik={t.udalost}
                    className="group block h-full rounded-card border border-line bg-surface shadow-card p-7 md:p-8 transition-[border-color,translate] duration-200 hover:border-navy/40 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint/40"
                  >
                    <h3 className="font-display text-h3 text-navy">{t.nazev}</h3>
                    <p className="text-base text-slate mt-2 text-pretty">{t.popis}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-base font-semibold text-navy">
                      Zjistit víc
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Pas tmavy zpet slova={['15 minut', 'Bez tlaku', 'Návrh na míru', 'Nic nepodepisujete']} />
        <CtaSection />
      </main>

      <SiteFooter naUvod />
    </div>
  )
}
