import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { buttonVariants } from '@/components/ui/button'
import { mesicniPlatby } from '@/lib/payments'
import { proposalTypeLabel, osloveni } from '@/lib/utils'
import { ctiSmlouvu, kotvaSmlouvy, spolecnostSmlouvy } from '@/lib/smlouvy'
import PotrebujuVyresit from '@/components/dashboard/PotrebujuVyresit'
import VernostniBody, { type SouhrnBodu } from '@/components/dashboard/VernostniBody'
import { klientiSeSmlouvou, stavDoporuceni } from '@/lib/doporuceni'
import { absoluteUrl } from '@/lib/site'
import LogoFirmy from '@/components/partneri/LogoFirmy'
import { IKONA_DRUHU } from '@/components/products/ikony'
import type { Proposal } from '@/lib/types/database'

/** Číslo v korunách. Bez desetinných míst — v přehledu jde o řád, ne o haléře. */
function czk(hodnota: number) {
  return `${Math.round(hodnota).toLocaleString('cs-CZ')} Kč`
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Body za doporučení čte server se service role: tabulka je jen pro poradce
  // (migrace 021) a klient z ní dostane jen počty, ne kdo koho doporučil.
  const admin = createAdminClient()
  const [{ data: profile }, { data: navrhy }, { data: finance }, { count: pocetVariant }, { data: mojeBody }] =
    await Promise.all([
      supabase.from('profiles').select('full_name, onboarding_completed, plan_zverejnen_at').eq('id', user.id).single(),
      supabase
        .from('proposals')
        .select('*')
        .eq('client_id', user.id)
        .order('created_at', { ascending: false }),
      // select('*') schválně: sloupce pro úsporu a rezervu doplní migrace,
      // do té doby se prostě nenačtou a dlaždice ukáže pomlčku.
      supabase.from('client_financials').select('*').eq('client_id', user.id).maybeSingle(),
      supabase
        .from('plan_variants')
        .select('id', { count: 'exact', head: true })
        .eq('client_id', user.id),
      admin.from('doporuceni').select('doporuceny_id, odmena_kc, vyplaceno_at').eq('doporucitel_id', user.id),
    ])

  const sSmlouvou = await klientiSeSmlouvou(admin, (mojeBody ?? []).map((b) => b.doporuceny_id))
  const souhrnBodu: SouhrnBodu = { ceka: 0, kProplaceni: { pocet: 0, kc: 0 }, vyplaceno: { pocet: 0, kc: 0 } }
  for (const b of mojeBody ?? []) {
    const stav = stavDoporuceni(b, sSmlouvou.has(b.doporuceny_id))
    if (stav === 'ceka_na_smlouvu') souhrnBodu.ceka += 1
    else {
      const cil = stav === 'k_proplaceni' ? souhrnBodu.kProplaceni : souhrnBodu.vyplaceno
      cil.pocet += 1
      cil.kc += b.odmena_kc
    }
  }

  // Bez jména jen „Dobrý den.“ – „Dobrý den, Klient.“ by nebylo ani oslovení.
  const osloveniKlienta = profile?.full_name ? osloveni(profile.full_name) : null
  const smlouvy = (navrhy ?? []) as Proposal[]
  const { celkem } = mesicniPlatby(smlouvy)
  // Rozdělaný plán klient nevidí – „připravený“ je až zveřejněný (migrace 017).
  const maPlan = (pocetVariant ?? 0) > 0 && Boolean(profile?.plan_zverejnen_at)

  const uspora = (finance as { possible_savings?: number | null } | null)?.possible_savings ?? null
  const rezerva = (finance as { reserve?: number | null } | null)?.reserve ?? null

  // Kdo analýzu nevyplnil, není do ní tlačen: klient se sjednanými smlouvami
  // se registruje kvůli nim, ne kvůli analýze. Hotový plán má přednost před
  // vším ostatním – poradce ho stávajícímu klientovi může připravit i bez analýzy.
  const bezAnalyzy = !profile?.onboarding_completed
  const stav = maPlan
    ? 'Váš finanční plán je připravený. Můžete si ho projít a dát mi vědět, co vás zajímá.'
    : bezAnalyzy
      ? `${smlouvy.length > 0 ? 'Své smlouvy najdete níže.' : 'Smlouvy vám sem doplním.'} Analýzu můžete vyplnit, až budete chtít – zabere kolem patnácti minut a podle ní vám připravím plán na míru.`
      : 'Analýzu mám. Připravuju vám návrh a ozvu se do 48 hodin.'

  const dlazdice = [
    {
      popisek: 'Měsíčně platíte',
      hodnota: celkem > 0 ? czk(celkem) : '–',
      // Smlouva bez zapsané platby není „žádná smlouva“ – pod dlaždicí je přece vypsaná.
      poznamka: celkem > 0 ? 'Součet za všechny smlouvy' : smlouvy.length > 0 ? 'Platby doplním ke smlouvám' : 'Zatím žádná smlouva',
    },
    { popisek: 'Možná úspora', hodnota: uspora ? czk(uspora) : '–', poznamka: uspora ? 'Měsíčně, podle návrhu' : 'Doplním po analýze' },
    { popisek: 'Rezerva', hodnota: rezerva ? czk(rezerva) : '–', poznamka: rezerva ? 'Doporučená výše' : 'Doplním po analýze' },
  ]

  return (
    <div>
      <h1 className="font-display text-h2 md:text-display text-navy text-balance">
        Dobrý den{osloveniKlienta && <>, <span className="zvyrazneni">{osloveniKlienta}</span></>}.
      </h1>
      <p className="mt-3 text-lead text-slate max-w-2xl text-pretty">{stav}</p>

      {bezAnalyzy && !maPlan && (
        // Obrysové tlačítko schválně: analýza je nabídka, ne podmínka.
        <Link href="/dashboard/analyza" className={`${buttonVariants({ variant: 'outline', size: 'lg' })} mt-6`}>
          Vyplnit analýzu <ArrowRight className="w-4 h-4" aria-hidden />
        </Link>
      )}

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {dlazdice.map((d) => (
          <Card key={d.popisek} className="p-6">
            <p className="text-base text-slate">{d.popisek}</p>
            <p className="font-display text-navy text-3xl mt-2 tabular-nums">{d.hodnota}</p>
            <p className="text-base text-slate mt-1">{d.poznamka}</p>
          </Card>
        ))}
      </div>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-h3 text-navy">Vaše smlouvy</h2>
          {smlouvy.length > 0 && (
            <Link
              href="/dashboard/produkty"
              className="text-base text-navy underline underline-offset-4 hover:text-mint-dark rounded-pill focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint/40"
            >
              Zobrazit vše
            </Link>
          )}
        </div>

        <Card className="mt-5 divide-y divide-line overflow-hidden">
          {smlouvy.length === 0 ? (
            <p className="p-6 text-base text-slate">
              Zatím tu nic není. Jakmile pro vás něco sjednám, najdete to tady i s platbami.
            </p>
          ) : (
            smlouvy.slice(0, 5).map((s) => {
              const spolecnost = spolecnostSmlouvy(s.content)
              const ukoncena = Boolean(ctiSmlouvu(s.content)?.ukonceno)
              const Ikona = IKONA_DRUHU[s.type] ?? IKONA_DRUHU.insurance
              return (
                // Celý řádek vede na detail té smlouvy, ne jen na seznam – tam se rovnou otevře.
                <Link
                  key={s.id}
                  href={`/dashboard/produkty#${kotvaSmlouvy(s.id)}`}
                  className="group p-5 flex items-center justify-between gap-4 transition-colors hover:bg-cream/60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-mint/40"
                >
                  <span className="flex items-center gap-4 min-w-0">
                    {/* Na telefonu bez loga: vedle štítku a šipky by na název zbylo pár slov na řádek. */}
                    <LogoFirmy
                      firma={[spolecnost, s.title]}
                      nahrada={<Ikona className="w-5 h-5 text-slate" strokeWidth={1.8} />}
                      className="hidden sm:flex"
                    />
                    <span className="min-w-0">
                      {/* Zalomit, ne uříznout: vedle štítku a šipky by na telefonu zbylo „Životní poj…“. */}
                      <span className="block text-base font-medium text-navy text-pretty">{s.title}</span>
                      <span className="block text-base text-slate mt-0.5">
                        {proposalTypeLabel(s.type)}
                        {spolecnost && ` · ${spolecnost}`}
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 flex items-center gap-3">
                    <span
                      className={`rounded-pill px-3 py-1 text-base whitespace-nowrap ${
                        ukoncena ? 'bg-cream text-slate' : s.is_read ? 'bg-mint/15 text-navy' : 'bg-amber/25 text-navy'
                      }`}
                    >
                      {ukoncena ? 'Ukončená' : s.is_read ? 'Aktivní' : 'Ke kontrole'}
                    </span>
                    <ChevronRight
                      aria-hidden
                      strokeWidth={1.8}
                      className="w-5 h-5 text-slate transition-transform group-hover:translate-x-0.5 group-hover:text-navy"
                    />
                  </span>
                </Link>
              )
            })
          )}
        </Card>
      </section>

      <div className="mt-10">
        <PotrebujuVyresit clientId={user.id} />
      </div>

      <VernostniBody souhrn={souhrnBodu} odkaz={absoluteUrl('/analyza')} />
    </div>
  )
}
