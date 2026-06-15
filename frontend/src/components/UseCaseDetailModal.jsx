import { useEffect } from 'react'
import {
  X,
  TreePine,
  Satellite,
  Layers,
  Cpu,
  ArrowRight,
  Database,
  MapPin,
  FlaskConical,
  Eye,
  AlertTriangle,
  Leaf,
  Ruler,
  Clock,
  Network,
  Thermometer,
  Sun,
  Wind,
  BarChart3,
  TrendingUp,
  GitBranch,
  Crosshair,
  Zap,
  ExternalLink,
} from 'lucide-react'

/* ─── Hero images per category ────────────────────────────────────────────── */
const CATEGORY_IMAGES = {
  'Skog & jordbruk':
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
  'Urbana miljöer':
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
  'Stadsplanering & samhällsbyggnad':
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80',
  'Miljö & klimat':
    'https://images.unsplash.com/photo-1580982172477-9373ff5a8686?auto=format&fit=crop&w=1200&q=80',
  'Vattenresurser':
    'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80',
  'Krisberedskap':
    'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?auto=format&fit=crop&w=1200&q=80',
  'Infrastruktur':
    'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80',
  'Sammansatta analyser':
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
}

/* ─── Tree information model ───────────────────────────────────────────────── */
/*
 * Kontextdriven trädinformationsmodell baserad på:
 *  - UC-2.15 Urban träd- och grönyteinventering (2026-06-04)
 *  - Behovsmöte SLU 2026-06-11
 *  - Behovsworkshop 2026-06-04
 */
const TREE_INFO_MODEL = {
  sources: [
    { label: 'SkySat 0.5 m', tag: 'Kommersiell', color: 'warning', note: 'Enskilda träd, krondiameter' },
    { label: 'Sentinel-2 NDVI', tag: 'Fri', color: 'success', note: 'Vitalitet, fenologi, stressindikation' },
    { label: 'Lantmäteriets LiDAR', tag: 'Nationell', color: 'accent', note: 'Kronhöjd, trädvolym' },
    { label: 'Boverket krontäckning', tag: 'Nationell', color: 'accent', note: '1.1 m GeoTIFF, träd >3 m' },
    { label: 'Befintlig trädinventering', tag: 'Kommunal', color: 'violet', note: 'Artdata, position, besiktningsnoter' },
  ],
  objects: [
    { id: 'IO-T1', name: 'Trädobjekt', icon: TreePine, desc: 'Position, art, ålder, stamdiameter (fält). Krondiameter möjlig via fjärranalys ≥0.5 m.' },
    { id: 'IO-T2', name: 'Kronhälsa', icon: Leaf, desc: 'NDVI per träd/bestånd, fenologisk avvikelse mot artnorm. Stressindikator som triggar fältbesök.' },
    { id: 'IO-T3', name: 'Trädkrona (Canopy)', icon: Ruler, desc: 'Krontäckning per yta, krondiameter, höjd. Förändring över tidsserie detekterar avverkning och storm.' },
    { id: 'IO-T4', name: 'Riskbedömning', icon: AlertTriangle, desc: 'Prioritetsnivå kombinerat av ålder, art, kronhälsa och exponering (närhet till trafik/byggnader).' },
    { id: 'IO-T5', name: 'Ekosystemvärden', icon: FlaskConical, desc: 'i-Tree-beräkningar: dagvattenfördröjning, CO₂-bindning, luftrening per träd/bestånd.' },
  ],
  outputs: [
    { label: 'Löpande trädinventering', desc: 'Automatisk uppdatering av befintlig inventering utan full återinventering' },
    { label: 'Riskträdsprioriteringslista', desc: 'Satellitbaserad screening prioriterar fältbesök – minskar felavläsningar' },
    { label: 'i-Tree ekosystemvärden', desc: 'Krondiameteruppdateringar håller ekosystemberäkningarna aktuella' },
    { label: 'Krontäckningsuppföljning', desc: 'Kontinuerlig uppföljning mot Naturrestaureringsförordningens mål (baslinje 2024)' },
    { label: 'Skötselplanering', desc: 'Satellitdata som signalsystem: tidig varning om vegetationsstress' },
  ],
  refs: [
    {
      label: 'Boverket – Trädtäckning',
      url: 'https://www.boverket.se/sv/samhallsplanering/sa-planeras-sverige/planeringsfragor/ekosystemtjanster/tradtackning/',
      note: 'Nationell krontäckningsdata, 1.1 m GeoTIFF, träd >3 m. Beställs via FTP. Pågående arbete mot nationellt system.',
      tag: 'Boverket',
    },
    {
      label: 'Trädinventeringskarta – Sundsvall',
      url: 'http://karta.sundsvall.se/tradinventering/',
      note: 'Kommunens publika trädinventeringskarta. Visar nuläget – men fragmenterad: saknar koppling till marktäckning och värmeöar.',
      tag: 'Sundsvalls kommun',
    },
    {
      label: 'i-Tree – ekosystemvärden per träd',
      url: 'https://www.tradforeningen.org/publikationer/i-tree/',
      note: 'Inventeringsmodell som beräknar dagvattenfördröjning, CO₂-bindning och luftrening givet art och krondiameter. Kommunen har redan genomfört beräkning.',
      tag: 'Träd­föreningen / SLU',
    },
    {
      label: 'stadsträd.se – marktäckedata',
      url: 'https://www.stadstrad.se/',
      note: 'Befintligt försök i Sundsvall med marktäckedata och beräknad trädtäckning. Begränsat underlag men utgångspunkt.',
      tag: 'stadsträd.se',
    },
    {
      label: 'Boverket – Naturrestaureringsförordningen',
      url: 'https://www.boverket.se/sv/samhallsplanering/uppdrag/naturrestaurering/',
      note: 'EU-förordning som kräver att krontäckningsgraden i urbana miljöer ökar från 2030. Baslinje 2024 – mätning måste starta nu.',
      tag: 'Boverket / EU',
    },
    {
      label: 'Movium (SLU) – hållbar stadsutveckling',
      url: 'https://movium.slu.se/',
      note: 'SLU:s tankesmedja. Utlysningar vår och höst. Kommunen är samverkanspartner – stark kandidat för Movium-finansiering av UHI + trädinventering.',
      tag: 'Movium / SLU',
    },
  ],
}

/* ─── Technical capabilities per use case category ───────────────────────── */
const TREE_CAPABILITIES = [
  { icon: Eye, label: 'Hög-res bildanalys', desc: 'Krondetektering och krondiameter på enskilda träd kräver ≥0.5 m upplösning (SkySat, Pléiades).' },
  { icon: Clock, label: 'NDVI-tidsserier', desc: 'Vegetationsindex per träd/bestånd vecko- eller månadsvis. Möjliggör fenologianalys och stressdetektering.' },
  { icon: Satellite, label: 'Förändringsdetektion', desc: 'Detektion av avverkning, stormskador och nyplantering via multitemporal jämförelse.' },
  { icon: Layers, label: 'Hybrid-modell (satellit + fält)', desc: 'Satellit screener på bestånds-/områdesnivå och triggar fältbesök – resurseffektivt.' },
  { icon: Network, label: 'i-Tree-integration', desc: 'Satellitbaserade krondata matas in i i-Tree för att hålla ekosystemvärden aktuella utan ny fältinventering.' },
  { icon: MapPin, label: 'Datafusionering', desc: 'Länka primärkartan (geometri), trädinventering (attribut) och marktäckning i ett sammanhållet informationsobjekt.' },
  { icon: AlertTriangle, label: 'Riskzoneringmodell', desc: 'Kombinerar kronhälsa, ålder, artdata och exponeringsfaktorer till prioriteringslista för fältinsatser.' },
  { icon: Database, label: 'Krontäckningsanalys', desc: 'Kvantifiera andel trädkrona per yta mot Boverkets referensdata. Uppföljning mot Naturrestaureringsförordningens krav.' },
]

/* ─── UHI information model ────────────────────────────────────────────────── */
/*
 * Kontextdriven informationsmodell för urbana värmeöar baserad på:
 *  - UC-2.5 Urbana värmeöar (uppdaterad 2026-06-11)
 *  - Behovsmöte med Cecilia, Sundsvalls kommun + SLU 2026-06-11
 *  - Behovsworkshop 2026-06-04
 */
const UHI_INFO_MODEL = {
  sources: [
    { label: 'MSB Värmekartering', tag: 'Nationell', color: 'accent', note: '30 m raster, nationell täckning – baslinje och referens' },
    { label: 'Landsat LST / ECOSTRESS', tag: 'Fri', color: 'success', note: 'Termisk markytetemperatur, tidsserier under värmeböljor' },
    { label: 'Sentinel-2 NDVI', tag: 'Fri', color: 'success', note: 'Vegetationsindex – proxy för grönstrukturens kylande effekt' },
    { label: 'Boverket krontäckning', tag: 'Nationell', color: 'accent', note: '1.1 m GeoTIFF – exakt krontäckning per yta' },
    { label: 'Kommunal trädinventering', tag: 'Kommunal', color: 'violet', note: 'Trädens position, art och krondata kopplade till termisk data' },
  ],
  objects: [
    { id: 'IO-U1', name: 'Värmeöindex (UHI)', icon: Thermometer, desc: 'Relativ temperaturskillnad mot omgivande landsbygd. MSB-raster ger baslinje; Landsat/ECOSTRESS ger löpande lägesbild.' },
    { id: 'IO-U2', name: 'Kylande yta', icon: Leaf, desc: 'Krontäckning och NDVI per yta. Kvantifierar grönstrukturens faktiska kylande bidrag på kvartersnivå.' },
    { id: 'IO-U3', name: 'Hårdgjord yta', icon: Layers, desc: 'Andel hårdgjord yta driver värmeackumulering. Delas med UC-2.2 (dagvatten) – samma klassificering, dubbelt värde.' },
    { id: 'IO-U4', name: 'Värmebaslinje (2026)', icon: Database, desc: 'Dokumenterad referenspunkt som möjliggör 5-årsuppföljning. Utan baslinje nu – ingen möjlighet att bevisa effekt 2031.' },
    { id: 'IO-U5', name: 'Spridningsvägar', icon: GitBranch, desc: 'Hur värmeeffekter rör sig i stadslandskapet och var de kan bromsas. Input till exploateringskonsekvensanalys.' },
  ],
  outputs: [
    { label: 'Nuläges- och hot spot-karta', desc: 'Rankad lista över värmeöar på stadsdelsnivå → kvartersnivå → plats. Centrala torget är känt problemområde.' },
    { label: 'Spridnings- och riskanalys', desc: 'Visualisering av värmeeffekternas spridningsvägar och var grönstruktur kan bryta dem' },
    { label: 'Scenariosimulering (10 år)', desc: 'Konsekvensbedömning av planering/exploatering: vad händer termiskt om en ny stadsdel byggs?' },
    { label: '5-årsuppföljning av åtgärder', desc: 'Mät om planterade träd faktiskt sänkte temperaturen vid nästa jämförbara värmebölja' },
    { label: 'Trippelanalys: UHI + krontäckning + trädinventering', desc: 'MSB-värmekartering + Boverkets krontäckning + kommunens inventering i ett sammanhållet underlag' },
  ],
}

const UHI_CAPABILITIES = [
  { icon: Thermometer, label: 'Termisk satellitanalys', desc: 'Landsat (30 m) och ECOSTRESS (~70 m) ger löpande markytetemperatur. ECOSTRESS är mer frekvent – bättre under aktiva värmeböljor.' },
  { icon: TrendingUp, label: 'Baslinjedokumentation', desc: 'Etablera mätbar referenspunkt 2026 så att effekten av grönskainvesteringar kan isoleras och verifieras om 5 år.' },
  { icon: Sun, label: 'Scenariosimulering', desc: 'Modellera termiska konsekvenser av planerade åtgärder och exploateringar med ~10 års tidshorisont.' },
  { icon: GitBranch, label: 'Spridningsmodellering', desc: 'Kartlägg hur värmeeffekter sprids och identifiera var grönkorridorer, skuggning och vatten kan bryta spridningen.' },
  { icon: Crosshair, label: 'Platssensitiv analys', desc: 'Identifiera underpresterade zoner (låg grönska + hög värmebelastning) för prioritering av insatser.' },
  { icon: Layers, label: 'Ytklassificering', desc: 'Hårdgjord yta driver både värme och dagvatten – samma klassificering nyttjas i UC-2.2 och UC-2.5, dubbelt värde per insats.' },
  { icon: BarChart3, label: 'Tidsserieövervakning', desc: 'Kontinuerlig uppföljning under värmesäsongen – inte bara årsmedel utan dynamik under faktiska värmeböljor.' },
  { icon: Network, label: 'Trippeldatafusion', desc: 'Kombinera MSB-värmekartering, Boverkets krontäckning och kommunens trädinventering i ett gemensamt analysunderlag.' },
]

/* ─── References per use case type ───────────────────────────────────────── */
const UHI_REFS = [
  {
    label: 'MSB – Värmekartering',
    url: 'https://www.msb.se',
    note: 'Heltäckande nationellt raster med 30 m upplösning för urbana värmeöar. Tillgänglig nu – naturlig baslinje.',
    tag: 'MSB',
  },
  {
    label: 'Movium (SLU) – klimatanpassning',
    url: 'https://movium.slu.se/',
    note: 'SLU:s tankesmedja för hållbar stadsutveckling. Utlysningar vår och höst. Kommunen är samverkanspartner – use case 2.5 är stark kandidat.',
    tag: 'Movium / SLU',
  },
  {
    label: 'Boverket – Trädtäckning',
    url: 'https://www.boverket.se/sv/samhallsplanering/sa-planeras-sverige/planeringsfragor/ekosystemtjanster/tradtackning/',
    note: 'Krontäckningsdata 1.1 m GeoTIFF – direkt input till trippelanalysen UHI + grönstruktur + trädinventering.',
    tag: 'Boverket',
  },
  {
    label: 'Copernicus / ECOSTRESS – termisk data',
    url: 'https://ecostress.jpl.nasa.gov/',
    note: 'ECOSTRESS ger termiska bilder med högre tidsupplösning än Landsat – bättre för dynamisk övervakning under aktiva värmeböljor.',
    tag: 'NASA / Copernicus',
  },
]

const GENERIC_CAPABILITIES = [
  { icon: Satellite, label: 'Satellitdatainsamling', desc: 'Automatiserat flöde från Sentinel/Copernicus och kommersiella källor med kvalitetsmärkning.' },
  { icon: Clock, label: 'Tidsserieobservation', desc: 'Konsistenta tidsserier för samma yta möjliggör förändringsdetektion och trendanalys.' },
  { icon: Eye, label: 'Förändringsdetektion', desc: 'Detektera och kvantifiera förändringar i landskapet mellan mätpunkter.' },
  { icon: Layers, label: 'Lägesbild & visualisering', desc: 'Samma underlag presenterat på rätt nivå för ingenjör, handläggare och beslutsfattare.' },
  { icon: Cpu, label: 'AI-klassificering', desc: 'Maskininlärning för marktäckeklassificering med konfidensvärde per objekt.' },
  { icon: Database, label: 'Datadelning', desc: 'Standardiserade gränssnitt (OGC/STAC) för integration med kommunens befintliga system.' },
]

const IS_TREE_CASE = (uc) =>
  /träd|skog|park|kront|grönstr|vegetation|skogssk/i.test(uc.title + ' ' + uc.description)

const IS_UHI_CASE = (uc) =>
  /värme|vhi|uhi|termisk|heat island|temperature|klimatanpassning/i.test(uc.title + ' ' + uc.description)

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function UseCaseDetailModal({ useCase, category, accentColor, onClose, projectUC }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const isTreeCase = IS_TREE_CASE(useCase)
  const isUHICase  = IS_UHI_CASE(useCase)
  const heroImage = CATEGORY_IMAGES[category] || CATEGORY_IMAGES['Sammansatta analyser']

  const infoModel   = isTreeCase ? TREE_INFO_MODEL : isUHICase ? UHI_INFO_MODEL : null
  const capabilities = isTreeCase ? TREE_CAPABILITIES : isUHICase ? UHI_CAPABILITIES : GENERIC_CAPABILITIES

  const tagBg = {
    accent: 'bg-accent/15 text-accent border-accent/25',
    success: 'bg-success/15 text-success border-success/25',
    warning: 'bg-warning/15 text-warning border-warning/25',
    violet: 'bg-violet/15 text-violet border-violet/25',
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-8 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={useCase.title}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-4xl bg-[#0d1117] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">

        {/* ── Hero image ─────────────────────────────────────────────────── */}
        <div className="relative h-64 sm:h-80 overflow-hidden">
          <img
            src={heroImage}
            alt={category}
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/40 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-black/50 text-gray-300 hover:text-white hover:bg-black/70 transition-colors cursor-pointer backdrop-blur-sm"
            aria-label="Stäng"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category badge on image */}
          <div className="absolute bottom-4 left-6">
            <span className="text-xs px-2.5 py-1 rounded-full bg-black/60 text-gray-300 border border-white/10 backdrop-blur-sm font-medium">
              {category}
            </span>
          </div>
        </div>

        {/* ── Content ────────────────────────────────────────────────────── */}
        <div className="p-6 sm:p-8 space-y-10">

          {/* Title + description */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl text-white font-bold mb-4 leading-snug">
              {useCase.title}
            </h2>
            <p className="text-gray-300 leading-relaxed text-base">
              {useCase.description}
            </p>

            {/* Project UC metadata – needs / priority / notes */}
            {projectUC && (
              <div className="mt-6 space-y-3">
                {projectUC.needs && (
                  <div className="p-4 rounded-xl bg-white/3 border border-white/8">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-semibold">Behov &amp; metod</p>
                    <p className="text-sm text-gray-300 leading-relaxed">{projectUC.needs}</p>
                  </div>
                )}
                {projectUC.priority && (
                  <div className="p-4 rounded-xl bg-white/3 border border-white/8">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-semibold">Prioriteringsresonemang</p>
                    <p className="text-sm text-gray-300 leading-relaxed">{projectUC.priority}</p>
                  </div>
                )}
                {projectUC.notes && (
                  <div className="p-4 rounded-xl bg-white/3 border border-white/8">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-semibold">Anteckningar</p>
                    <p className="text-sm text-gray-400 italic leading-relaxed">{projectUC.notes}</p>
                  </div>
                )}
              </div>
            )}

            {/* Behovsbakgrund – tree cases */}
            {isTreeCase && (
              <div className="mt-6 p-5 rounded-xl bg-success/5 border border-success/15">
                <p className="text-xs text-success/70 uppercase tracking-widest mb-3 font-semibold">
                  Behovsbakgrund · Behovsworkshops 2026-05-20 · 2026-05-29 · 2026-06-04 · SLU 2026-06-11
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  Skogsindustrin har arbetat systematiskt med skogsdata i <span className="text-white font-medium">över 100 år</span> och har
                  etablerade metoder, tidserier och nationella program. Städerna saknar motsvarande grund –
                  det finns i stort sett ingen kontinuerlig datainsamling om urbana träd. Det gapet är tydligast
                  när kommunen ska svara på enkla frågor: hur många träd har vi, var mår de sämst och vilka
                  är riskträd? Svaret kräver idag manuell sammanställning från minst tre separata källor som
                  inte pratar med varandra.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  Kommunen har <span className="text-white font-medium">träd i primärkartan</span> (geometri och läge),
                  en separat <span className="text-white font-medium">trädinventering</span> med attributdata per träd,
                  och ytterligare <span className="text-white font-medium">marktäckningsdata</span> i ett tredje system –
                  utan länkning dem emellan. Konsekvensen är att varje analys kräver manuell ihopsamling,
                  vilket gör löpande uppföljning opraktisk. Trädinventeringen är idag ett statiskt dokument.
                  Målet är att göra den till ett <span className="text-white font-medium">levande planeringsverktyg</span>.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  Trycket utifrån ökar. EU:s <span className="text-white font-medium">naturrestaureringsförordning</span> ställer krav
                  på att ingen nettoförlust av grönytor får ske från och med 2024, och att
                  <span className="text-white font-medium"> krontäckningsgraden ska öka till tillfredsställande nivåer från 2030</span>.
                  Det innebär att kommunen behöver löpande mätning – inte ett statiskt snapshot en gång per
                  mandatperiod. 2024 är redan fastslaget som baslinje. Varje exploatering eller förändring
                  måste kunna balanseras och verifieras med mätbara data.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  En nyckelinsikt från behovsworkshoparna är att <span className="text-white font-medium">samma underliggande marktäckeklassificering
                  svarar på flera frågor samtidigt</span>: andelen hårdgjord yta styr dagvattentaxan, andelen
                  grönyta uppfyller naturrestaureringsförordningens krav, krontäckningsgraden är ett
                  EU-rapporteringsmått, och vegetationsindex per träd driver i-Tree-beräkningarna för
                  ekosystemvärden. En investering i hög kvalitets ytklassificering betalar sig mot
                  flera parallella krav och verksamheter.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  Kommunen har redan genomfört <span className="text-white font-medium">i-Tree-beräkningar</span> som räknar ut
                  ett träds dagvattenfördröjning, CO₂-bindning och luftrening utifrån art och krondiameter.
                  Utmaningen är att hålla den beräkningen aktuell – manuell återinventering tar lång tid och
                  inaktuell data ger missvisande ekosystemvärden. Om satellitdata kan leverera uppdaterade
                  krondiametrar kan i-Tree-modellen hållas levande utan full återinventering. Analogin är
                  hur skogsbruket använder <span className="text-white font-medium">PC Skog</span> för att löpande beräkna
                  kollagring – samma logik för urbana träd på beståndsnivå.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  Behovet är tydligast för två verksamhetsgrupper med olika frågor till samma data:
                  <span className="text-white font-medium"> Marksektorn</span> behöver operativt stöd – identifiera riskträd, prioritera
                  fältinsatser och se träd som fäller löven onormalt tidigt (en tidig indikator på stress
                  eller sjukdom). <span className="text-white font-medium">Översiktsplanerare</span> behöver strategisk information –
                  grönstrukturplanering, klimatanpassning, uppfyllelse av naturrestaureringsförordningens
                  krontäckningskrav och långsiktig artsammansättning (inhemska arter, åldersvariation,
                  artblandning för resiliens).
                </p>

                <p className="text-sm text-gray-300 leading-relaxed">
                  Arbetsmodellen som framkommer är en <span className="text-white font-medium">hybrid</span>: satellitdata
                  screener på bestånds- och områdesnivå och identifierar var fördjupning behövs.
                  Fjärranalys triggar fältbesök i stället för att ersätta dem. Fältinventering kvarstår
                  för individnivå – artbestämning, stamdiameter, strukturell hälsa – men läggs dit
                  förändring faktiskt detekteras, inte jämnt fördelat över hela beståndet.
                  Kommunen använder redan detta mönster i sin skogsinventering: satellitdata ger
                  övergripande bild, en person på plats verifierar. Samma hybridlogik ska nu
                  föras in i det urbana trädsystemet.
                </p>
              </div>
            )}

            {/* Behovsbakgrund – UHI cases */}
            {isUHICase && (
              <div className="mt-6 p-5 rounded-xl bg-warning/5 border border-warning/15">
                <p className="text-xs text-warning/70 uppercase tracking-widest mb-3 font-semibold">
                  Behovsbakgrund · Behovsworkshops 2026-05-20 · 2026-05-29 · 2026-06-04 · SLU 2026-06-11
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  Det är känt sedan länge att <span className="text-white font-medium">centrala torget i Sundsvall
                  är ovanligt varmt</span> under sommaren. Det är hårdgjord yta, nästan ingen urban grönska,
                  och värmen sitter kvar länge. Men vad ska kommunen göra åt det – och var ska insatserna
                  börja? Behovet handlar inte om att bekräfta att värmeöar finns, utan om att
                  <span className="text-white font-medium"> prioritera var problemen är mest akuta</span>, förstå
                  hur värme sprider sig och kunna visa att åtgärder faktiskt gör skillnad.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  MSB tillhandahåller nationell värmekartering som ett 30-meters raster – ett bra
                  utgångsläge för att identifiera hot spots. Men det är ett <span className="text-white font-medium">snitt</span>,
                  ett medelvärde, inte en bild av vad som faktiskt händer under en värmebölja.
                  Under de dagar när det verkligen är kritiskt – när äldre och sjuka drabbas –
                  saknas löpande, frekvent mätdata om hur varmt det blir på specifika torg och
                  hårdgjorda ytor. Verksamhetens fråga är: <em>vilka platser behöver vi agera på nu?</em>
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  Problemet är att värmeanalysen inte kan stanna vid stadsgränsen.
                  Kommunen har länge planerat sin skogsskötsel kring en
                  <span className="text-white font-medium"> blandning av barr- och lövträd</span> för att hålla
                  fukten i skogen och minska brandrisken – en etablerad skötselstrategi med
                  aktivt partneravtal. Forskning och verksamhetserfarenhet pekar på att
                  omgivande skogs sammansättning påverkar fukt och temperatur även i angränsande
                  bebyggd miljö. UHI-analysen behöver alltså integrera det periurbana
                  landskapet, inte bara stadskärnan.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  <span className="text-white font-medium">Investeringsargumentet är enkelt men kräver handling nu:</span> om
                  kommunen planterar träd och tillför grönska under 2026–2027, kan vi vid
                  en likvärdig värmebölja om 5 år mäta om temperaturen faktiskt sjunkit
                  på de åtgärdade ytorna? Det kan vi bara om vi
                  <span className="text-white font-medium"> etablerar en baslinje nu</span> – med satellitbaserade
                  temperaturmätningar som utgångspunkt, dokumenterade åtgärder kopplade till
                  plats och tid, och en metod som isolerar effekten av planeringen från
                  naturlig vädervariaton. Utan baslinjen finns ingen möjlighet att bevisa nyttan.
                  Starten är idag.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  Kommunen är <span className="text-white font-medium">samverkanspartner i Moviums
                  (SLU:s tankesmedja) klimatanpassningsprojekt</span>. Det är en strategisk tillgång:
                  Movium prioriterar projekt med nationell generaliserbarhet – metoder som fungerar
                  i Sundsvall ska kunna fungera i Skellefteå, Växjö och Luleå. Det stärker
                  argumentet för satellitdata specifikt, eftersom samma metodik ger
                  enhetlig täckning över hela landet. Movium har utlysningar två gånger per år
                  (vår och höst) – RECON-aktiviteter bör synkas mot den cykeln.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed">
                  Behovet struktureras kring tre dimensioner:
                  <span className="text-white font-medium"> (1) Nulägesanalys och prioritering</span> – var
                  är problemen mest akuta, på stadsdelsnivå ner till kvartersnivå och
                  specifika platser.
                  <span className="text-white font-medium"> (2) Spridnings- och riskanalys</span> – hur rör
                  sig värmen och var kan spridning bromsas med grönska, skugga eller
                  reflekterande material?
                  <span className="text-white font-medium"> (3) Scenariosimulering med ~10 års horisont</span> –
                  konsekvensanalys av planerade exploateringar, nya stadsdelar och
                  klimatanpassningsåtgärder. Beslutsfattare behöver kunna ställa frågan:
                  <em> vad händer med temperaturen i det här kvarteret om vi bygger
                  ett nytt bostadskvarter utan parkyta?</em>
                </p>
              </div>
            )}
          </div>

          {/* ── Information model (tree OR UHI) ───────────────────────── */}
          {infoModel && (
            <div>
              <h3 className="font-display text-lg text-white font-semibold mb-1">
                {isTreeCase ? 'Trädinformationsmodell' : 'Informationsmodell – urbana värmeöar'}
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                {isTreeCase
                  ? 'Kontextdriven modell för urban trädinventering – baserad på RECON informationsobjekt och behovsworkshops'
                  : 'Kontextdriven modell för UHI-analys – datakällor, informationsobjekt och tillämpningar i ett flöde'}
              </p>

              {/* Flow: Sources → Objects → Outputs */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 items-start">

                {/* ── Col 1: Data sources ─────────────────────────────── */}
                <div className="space-y-2">
                  <p className="text-xs text-gray-600 uppercase tracking-widest font-semibold mb-3">Datakällor</p>
                  {infoModel.sources.map((src) => (
                    <div
                      key={src.label}
                      className={`p-3 rounded-xl border text-xs ${
                        src.color === 'warning' ? 'bg-warning/5 border-warning/20' :
                        src.color === 'success' ? 'bg-success/5 border-success/20' :
                        src.color === 'violet'  ? 'bg-violet/5 border-violet/20'  :
                                                   'bg-accent/5 border-accent/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-white">{src.label}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                          src.color === 'warning' ? 'text-warning' :
                          src.color === 'success' ? 'text-success' :
                          src.color === 'violet'  ? 'text-violet'  :
                                                     'text-accent'
                        }`}>{src.tag}</span>
                      </div>
                      <p className="text-gray-500 leading-snug">{src.note}</p>
                    </div>
                  ))}
                </div>

                {/* Arrow */}
                <div className="hidden lg:flex flex-col items-center justify-center pt-10 px-2">
                  <ArrowRight className="w-5 h-5 text-gray-600" />
                </div>

                {/* ── Col 2: Information objects ──────────────────────── */}
                <div className="space-y-2">
                  <p className="text-xs text-gray-600 uppercase tracking-widest font-semibold mb-3">Informationsobjekt</p>
                  {infoModel.objects.map((obj) => {
                    const Icon = obj.icon
                    return (
                      <div
                        key={obj.id}
                        className="p-3 rounded-xl bg-surface border border-white/8 text-xs"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className={`w-3.5 h-3.5 shrink-0 ${isUHICase ? 'text-warning' : 'text-success'}`} />
                          <span className="font-semibold text-white">{obj.name}</span>
                          <span className="text-gray-600 ml-auto font-mono text-[10px]">{obj.id}</span>
                        </div>
                        <p className="text-gray-500 leading-snug">{obj.desc}</p>
                      </div>
                    )
                  })}
                </div>

                {/* Arrow */}
                <div className="hidden lg:flex flex-col items-center justify-center pt-10 px-2">
                  <ArrowRight className="w-5 h-5 text-gray-600" />
                </div>

                {/* ── Col 3: Outputs/Applications ─────────────────────── */}
                <div className="space-y-2">
                  <p className="text-xs text-gray-600 uppercase tracking-widest font-semibold mb-3">Tillämpningar</p>
                  {infoModel.outputs.map((out) => (
                    <div
                      key={out.label}
                      className={`p-3 rounded-xl text-xs border ${
                        isUHICase
                          ? 'bg-warning/5 border-warning/15'
                          : 'bg-success/5 border-success/15'
                      }`}
                    >
                      <p className="font-semibold text-white mb-1">{out.label}</p>
                      <p className="text-gray-500 leading-snug">{out.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Model-specific footer note */}
              {isTreeCase && (
                <div className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/15">
                  <Network className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  <p className="text-sm text-gray-400 leading-relaxed">
                    <span className="text-white font-medium">Hybrid-modell:</span> Satellitdata fungerar som
                    screeningverktyg på bestånds- och områdesnivå. Fältinventering förblir nödvändig för artbestämning,
                    stamdiameter och strukturell hälsa på individnivå. Kombinationen ger en resurseffektiv ansats där
                    satellit triggar fältbesök.
                  </p>
                </div>
              )}
              {isUHICase && (
                <div className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-warning/5 border border-warning/15">
                  <Zap className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                  <p className="text-sm text-gray-400 leading-relaxed">
                    <span className="text-white font-medium">Trippelanalys:</span> MSB-värmekartering (baslinje) +
                    Boverkets krontäckning (grönstruktur) + kommunens trädinventering (artdata) kombineras i ett
                    sammanhållet underlag. Hårdgjord yta delas med UC-2.2 (dagvatten) – dubbelt värde per datainsamling.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ── Technical capabilities ─────────────────────────────────── */}
          <div>
            <h3 className="font-display text-lg text-white font-semibold mb-1">
              Tekniska förmågor att lösa
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              Förmågor som plattformen måste ha för att realisera detta use case
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {capabilities.map((cap, i) => {
                const Icon = cap.icon
                return (
                  <div
                    key={i}
                    className="flex gap-3 p-4 rounded-xl bg-surface border border-white/6 hover:border-white/12 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">{cap.label}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{cap.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── Data sources ───────────────────────────────────────────── */}
          {useCase.sources && useCase.sources.length > 0 && (
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-3 font-semibold">Datakällor i detta use case</p>
              <div className="flex flex-wrap gap-2">
                {useCase.sources.map((src, si) => (
                  <span
                    key={si}
                    className="text-xs px-3 py-1.5 rounded-lg bg-accent/8 text-accent border border-accent/15 font-medium"
                  >
                    {src}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* ── References ─────────────────────────────────────────────── */}
          {(isTreeCase || isUHICase) && (() => {
            const refs = isTreeCase ? TREE_INFO_MODEL.refs : UHI_REFS
            return (
              <div>
                <h3 className="font-display text-lg text-white font-semibold mb-1">
                  Referenser &amp; datakällor
                </h3>
                <p className="text-sm text-gray-500 mb-5">
                  Källor nämnda i behovsworkshops och behovsmöten – där informationen finns idag
                </p>
                <div className="space-y-2">
                  {refs.map((ref) => (
                    <a
                      key={ref.url}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-white/6 hover:border-white/18 hover:bg-white/3 transition-all group"
                    >
                      <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-sm font-semibold text-white group-hover:text-accent transition-colors">
                            {ref.label}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/6 text-gray-500 font-medium">
                            {ref.tag}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed">{ref.note}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )
          })()}
        </div>
      </div>
    </div>
  )
}
