import { PARTNERI } from '@/lib/partneri'
import { ZnakPartnera } from '@/components/partneri/LogoFirmy'

/**
 * Pás log partnerů hned pod úvodem: s kým spolupracuji, je vidět na první
 * pohled, ne až v půlce stránky. Loga jedou pomalu do strany (stejné CSS
 * jako textový pás); druhá kopie je jen kvůli plynulé smyčce, proto je pro
 * čtečky schovaná. Úplná mřížka s názvy zůstává v sekci S kým spolupracuji.
 */
export default function PasPartneru() {
  const rada = (skryta: boolean) => (
    <ul aria-hidden={skryta || undefined} className="flex shrink-0 items-center [--k:2.25rem] md:[--k:2.75rem]">
      {PARTNERI.map((p) => (
        <li key={p.nazev} className="flex h-16 w-36 md:w-44 items-center justify-center px-4">
          <ZnakPartnera partner={p} popisek={!skryta} />
        </li>
      ))}
    </ul>
  )
  return (
    <section aria-label="Společnosti, se kterými spolupracuji" className="border-b border-line bg-surface py-6 md:py-8">
      <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-slate">
        Spolupracuji s&nbsp;bankami, pojišťovnami a&nbsp;investičními společnostmi
      </p>
      <div className="pas pas-pomaly mt-5">
        <div className="pas-obsah">
          {rada(false)}
          {rada(true)}
        </div>
      </div>
    </section>
  )
}
