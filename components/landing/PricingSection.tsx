/**
 * Hlavní odlišení proti konkurenci, která o provizích mlčí. Proto plnohodnotná
 * sekce, ne řádek ve FAQ. Amber číslo je jediné na celé obrazovce.
 *
 * TODO (Jakub): znění odstavce o provizi si projdi, ať sedí s tím, co smíš
 * jako vázaný zástupce tvrdit.
 */
export default function PricingSection() {
  return (
    <section id="kolik-to-stoji" data-mereni-videno="sekce_kolik_to_stoji" className="bg-navy text-cream py-20 md:py-32 scroll-mt-28 textura-navy">
      <div className="max-w-8xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-h2 text-cream text-balance">Kolik to stojí? Nic.</h2>
          <p className="najezd font-display text-mega text-amber mt-8 leading-none">0&nbsp;Kč</p>
          <p className="text-base text-cream/60 mt-4">za analýzu i za návrh</p>

          <div className="mt-12 space-y-5 text-left text-lead text-cream/80 text-pretty">
            <p>
              Za analýzu ani za návrh neplatíte nic. Nic nepředplácíte a nic nepodepisujete
              předem.
            </p>
            <p>
              Jsem placený provizí od finanční instituce, se kterou nakonec smlouvu uzavřete.
              Provize je součástí ceny produktu – vyjde vás stejně, ať smlouvu sjednáte přese
              mě, nebo přímo na pobočce.
            </p>
            <p>
              Když se rozhodnete neuzavřít nic, nedlužíte mi nic. Analýzu i návrh si necháte.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
