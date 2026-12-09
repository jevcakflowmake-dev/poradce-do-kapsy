import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

/**
 * Závěrečné CTA opakuje hero doslova — kdo dočetl až sem, má před sebou
 * stejný slib i stejné tlačítko, ne novou variantu, kterou musí znovu vážit.
 */
export default function CtaSection() {
  return (
    <section data-mereni-videno="sekce_zaver" className="bg-navy text-cream py-20 md:py-28 textura-navy">
      <div className="max-w-8xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-h2 md:text-display text-cream text-balance">
            Finanční poradce, <span className="zvyrazneni">kterého máte</span> v&nbsp;mobilu.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lead text-cream/80 text-pretty">
            Vyplníte analýzu za 15 minut, do 48 hodin dostanete návrh na míru. Bez schůzek, bez tlaku.
          </p>
          <div className="mt-8">
            <Link href="/analyza" data-mereni-klik="klik_zaver_analyza" className={buttonVariants({ size: 'lg' })}>
              Vyplnit analýzu zdarma
            </Link>
          </div>
          <p className="mt-6 text-base text-cream/60">
            Zdarma a nezávazně · Nic nepodepisujete · Data v EU
          </p>
        </div>
      </div>
    </section>
  )
}
