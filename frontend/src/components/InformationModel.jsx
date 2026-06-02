import { useState } from 'react'
import {
  Box,
  Droplets,
  Thermometer,
  Building2,
  Mountain,
  TreePine,
  Satellite,
  MapPin,
  FlaskConical,
  Layers,
  ChevronDown,
  ChevronRight,
} from 'lucide-react'
import Reveal from './Reveal'

/**
 * Informationsmodell – RECON
 * Konceptuella informationsobjekt (IO-XX) identifierade från behovsworkshoparna
 * 2026-05-20 och 2026-05-29. Grundade i IRM-metodiken.
 *
 * WHO / WHAT / WHERE / WHEN / HOW – femkategoriramen.
 */

const IO_GROUPS = [
  {
    id: 'observation',
    label: 'Observationer',
    sublabel: 'WHAT + WHEN – satellitmätningar',
    color: 'accent',
    Icon: Satellite,
    description: 'Råa och bearbetade observationer från satellit. Grunden för all analys – utan spårbara observationer finns inget underlag.',
    objects: [
      {
        id: 'IO-01',
        name: 'SatellitObservation',
        category: 'WHAT',
        desc: 'En enskild mätning från en satellit över ett geografiskt område vid en given tidpunkt. Bär sensor, bearbetningsnivå, molntäcke och provenance.',
        attributes: ['observationId', 'sensor', 'tidpunkt', 'bbox', 'molntäcke_pct', 'bearbetningsnivå', 'källa'],
        useCases: ['Alla'],
      },
      {
        id: 'IO-02',
        name: 'Tidsserie',
        category: 'WHEN',
        desc: 'Sekvens av observationer för samma yta sorterade i tid. Möjliggör förändringsdetektion och trendanalys.',
        attributes: ['tidsserieId', 'geometri', 'startDatum', 'slutDatum', 'frekvens', 'sensor', 'observationer[]'],
        useCases: ['2.1 Bygglov', '2.5 UHI', '2.15 Markfuktighet'],
      },
    ],
  },
  {
    id: 'mark',
    label: 'Mark & yta',
    sublabel: 'WHAT – marktäcke, hårdgjordhet, höjd',
    color: 'emerald',
    Icon: Mountain,
    description: 'Informationsobjekt som beskriver markens fysiska egenskaper – hårdgjordhet, höjd och fuktighet. Gemensam nämnare för vatten- och klimatuse case.',
    objects: [
      {
        id: 'IO-03',
        name: 'Marktäcke',
        category: 'WHAT',
        desc: 'Klassad yta: asfalt, betong, grus, gräs, tak, vatten, skog m.m. Primärkälla: Sentinel-2 + AI-klassificering.',
        attributes: ['ytId', 'geometri', 'klass', 'hårdgjord_bool', 'konfidensgrad', 'datumKlassning', 'källa'],
        useCases: ['2.2 Dagvattentaxa', '2.5 UHI', '2.18 Skötselytor'],
      },
      {
        id: 'IO-04',
        name: 'Höjdpunkt',
        category: 'WHAT',
        desc: 'Markens höjd över havet. Primärkälla: Lantmäteriets NGP (ej primärt satellit). Satellit (InSAR) som förändringsindikation.',
        attributes: ['höjdId', 'geometri', 'höjd_m', 'datumMätning', 'precision_m', 'källa'],
        useCases: ['2.3 Höjdmodellering', '2.6 Bäckar/diken'],
      },
      {
        id: 'IO-05',
        name: 'Markfuktighet',
        category: 'WHAT',
        desc: 'Beräknad fuktighetsindex per yta. Primärkälla: Sentinel-1 SAR (~veckouppdatering). Ej tillämpligt i tät stadskärna.',
        attributes: ['fuktId', 'geometri', 'fuktIndex', 'metod', 'tidpunkt', 'källa', 'urban_bool'],
        useCases: ['2.15 Markfuktighet', '2.6 Bäckar/diken'],
      },
    ],
  },
  {
    id: 'vegetation',
    label: 'Vegetation',
    sublabel: 'WHAT – grönska, träd, trädslag',
    color: 'green',
    Icon: TreePine,
    description: 'Vegetationens utbredning, vitalitet och sammansättning. Nyckelvariabel för dagvattenhantering, UHI och naturrestaurering.',
    objects: [
      {
        id: 'IO-06',
        name: 'Vegetationsindex',
        category: 'WHAT',
        desc: 'NDVI och liknande index per yta och tidpunkt. Primärkälla: Sentinel-2. Indikerar vitalitet och grönyta.',
        attributes: ['vegId', 'geometri', 'ndvi', 'ndwi', 'tidpunkt', 'sensor', 'källa'],
        useCases: ['2.5 UHI', '2.4 Restaurering', '2.14 Sidsjön/slåtter'],
      },
      {
        id: 'IO-07',
        name: 'Trädskikt',
        category: 'WHAT',
        desc: 'Klassificering av träd: täckning, höjd, barr/löv-typ. Sentinel-2 fenologi + SAR för artsegregering.',
        attributes: ['trädId', 'geometri', 'täckning_pct', 'höjd_m', 'typ', 'trädslag', 'datumKlassning'],
        useCases: ['2.5 UHI', '2.8 Solkarta (passivt)', 'Skogsskötsel'],
      },
    ],
  },
  {
    id: 'vatten',
    label: 'Vatten',
    sublabel: 'WHAT + WHERE – vattenförekomster, nivåer',
    color: 'blue',
    Icon: Droplets,
    description: 'Ytvatten, grundvatten och vattenförekomsters utbredning och nivå. Tema för minst 7 av 14 identifierade behov.',
    objects: [
      {
        id: 'IO-08',
        name: 'VattenYta',
        category: 'WHAT',
        desc: 'Sjöar, bäckar, diken och översvämningsytor. Primärkälla: Sentinel-1 SAR (ser genom vegetation).',
        attributes: ['vattenId', 'geometri', 'typ', 'area_m2', 'tidpunkt', 'källa'],
        useCases: ['2.6 Bäckar/diken', '2.13 Sjönivåer', '2.16 Dricksvatten'],
      },
      {
        id: 'IO-09',
        name: 'Vattennivå',
        category: 'WHEN',
        desc: 'Registrerad eller beräknad nivå för en vattenförekomst vid en tidpunkt. Satellit som oberoende kontroll mot SMHI-prognoser.',
        attributes: ['nivåId', 'vattenId', 'nivå_m', 'tidpunkt', 'metod', 'källa'],
        useCases: ['2.13 Sjönivåer', '2.16 Dricksvatten'],
      },
    ],
  },
  {
    id: 'klimat',
    label: 'Klimat & värme',
    sublabel: 'WHAT – temperatur, urban värmeö',
    color: 'orange',
    Icon: Thermometer,
    description: 'Termiska observationer och värmeöindex. Primärkälla: Landsat termisk band. Relativa mått viktigare än absoluta.',
    objects: [
      {
        id: 'IO-10',
        name: 'Yttemperatur',
        category: 'WHAT',
        desc: 'Land Surface Temperature (LST) per yta. Primärkälla: Landsat 8/9 band 10/11 (30 m). Sentinel-3 SLSTR för grövre upplösning.',
        attributes: ['tempId', 'geometri', 'lst_celsius', 'tidpunkt', 'sensor', 'källa'],
        useCases: ['2.5 UHI'],
      },
      {
        id: 'IO-11',
        name: 'VärmeöIndex',
        category: 'WHAT',
        desc: 'Beräknat relativt värmeöindex per zon jämfört med referensyta. Derivat från IO-10.',
        attributes: ['uhiId', 'geometri', 'uhiDelta_C', 'referensYta', 'tidpunkt', 'metod'],
        useCases: ['2.5 UHI'],
      },
    ],
  },
  {
    id: 'bebyggelse',
    label: 'Bebyggelse & fastighet',
    sublabel: 'WHERE + WHO – fastigheter, bygglov',
    color: 'purple',
    Icon: Building2,
    description: 'Administrativa och fysiska objekt kopplade till fastigheter och bebyggelse. Nödvändiga för taxe- och tillsynsuse case.',
    objects: [
      {
        id: 'IO-12',
        name: 'Fastighet',
        category: 'WHERE',
        desc: 'Registerenhet från Lantmäteriet. Ankarobj för dagvattentaxa och bygglovstillsyn. Ej primärt satellitbaserat.',
        attributes: ['fastighetId', 'beteckning', 'geometri', 'areal_m2', 'ägare', 'adress'],
        useCases: ['2.2 Dagvattentaxa', '2.1 Bygglov'],
      },
      {
        id: 'IO-13',
        name: 'Byggnadsförändring',
        category: 'WHEN',
        desc: 'Detekterad förändring i bebyggd yta mellan två observationstidpunkter. Utlöser tillsynsärende.',
        attributes: ['förändringId', 'geometri', 'datumFöre', 'datumEfter', 'typ', 'area_m2', 'konfidensgrad'],
        useCases: ['2.1 Bygglov'],
      },
    ],
  },
  {
    id: 'admin',
    label: 'Administrativ kontext',
    sublabel: 'WHERE – kommuner, zoner',
    color: 'gray',
    Icon: MapPin,
    description: 'Administrativa avgränsningar som knyter ihop observationer med verksamhetens geografi.',
    objects: [
      {
        id: 'IO-14',
        name: 'AdminOmråde',
        category: 'WHERE',
        desc: 'Kommungräns, stadsdel, tätortszon m.m. Geografisk ram för aggregering och rapportering.',
        attributes: ['områdespId', 'namn', 'geometri', 'nivå', 'källa'],
        useCases: ['Alla'],
      },
    ],
  },
]

const COLOR_MAP = {
  accent:  { badge: 'bg-accent/10 text-accent border-accent/20',   ring: 'border-accent/30',   dot: 'bg-accent'   },
  emerald: { badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20', ring: 'border-emerald-500/30', dot: 'bg-emerald-400' },
  green:   { badge: 'bg-green-500/10 text-green-300 border-green-500/20', ring: 'border-green-500/30', dot: 'bg-green-400' },
  blue:    { badge: 'bg-blue-500/10 text-blue-300 border-blue-500/20', ring: 'border-blue-500/30', dot: 'bg-blue-400' },
  orange:  { badge: 'bg-orange-500/10 text-orange-300 border-orange-500/20', ring: 'border-orange-500/30', dot: 'bg-orange-400' },
  purple:  { badge: 'bg-purple-500/10 text-purple-300 border-purple-500/20', ring: 'border-purple-500/30', dot: 'bg-purple-400' },
  gray:    { badge: 'bg-gray-500/10 text-gray-300 border-gray-500/20', ring: 'border-gray-500/30', dot: 'bg-gray-400' },
}

const CATEGORY_COLORS = {
  WHO:  'bg-violet-500/10 text-violet-300',
  WHAT: 'bg-accent/10 text-accent',
  WHERE: 'bg-blue-500/10 text-blue-300',
  WHEN: 'bg-orange-500/10 text-orange-300',
  HOW:  'bg-green-500/10 text-green-300',
}

function IOCard({ io, color }) {
  const [open, setOpen] = useState(false)
  const c = COLOR_MAP[color]

  return (
    <div className={`rounded-xl border ${c.ring} bg-white/3 transition-all duration-200`}>
      <button
        className="w-full flex items-start gap-3 p-4 text-left cursor-pointer"
        onClick={() => setOpen(v => !v)}
      >
        <span className={`mt-0.5 shrink-0 w-2 h-2 rounded-full ${c.dot} mt-2`} />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-mono text-xs text-gray-500">{io.id}</span>
            <span className="font-semibold text-white text-sm">{io.name}</span>
            <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${CATEGORY_COLORS[io.category] || ''}`}>
              {io.category}
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">{io.desc}</p>
        </div>
        <span className="shrink-0 text-gray-500 mt-1">
          {open ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
        </span>
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-white/5 pt-3">
          <div>
            <p className="text-xs text-gray-500 font-medium mb-1.5">Nyckelattribut</p>
            <div className="flex flex-wrap gap-1.5">
              {io.attributes.map(a => (
                <span key={a} className="px-2 py-0.5 rounded bg-white/5 text-gray-300 font-mono text-xs">{a}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium mb-1.5">Kopplade use case</p>
            <div className="flex flex-wrap gap-1.5">
              {io.useCases.map(u => (
                <span key={u} className={`px-2 py-0.5 rounded border text-xs ${c.badge}`}>{u}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function InformationModel() {
  const [openGroup, setOpenGroup] = useState('observation')
  const totalIOs = IO_GROUPS.reduce((n, g) => n + g.objects.length, 0)

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-10">

      {/* Header */}
      <Reveal>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
              <Layers size={20} className="text-accent" />
            </div>
            <div>
              <p className="text-xs text-accent font-semibold uppercase tracking-widest">RECON · Konceptuell informationsmodell</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">Informationsobjekt</h1>
            </div>
          </div>
          <p className="text-gray-400 max-w-2xl leading-relaxed">
            Konceptuella informationsobjekt (IO-XX) identifierade från behovsworkshoparna 2026-05-20 och 2026-05-29.
            Grundade i IRM-metodiken – varje objekt har ett affärsnamn, en IRM-kategori (WHO/WHAT/WHERE/WHEN/HOW),
            nyckelattribut och koppling till use case.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-edge text-sm text-gray-300">
              <span className="text-white font-semibold">{totalIOs}</span> informationsobjekt
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-edge text-sm text-gray-300">
              <span className="text-white font-semibold">{IO_GROUPS.length}</span> objektgrupper
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20 text-sm text-accent">
              Satellit är primärkälla
            </span>
          </div>
        </div>
      </Reveal>

      {/* Federerad informationsarkitektur – inledning */}
      <Reveal delay={0.04}>
        <div className="rounded-2xl border border-edge bg-white/3 p-6 space-y-5">
          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-2">Federerad informationsarkitektur</p>
            <p className="text-gray-300 text-sm leading-relaxed">
              RECON bygger på en <span className="text-white font-medium">federerad informationsarkitektur</span> – det betyder att ingen enskild aktör äger eller kontrollerar all data. Istället bidrar varje part med sin information från sin egen domän, och delning sker via överenskomna gränssnitt och datakontrakt. Kommunen behåller äganderätten till sina lager; satellitleverantören äger sin rådata; SGU äger grundvattendata. RECON binder ihop dem utan att kopiera in allt på ett ställe.
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-3">Informationsdomäner i RECON</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: 'Observationsdomänen', color: 'text-accent', desc: 'Satelliterna och deras mätningar – SAR, optisk, termisk. Primärkälla för allt som rör förändring, yta och klimat. Ägs av ESA/Copernicus, kommersiella aktörer och på sikt svenska försvarssatelliter.' },
                { label: 'Markdomänen', color: 'text-emerald-300', desc: 'Hur marken ser ut och beter sig – täckning, hårdgjordhet, höjd, fukt. Primärkälla: satellit (Sentinel-1/2) i kombination med Lantmäteriets höjddata. Används av vatten, klimat och stadsbyggnad.' },
                { label: 'Vattendomänen', color: 'text-blue-300', desc: 'Ytvatten, grundvatten, diken, sjöar och översvämningsytor. Primärkälla: Sentinel-1 SAR (ser genom vegetation och moln) + SMHI + SGU. Dominerande tema – 7 av 14 identifierade behov handlar om vatten.' },
                { label: 'Klimat- och vegetationsdomänen', color: 'text-orange-300', desc: 'Temperatur, värmeöar, grönska och träd. Primärkälla: Landsat termisk + Sentinel-2 NDVI. Kopplar samman stadsplanering, hälsa och skogsskötsel i ett gemensamt underlag.' },
                { label: 'Bebyggelse- och fastighetsdomänen', color: 'text-purple-300', desc: 'Fastigheter, byggnader och förändringar i bebyggd miljö. Primärkälla: Lantmäteriets register + höglupplöst satellit för förändringsdetektion. Ankarpunkt för taxe- och tillsynsärenden.' },
                { label: 'Administrativ domän', color: 'text-gray-300', desc: 'Kommungränser, stadsdelar och zoner – den geografiska ram som binder ihop alla andra domäner och möjliggör aggregering och rapportering per område.' },
              ].map(d => (
                <div key={d.label} className="rounded-xl border border-white/5 bg-white/2 p-4">
                  <p className={`text-sm font-semibold mb-1 ${d.color}`}>{d.label}</p>
                  <p className="text-gray-400 text-xs leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-2">Hur domänerna förhåller sig till varandra</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              <span className="text-white font-medium">Observationsdomänen är grunden</span> – utan satellitobservationer finns inget att analysera. Mark- och vegetationsdomänerna är <span className="text-white font-medium">derivat</span>: de räknas fram ur observationerna med hjälp av algoritmer och modeller. Vattendomänen kombinerar satellitobservationer med externa källor (SMHI, SGU) och är därmed <span className="text-white font-medium">tvärgående</span>. Bebyggelse- och fastighetsdomänen är <span className="text-white font-medium">registerbaserad</span> – den kommer från Lantmäteriet och används som ankar när satellitanalys ska kopplas till en specifik fastighet eller adress. Den administrativa domänen är den <span className="text-white font-medium">geografiska behållaren</span> som alla andra domäner rapporterar inom.
            </p>
          </div>
        </div>
      </Reveal>

      {/* IRM-kategoriförklaring */}
      <Reveal delay={0.06}>
        <div className="rounded-xl border border-edge bg-white/3 p-5">
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-3">IRM-kategorier</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(CATEGORY_COLORS).map(([cat, cls]) => (
              <span key={cat} className={`px-3 py-1 rounded-lg text-sm font-medium ${cls}`}>{cat}</span>
            ))}
          </div>
          <p className="text-gray-500 text-xs mt-3">
            WHO = organisation/part · WHAT = sak/resurs · WHERE = plats/zon · WHEN = händelse/tidpunkt · HOW = beräkning/metod
          </p>
        </div>
      </Reveal>

      {/* Objektgrupper */}
      <div className="space-y-4">
        {IO_GROUPS.map((group, i) => {
          const isOpen = openGroup === group.id
          const c = COLOR_MAP[group.color]
          const { Icon } = group
          return (
            <Reveal key={group.id} delay={0.04 * i}>
              <div className={`rounded-2xl border transition-all duration-200 ${isOpen ? `${c.ring} bg-white/3` : 'border-edge bg-white/2'}`}>
                <button
                  className="w-full flex items-center gap-4 p-5 text-left cursor-pointer"
                  onClick={() => setOpenGroup(isOpen ? null : group.id)}
                >
                  <div className={`shrink-0 p-2.5 rounded-xl border ${c.ring} bg-white/5`}>
                    <Icon size={18} className={isOpen ? 'text-white' : 'text-gray-400'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-white">{group.label}</span>
                      <span className={`px-2 py-0.5 rounded border text-xs ${c.badge}`}>{group.sublabel}</span>
                      <span className="text-gray-500 text-xs">{group.objects.length} objekt</span>
                    </div>
                    <p className="text-gray-400 text-sm mt-0.5 truncate">{group.description}</p>
                  </div>
                  <span className="shrink-0 text-gray-500">
                    {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 space-y-3 border-t border-white/5 pt-4">
                    {group.objects.map(io => (
                      <IOCard key={io.id} io={io} color={group.color} />
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          )
        })}
      </div>

      {/* Notering */}
      <Reveal delay={0.2}>
        <div className="rounded-xl border border-edge bg-white/3 p-5 flex gap-3">
          <FlaskConical size={18} className="text-gray-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-medium text-white">Status: utkast under Spiral 1</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Informationsobjekten är identifierade och namngivna men ännu inte formellt godkända.
              IO-specifikationer med fullständiga attribut, relationsdiagram och datakontrakt tas fram
              löpande i Spiral 1–2. Primärkälla för alla observationsobjekt är satellit (Sentinel/Copernicus
              eller kommersiell) i enlighet med ADR-001.
            </p>
          </div>
        </div>
      </Reveal>

    </section>
  )
}
