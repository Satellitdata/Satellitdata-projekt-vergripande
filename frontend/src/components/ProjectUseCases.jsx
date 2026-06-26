import { useState } from 'react'
import {
  Droplets,
  TreePine,
  Building2,
  Thermometer,
  Mountain,
  Car,
  Database,
  Layers,
  CheckCircle2,
  XCircle,
  PauseCircle,
  ArrowUpCircle,
  CircleDot,
  ChevronRight,
} from 'lucide-react'
import Reveal from './Reveal'
import UseCaseDetailModal from './UseCaseDetailModal'

// Mappa cluster → kategori för hero-bilder och accentfärger i modalen
const CLUSTER_TO_CATEGORY = {
  'Vatten':       'Vattenresurser',
  'Stadsbyggnad': 'Stadsplanering & samhällsbyggnad',
  'Natur':        'Urbana miljöer',
  'Klimat':       'Miljö & klimat',
  'Skog':         'Urbana miljöer',
  'Tvärgående':   'Sammansatta analyser',
}

const STATUS_TO_ACCENT = {
  prioriterad:   'success',
  ny:            'accent',
  aktiv:         'accent',
  forutsattning: 'violet',
  paus:          'warning',
  utgar:         'rose',
}

// Use cases identifierade i våra egna behovsworkshops 2026-05-20 och 2026-05-29
const USE_CASES = [
  // --- Prioriterade (vattenklustret) ---
  {
    id: '2.2',
    title: 'Hårdgjorda ytor (dagvattentaxa sekundärt)',
    summary: 'Vi fokuserar på att kartlägga och följa hårdgjorda ytor per fastighet. Själva dagvattentaxan kräver mer analys från MSVA och drivs först som skarpt case i Timrå – Sundsvall följer som sekundär mottagare.',
    cluster: 'Vatten',
    status: 'utgar',
    needs: 'AI + fjärranalys + GIS för automatiserad ytklassificering. Ajourhållning årligen, hopp-läge vid större exploateringar. Taxe-modellen utvecklas av MSVA/Timrå.',
    notes: 'Utgår som aktivt case i Sundsvall – drivs vidare av MSVA i Timrå. Vi kan återanvända underlaget när modellen är validerad.',
    priority: 'Stort potentiellt värde, men kräver djupare MSVA-analys innan vi kan investera. Låter Timrå gå före och följer som mottagare – undviker att binda Spiral 1-resurser.',
    icon: Droplets,
  },
  {
    id: '2.6',
    title: 'Bäckar och diken – översvämningsrisk',
    summary: 'Datadriven prioritering av rensning; "se genom" vegetation; jämnare täckning än 2018 års skyfallskartering.',
    cluster: 'Vatten',
    status: 'aktiv',
    needs: 'Lantmäteriets kartor ger redan tillräcklig detaljering för grundbilden. Satellit (Sentinel-1 SAR) som komplement vid förändring/översvämningstillfällen.',
    priority: 'Aktiv men inte prioriterad – Lantmäterikartorna räcker för det dagliga behovet och är tillräckligt detaljerade. Satellitnyttan blir störst vid förändringsdetektion och händelser, inte som primärkälla.',
    icon: Droplets,
  },
  {
    id: '2.3 + 2.7',
    title: 'Modellering & uppdatering av höjddata',
    summary: 'Lantmäteriets nya höjddata finns – problemet är att omsätta den till uppdaterad skyfalls-/avrinningsmodellering oftare och för fler områden.',
    cluster: 'Vatten',
    status: 'aktiv',
    needs: 'Intern modelleringskompetens (Scalgo Live, MIKE+ m.fl.) istället för konsultköp varje gång. Satellit som förändringsindikation mellan Lantmäteri-kampanjer.',
    priority: 'Aktiv men inte prioriterad – höjddata ändras sällan och Lantmäteriets underlag är mer detaljerat än vad satellit kan ge. Satellitnyttan ligger i att indikera förändring mellan Lantmäteri-kampanjerna, inte att ersätta dem.',
    icon: Mountain,
  },

  // --- Bygglov ---
  {
    id: '2.1',
    title: 'Bygglov – förändringsdetektion',
    summary: 'Var har något hänt i terrängen/bebyggelsen? Stöd för tillsyn efter att bygglovsplikten krympt.',
    cluster: 'Stadsbyggnad',
    status: 'aktiv',
    needs: 'Hög upplösning (kommersiell eller försvarssatellit) för att se enskilda förändringar; Sentinel-2 räcker för indikation.',
    priority: 'Behålls aktiv – efterfrågas av bygglovstillsynen efter regelförändringen. Tekniskt mogen men dyr i hög upplösning, vi börjar med indikation.',
    icon: Building2,
  },

  // --- Urban trädinventering (ny, identifierad 2026-06-04, fördjupad 2026-06-11 SLU) ---
  {
    id: 'UC-2.15-TRÄD',
    title: 'Urban träd- och grönyteinventering',
    summary: 'Hålla trädinventeringen aktuell med satellitdata och algoritmer – göra den statiska inventeringen till ett levande planeringsverktyg för marksektorn, planerare och arborister.',
    cluster: 'Natur',
    status: 'prioriterad',
    needs: 'SkySat 0.5 m (krondiameter) + Sentinel-2 NDVI/fenologi (vitalitet/stress) + Lantmäteriets LiDAR (höjd, kronvolym) + Boverket krontäckning 1.1 m. Hybrid-modell: satellit triggar fältbesök.',
    notes: 'Befintlig trädinventering, primärkartan och marktäckningsdata är separata – datafragmentering är det strukturella hindret. SLU-samverkan aktiv (Harald Klein, Hanna Fors). Kopplar till Naturrestaureringsförordningens krav (baslinje 2024).',
    priority: 'Prioriterad use case (identifierad 2026-06-04, fördjupad med SLU 2026-06-11). Primärt fokus för use case-utveckling inom urbana miljöer. Satellit fungerar som screeningverktyg på bestånds-/områdesnivå och triggar fältbesök. Fältinventering förblir nödvändig för artbestämning och strukturell hälsa på individnivå.',
    icon: TreePine,
  },

  // --- Värmeöar ---
  {
    id: '2.5',
    title: 'Urbana värmeöar (UHI)',
    summary: 'Kunskapsunderlag för klimatanpassning; relativa mått snarare än absoluta. Stark koppling till skogsskötsel och barr/löv-blandning.',
    cluster: 'Klimat',
    status: 'prioriterad',
    needs: 'Landsat termisk + Sentinel-2 NDVI. Movium-samverkan (SLU) som ingång för nationell relevans.',
    priority: 'Prioriteras upp – stark koppling till klimatanpassning, grönytestrategi och Movium/SLU-samverkan ger nationell synlighet. Satellit är här primärkälla, inte komplement.',
    icon: Thermometer,
  },

  // --- Nya behov från 29 maj ---
  {
    id: '2.15',
    title: 'Markfuktighet – torka, brandrisk, dynamisk skötsel',
    summary: 'Styra bevattning, klippning och brandriskbedömning baserat på faktisk fukt – inte enbart väderprognos.',
    cluster: 'Klimat',
    status: 'ny',
    needs: 'Sentinel-1 SAR (~veckovis) + befintliga GIS-lager + jordartskarta + ev. markbaserade sensorer. Två befintliga fuktlager att utreda.',
    notes: 'Begränsning: grunddata fungerar dåligt i stadsmiljö (visar centrala stan som "väldigt fuktig").',
    priority: 'Identifierat i behovsworkshop 29 maj med tydlig nytta för park, brand och VA. Kräver utredning av befintliga lager innan vi skalar – börjar med pilot.',
    icon: Droplets,
  },
  {
    id: '2.16',
    title: 'Dricksvatten – enskilda brunnar & små vattenförekomster',
    summary: 'Kommunen förväntas hålla koll på enskilda fastigheters dricksvattenbrunnar. Blir viktigare med klimatförändringar.',
    cluster: 'Vatten',
    status: 'ny',
    needs: 'Sentinel-1 för vattenyteutbredning; Sentinel-2 för optisk uppföljning; SGU brunnsregister. Möjlig ingång: 200 mkr-satsningen på klimatanpassning.',
    notes: 'Södra Sverige har redan utvecklat metoder – återanvänd istället för att bygga själv.',
    priority: 'Identifierat i behovsworkshop 29 maj. Lagstadgat kommunalt ansvar + finansieringsmöjlighet via klimatsatsningen. Vi adopterar metodik från södra Sverige.',
    icon: Droplets,
  },

  // --- Övrigt aktivt ---
  {
    id: '2.4',
    title: 'Restaurering av natur och mark',
    summary: 'Följa effekt av restaureringsinsatser (Naturvårdsverket, Boverket).',
    cluster: 'Natur',
    status: 'prioriterad',
    needs: 'NDVI-tidsserier (Sentinel-2). Möjlig synergi med nationellt SLU-uppdrag för fältinventering.',
    priority: 'Prioriteras upp – tydligt uppföljningsbehov från Naturvårdsverket/Boverket och satellit ger återkommande, jämförbara mått som komplement till fältinventering. Stark synergi med 2.14.',
    icon: TreePine,
  },
  {
    id: '2.14',
    title: 'Sidsjön – slåtterytor',
    summary: 'Uppföljning av skötsel i naturreservat via NDVI.',
    cluster: 'Natur',
    status: 'prioriterad',
    needs: 'Sentinel-2 NDVI; samma metodik som 2.4.',
    priority: 'Prioriteras upp – konkret, avgränsat case som visar nyttan på plats. Återanvänder metodik från 2.4 till mycket låg extra kostnad.',
    icon: TreePine,
  },
  {
    id: '2.10',
    title: 'Parkeringsinventering',
    summary: 'Formell + informell parkering; beläggning över tid; koppling till hårdgjord yta. "De parkerar på parkmark…"',
    cluster: 'Stadsbyggnad',
    status: 'aktiv',
    needs: 'Sentinel-2 räcker för indikation av parkerad yta; högupplöst (1–3 m eller bättre) för räkning/klassificering. AI-fordonsdetektion.',
    priority: 'Bibehålls aktiv – efterfrågas av planering och tillsyn. Synergi med hårdgjorda ytor (2.2) trots att taxan utgår.',
    icon: Car,
  },
  {
    id: '2.13',
    title: 'Vattenuttag & nivåer (snöproduktion i skidbacke)',
    summary: 'Snötillverkningen i Södra berget kräver stora vattenuttag ur närliggande sjö. Behov av att följa sjöns nivå/yta över säsongen för att balansera uttag, ekologi och vinterturism.',
    cluster: 'Vatten',
    status: 'prioriterad',
    needs: 'Sentinel-1 SAR (vattenyteutbredning oberoende av moln/mörker) + Sentinel-2 optisk uppföljning. Kombineras med SMHI-prognoser och driftdata från snöproduktionen.',
    notes: 'Ägarskap för nivådata är oklart idag – satellit ger en oberoende, jämförbar tidsserie. Modell för andra kommunala vattenuttag (bevattning, reservvatten).',
    priority: 'Prioriteras upp – generaliserbar metod för kommunala vattenuttag, oberoende mätning där ägarskapet är oklart, och tydlig synergi med 2.16. Låg kostnad på Sentinel-data.',
    icon: Droplets,
  },

  // --- Tvärgående förutsättningar ---
  {
    id: '2.9',
    title: 'Integrerad lägesbild',
    summary: 'Mark, grönska, hus, vatten, sol i samma vy; höjddata som gemensam nämnare.',
    cluster: 'Tvärgående',
    status: 'forutsattning',
    needs: 'Datadelningsarkitektur; sammankoppling av lager från olika förvaltningar.',
    priority: 'Tvärgående förutsättning – utan denna förblir use casen silos. Prioriteras parallellt med behovsanalysen i Spiral 1.',
    icon: Layers,
  },
  {
    id: '2.11',
    title: 'Datakännedom och metadata',
    summary: '"Datan finns – kännedomen saknas." Egen arbetsström, inte bieffekt.',
    cluster: 'Tvärgående',
    status: 'forutsattning',
    needs: 'Metadata-arbetspaket; intern kompetens; samordning mellan förvaltningarna.',
    priority: 'Förutsättning för att alla andra use cases ska kunna realiseras effektivt. Behöver egen arbetsström med dedikerad resurs.',
    icon: Database,
  },
  {
    id: '2.18',
    title: 'Gemensamma skötselytor – attribut & förfrågningsunderlag',
    summary: 'Samordna lager, attribut och definitioner mellan förvaltningarna för upphandling av skötselentreprenader.',
    cluster: 'Tvärgående',
    status: 'utgar',
    needs: 'Intern data-/processfråga – inte primärt satellit. Kvarstår som relevant för 2.9 + 2.11.',
    priority: 'Inte ett satellit-case. Hanteras inom tvärgående förutsättningar (2.9 + 2.11) istället för som eget use case.',
    icon: Database,
  },

  // --- Skog (skjuts till hösten) ---
  {
    id: 'Skog',
    title: 'Skogssammansättning – barr/löv-blandning',
    summary: 'Trädslagssammansättning påverkar mikroklimat (urban fukt + brandrisk). Kopplar till befintliga skötselplaner.',
    cluster: 'Skog',
    status: 'paus',
    needs: 'Sentinel-2 fenologi (barr/löv) + Sentinel-1 SAR markfukt under skog. Skogsstyrelsens skogliga grunddata.',
    notes: 'Skjuts till hösten – verksamheten bunden av stormskador och nedfallande träd.',
    priority: 'Hade prioriterats utan stormarna. Tidsfråga, inte värdefråga – plockas upp i höst när verksamheten har resurser.',
    icon: TreePine,
  },

  // --- Utgår ---
  {
    id: '2.8',
    title: 'Solinstrålningskarta',
    summary: 'Befintlig regional tjänst förvaltas inte; länken är trasig (troligen nedlagd). Solcellsbranschen har egna verktyg.',
    cluster: 'Klimat',
    status: 'utgar',
    needs: 'LiDAR + takgeometri + trädskugga. Vid behov: passiv återanvändning som biprodukt av andra LiDAR-arbeten.',
    notes: 'Tas bort som aktivt case; lärdomen om "solkarte-fällan" tas med som princip.',
    priority: 'Marknaden löser detta redan (solcellsbranschen har egna verktyg). Befintlig regional tjänst förvaltas inte – vi undviker samma fälla.',
    icon: Thermometer,
  },
  {
    id: '2.17',
    title: 'Ljud/buller i naturmiljöer',
    summary: 'Naturvårdsverket har redan tagit fram "tysta områden" i Sundsvall baserat på vägdata.',
    cluster: 'Natur',
    status: 'utgar',
    needs: 'Vektordata/GIS-analys, inte satellit. Tas bort som satellit-driven kandidat.',
    priority: 'Naturvårdsverket har redan levererat underlaget. Ingen mervärde att duplicera – utgår.',
    icon: TreePine,
  },
]

const STATUS_META = {
  prioriterad:    { label: 'Prioriterad – Spiral 1', color: 'success', Icon: ArrowUpCircle },
  ny:             { label: 'Nytt behov – identifierat', color: 'accent',  Icon: CircleDot },
  aktiv:          { label: 'Aktiv',                    color: 'accent',  Icon: CheckCircle2 },
  forutsattning:  { label: 'Tvärgående förutsättning', color: 'violet',  Icon: Layers },
  paus:           { label: 'Skjuts till hösten',       color: 'warning', Icon: PauseCircle },
  utgar:          { label: 'Utgår',                    color: 'rose',    Icon: XCircle },
}

const COLOR_CLASSES = {
  success: { border: 'border-success/30', bg: 'bg-success/5',  badge: 'bg-success/10 text-success border-success/20', icon: 'text-success' },
  accent:  { border: 'border-accent/30',  bg: 'bg-accent/5',   badge: 'bg-accent/10 text-accent border-accent/20',    icon: 'text-accent' },
  violet:  { border: 'border-violet/30',  bg: 'bg-violet/5',   badge: 'bg-violet/10 text-violet border-violet/20',    icon: 'text-violet' },
  warning: { border: 'border-warning/30', bg: 'bg-warning/5',  badge: 'bg-warning/10 text-warning border-warning/20', icon: 'text-warning' },
  rose:    { border: 'border-rose/30',    bg: 'bg-rose/5',     badge: 'bg-rose/10 text-rose border-rose/20',          icon: 'text-rose' },
}

const FILTERS = [
  { id: 'all',           label: 'Alla' },
  { id: 'prioriterad',   label: 'Prioriterade' },
  { id: 'ny',            label: 'Nya behov' },
  { id: 'aktiv',         label: 'Aktiva' },
  { id: 'forutsattning', label: 'Förutsättningar' },
  { id: 'paus',          label: 'Pausade' },
  { id: 'utgar',         label: 'Utgår' },
]

export default function ProjectUseCases() {
  const [filter, setFilter] = useState('all')
  const [detailUC, setDetailUC] = useState(null)

  const STATUS_ORDER = ['prioriterad', 'paus', 'ny', 'aktiv', 'forutsattning', 'utgar']
  const sortedCases = [...USE_CASES].sort(
    (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status)
  )

  const filtered = filter === 'all'
    ? sortedCases
    : sortedCases.filter((uc) => uc.status === filter)

  const counts = USE_CASES.reduce((acc, uc) => {
    acc[uc.status] = (acc[uc.status] || 0) + 1
    return acc
  }, {})

  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <Reveal>
          <div className="mb-10">
            <p className="text-accent/80 text-xs tracking-[0.25em] uppercase font-body mb-3">
              Behovsprocess · maj–juni 2026
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
              Use cases från vår behovsanalys
            </h2>
            <p className="text-white/55 text-sm max-w-2xl leading-relaxed">
              Sammanställning av de behov som verksamheten lyft i fem behovsmöten och workshops (20 maj–11 juni 2026),
              med fördjupning i SLU-samverkan 11 juni.
              Detta är <span className="text-white/80">RECON:s egna use case-portfölj</span> –
              inte en omvärldsspaning. Statusen speglar prioritering inför Spiral 1 med successiva justeringar fram till 11 juni.
            </p>

            <div className="mt-5 max-w-3xl rounded-2xl border border-accent/20 bg-accent/5 p-5">
              <p className="text-accent text-[10px] uppercase tracking-wider font-semibold mb-2">
                Utgångsläge · Sundsvalls interna karta
              </p>
              <p className="text-white/70 text-sm leading-relaxed">
                Sundsvall har redan en intern karttjänst med <span className="text-white/85">många lager
                av samhällsinformation</span> – från fastigheter och VA till natur och planer.
                Utmaningen är inte att lagren saknas, utan att de har
                <span className="text-white/85"> långa uppdateringscykler</span> och
                <span className="text-white/85"> inte alltid används aktivt</span> i den dagliga
                verksamheten. Ett centralt fokus för use case-arbetet är därför att
                <span className="text-accent"> öka tilliten till datan</span> – genom färskare,
                jämförbara och förklarbara underlag – och därmed
                <span className="text-accent"> öka användningen</span> i drift, tillsyn och planering.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Summary stats */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
            {Object.entries(STATUS_META).map(([key, meta]) => {
              const c = COLOR_CLASSES[meta.color]
              const Icon = meta.Icon
              return (
                <div key={key} className={`rounded-xl border p-3 ${c.border} ${c.bg}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Icon size={12} className={c.icon} />
                    <span className="text-white/80 text-2xl font-display font-bold">{counts[key] || 0}</span>
                  </div>
                  <p className="text-white/50 text-[10px] leading-tight">{meta.label}</p>
                </div>
              )
            })}
          </div>
        </Reveal>

        {/* Filter bar */}
        <Reveal delay={0.08}>
          <div className="flex flex-wrap gap-2 mb-8">
            {FILTERS.map((f) => {
              const isActive = filter === f.id
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-accent/10 text-accent border-accent/30'
                      : 'text-white/50 border-edge hover:text-white hover:bg-white/5'
                  }`}
                >
                  {f.label}
                  {f.id !== 'all' && (
                    <span className="ml-1.5 text-white/30">{counts[f.id] || 0}</span>
                  )}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Use case cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((uc, i) => {
            const meta = STATUS_META[uc.status]
            const c = COLOR_CLASSES[meta.color]
            const Icon = uc.icon
            const StatusIcon = meta.Icon
            return (
              <Reveal key={uc.id} delay={0.04 + i * 0.03}>
                <div
                  className={`h-full rounded-2xl border ${c.border} ${c.bg} p-5 flex flex-col gap-3 cursor-pointer hover:brightness-110 transition-all duration-200 group`}
                  onClick={() => setDetailUC(uc)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setDetailUC(uc)}
                  aria-label={`Öppna ${uc.title}`}
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon size={16} className={`${c.icon} shrink-0`} />
                      <span className="text-white/40 text-xs font-mono shrink-0">{uc.id}</span>
                      <span className="text-white/30 text-xs truncate">· {uc.cluster}</span>
                    </div>
                    <span className={`shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] ${c.badge}`}>
                      <StatusIcon size={9} />
                      {meta.label}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-white text-sm font-semibold leading-snug">{uc.title}</h3>

                  {/* Summary */}
                  <p className="text-white/60 text-xs leading-relaxed">{uc.summary}</p>

                  {/* Needs */}
                  {uc.needs && (
                    <div>
                      <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Behov / metod</p>
                      <p className="text-white/55 text-xs leading-relaxed">{uc.needs}</p>
                    </div>
                  )}

                  {/* Prioritization reasoning */}
                  {uc.priority && (
                    <div className={`rounded-lg border ${c.border} ${c.bg} px-3 py-2`}>
                      <p className={`${c.icon} text-[10px] uppercase tracking-wider mb-1 font-semibold`}>
                        Prioriteringsresonemang
                      </p>
                      <p className="text-white/65 text-xs leading-relaxed">{uc.priority}</p>
                    </div>
                  )}

                  {/* Notes */}
                  {uc.notes && (
                    <div className="pt-2 border-t border-white/5">
                      <p className="text-white/40 text-[11px] italic leading-relaxed">{uc.notes}</p>
                    </div>
                  )}

                  {/* Läs mer nudge */}
                  <div className={`mt-auto pt-3 flex items-center gap-1 text-xs font-medium ${c.icon} opacity-60 group-hover:opacity-100 transition-opacity`}>
                    <span>Fördjupning</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

      </div>

      {detailUC && (
        <UseCaseDetailModal
          useCase={{ title: detailUC.title, description: detailUC.summary, sources: [] }}
          category={CLUSTER_TO_CATEGORY[detailUC.cluster] || 'Sammansatta analyser'}
          accentColor={STATUS_TO_ACCENT[detailUC.status] || 'accent'}
          onClose={() => setDetailUC(null)}
          projectUC={detailUC}
        />
      )}
    </section>
  )
}
