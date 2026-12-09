import type { ReactNode } from 'react'
import { PORADCE } from '@/lib/poradce'
import SiteHeader from '@/components/landing/SiteHeader'

type Props = {
  eyebrow: string
  /** Stavový glyf (↻ načítá, ✗ chyba, ↗ odesláno). Volitelný — přihlášení
   *  a registrace ho nemají, web pořadová čísla nepoužívá. */
  numeral?: string
  title: ReactNode
  subtitle?: ReactNode
  children: ReactNode
  aside?: ReactNode
}

export default function AuthShell({ eyebrow, numeral, title, subtitle, children, aside }: Props) {
  return (
    <div className="relative min-h-screen bg-cream flex flex-col lg:flex-row">
      {/* Stejná plovoucí hlavička jako na zbytku webu; značka je v ní. */}
      <div className="absolute inset-x-0 top-0 z-50">
        <SiteHeader naUvod plovouci />
      </div>
      {/* Značkový sloupec — na mobilu pruh nad formulářem, na desktopu vedle něj */}
      <aside className="bg-navy lg:w-[44%] xl:w-[40%] lg:min-h-screen">
        <div className="flex flex-col justify-end h-full p-6 pt-28 md:p-10 md:pt-32 lg:p-14 lg:pt-32 gap-10">

          <div>
            {numeral && (
              <div aria-hidden className="font-display text-mint text-h2 mb-4 leading-none">
                {numeral}
              </div>
            )}
            <p className="text-base text-mint mb-3">{eyebrow}</p>
            <h1 className="font-display text-cream text-h2 text-balance">{title}</h1>
            {subtitle && <p className="text-cream/75 text-lead mt-4 max-w-sm text-pretty">{subtitle}</p>}
          </div>

          {/* TODO: znění vázaného zástupce doplnit v lib/poradce.ts */}
          <p className="text-base text-cream/60">{aside ?? PORADCE.vazanyZastupce}</p>
        </div>
      </aside>

      <main className="flex-1 flex items-center justify-center p-6 md:p-10 lg:p-14 lg:pt-32">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  )
}
