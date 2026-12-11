import { Check, FileText, MessageCircle, Target, Wallet } from 'lucide-react'

/**
 * Mřížka ukázek z aplikace: co člověk po analýze dostane. Konkurence
 * produkt schovává za přihlášení; tady je vidět rovnou. Všechno je HTML
 * a CSS (žádné obrázky), údaje jsou vymyšlené a společnosti nepojmenované –
 * u vázaného zástupce nesmí ukázka působit jako nabídka konkrétního
 * produktu ani jako slib. Vnitřky dlaždic jsou pro čtečky ozdoba, co
 * dlaždice ukazuje, říká její nadpis a popis.
 */
const KARTA = 'najezd rounded-[1.75rem] border border-line bg-surface shadow-card overflow-hidden flex flex-col'
const HLAVA = 'p-7 md:p-8'

/** Vzor čtverečků místo QR kódu – schválně nejde načíst. */
const QR = '1110111010010101101101011100101101011011101001011010110111010010110101101'

export default function UkazkySection() {
  return (
    <section data-mereni-videno="sekce_ukazky" className="bg-cream pb-20 md:pb-32">
      <div className="max-w-8xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20">
        <h2 className="mx-auto max-w-4xl text-center font-display text-h2 md:text-display text-navy text-balance">
          Všechno <span className="zvyrazneni">na jednom místě</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lead text-slate text-pretty">
          Takhle to vypadá, když analýzu projdu a&nbsp;připravím vám návrh. Ukázky jsou s&nbsp;vymyšlenými údaji.
        </p>

        <ul className="mt-12 md:mt-16 grid gap-5 lg:grid-cols-3">
          <li className={`${KARTA} lg:col-span-2`}>
            <div className={HLAVA}>
              <Target aria-hidden className="size-6 text-mint-dark" />
              <h3 className="mt-4 font-display text-h3 text-navy">Plán se srovnáním variant</h3>
              <p className="mt-2 text-base text-slate text-pretty">U každé oblasti vidíte varianty vedle sebe a&nbsp;důvod, proč jednu z&nbsp;nich doporučuji (v&nbsp;ukázce variantu B).</p>
            </div>
            <div aria-hidden className="mt-auto mx-7 md:mx-8 rounded-t-card border border-b-0 border-line bg-cream p-5">
              <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-x-3 gap-y-3 text-sm sm:text-base text-navy [&>*]:min-w-0">
                <span />
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.1em] sm:tracking-[0.15em] text-slate">Varianta A</span>
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold uppercase tracking-[0.1em] sm:tracking-[0.15em] text-mint-dark">
                  <Check className="size-4 shrink-0" /> Varianta B
                </span>
                {[
                  ['Měsíční platba', '1 480 Kč', '1 250 Kč'],
                  ['Invalidita', '1,5 mil. Kč', '2 mil. Kč'],
                  ['Neschopenka', 'od 29. dne', 'od 15. dne'],
                ].map(([co, a, b]) => (
                  <div key={co} className="contents">
                    <span className="border-t border-line pt-3 text-slate">{co}</span>
                    <span className="border-t border-line pt-3 tabular-nums">{a}</span>
                    <span className="border-t border-line pt-3 font-semibold tabular-nums">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </li>

          <li className={KARTA}>
            <div className={HLAVA}>
              <Wallet aria-hidden className="size-6 text-mint-dark" />
              <h3 className="mt-4 font-display text-h3 text-navy">Přehled plateb</h3>
              <p className="mt-2 text-base text-slate text-pretty">Kolik měsíčně platíte a&nbsp;za co, bez dohledávání ve výpisech.</p>
            </div>
            <div aria-hidden className="mt-auto mx-7 md:mx-8 rounded-t-card bg-navy textura-navy p-5 text-cream">
              <p className="text-base text-cream/70">Měsíčně platíte</p>
              <p className="font-display text-3xl tabular-nums">4&nbsp;820&nbsp;Kč</p>
              <div className="mt-4 space-y-2 text-base">
                {[['Životní pojištění', '1 250 Kč'], ['Penzijní spoření', '1 700 Kč'], ['Investice', '1 870 Kč']].map(([n, c]) => (
                  <p key={n} className="flex justify-between gap-3 border-t border-cream/15 pt-2">
                    <span className="text-cream/80">{n}</span>
                    <span className="tabular-nums">{c}</span>
                  </p>
                ))}
              </div>
            </div>
          </li>

          <li className={KARTA}>
            <div className={HLAVA}>
              <FileText aria-hidden className="size-6 text-mint-dark" />
              <h3 className="mt-4 font-display text-h3 text-navy">Smlouvy a&nbsp;platební údaje</h3>
              <p className="mt-2 text-base text-slate text-pretty">Číslo smlouvy, krytí i&nbsp;QR platba. Šanon nepotřebujete.</p>
            </div>
            <div aria-hidden className="mt-auto mx-7 md:mx-8 flex items-center gap-4 rounded-t-card border border-b-0 border-line bg-cream p-5">
              <div className="grid size-24 shrink-0 grid-cols-9 gap-px rounded-input bg-surface p-2">
                {QR.slice(0, 81).padEnd(81, '1').split('').map((b, i) => (
                  <span key={i} className={b === '1' ? 'bg-navy' : ''} />
                ))}
              </div>
              <div className="min-w-0 text-base text-navy">
                <p className="font-semibold">Pojišťovna A</p>
                <p className="text-slate">Smlouva 123 456 789</p>
                <p className="mt-1 tabular-nums">1&nbsp;250&nbsp;Kč měsíčně</p>
              </div>
            </div>
          </li>

          <li className={`${KARTA} lg:col-span-2`}>
            <div className={HLAVA}>
              <MessageCircle aria-hidden className="size-6 text-mint-dark" />
              <h3 className="mt-4 font-display text-h3 text-navy">Chat se mnou</h3>
              <p className="mt-2 text-base text-slate text-pretty">Když něco potřebujete, napíšete. Odpovídám já, ne call centrum.</p>
            </div>
            <div aria-hidden className="mt-auto mx-7 md:mx-8 space-y-3 rounded-t-card border border-b-0 border-line bg-cream p-5 text-base">
              <p className="ml-auto w-fit max-w-[85%] rounded-card rounded-br-sm bg-navy px-4 py-2.5 text-cream">Končí mi fixace hypotéky. Mám přijmout nabídku banky?</p>
              <p className="w-fit max-w-[85%] rounded-card rounded-bl-sm bg-surface px-4 py-2.5 text-navy shadow-card">Pošlete mi ji sem, porovnám ji s&nbsp;ostatními a&nbsp;do zítřka se ozvu.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}
