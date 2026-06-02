import { useState } from 'react'
import {
  Target,
  ClipboardList,
  Users,
  AlertTriangle,
  CheckCircle2,
  Circle,
  Clock,
  ChevronDown,
  ChevronRight,
  Droplets,
  TreePine,
  Building2,
  Thermometer,
  Network,
  Database,
  ArrowRight,
  Flag,
  Zap,
  Link,
  X,
} from 'lucide-react'
import Reveal from './Reveal'

// ── Sprint-metadata ──────────────────────────────────────────────────────────

const SPRINT_META = {
  spiral: 'Spiral 1',
  sprint: 'Sprint 2',
  goal: 'Leverera första skarpa satellitanalysen för vattenklustret och etablera teknisk insamlingspipeline',
  period: '16 jun – 11 jul 2026',
  veckor: 'v.25–v.28',
  team: ['Malin Lampa', 'Lena', 'Andreasz', 'TBD – Datatekniker', 'TBD – GIS-analytiker'],
  capacity: 60, // procent av full kapacitet
  previousSprint: 'Sprint 1 – Behovsanalys & workshopresultat (55 % klar)',
}

// ── Backlog-items ────────────────────────────────────────────────────────────

const STATUS_META = {
  backlog:    { label: 'Backlog',   color: 'text-white/30',   bg: 'bg-white/5',      border: 'border-white/10',     dot: 'bg-white/20' },
  redo:       { label: 'Redo',      color: 'text-accent',     bg: 'bg-accent/5',     border: 'border-accent/20',    dot: 'bg-accent' },
  pagar:      { label: 'Pågår',     color: 'text-warning',    bg: 'bg-warning/5',    border: 'border-warning/20',   dot: 'bg-warning' },
  review:     { label: 'Granskning',color: 'text-violet',     bg: 'bg-violet/5',     border: 'border-violet/20',    dot: 'bg-violet' },
  klart:      { label: 'Klart',     color: 'text-success',    bg: 'bg-success/5',    border: 'border-success/20',   dot: 'bg-success' },
}

const PRIO_META = {
  kritisk: { label: 'Kritisk', cls: 'text-rose   bg-rose/10   border-rose/20' },
  hog:     { label: 'Hög',     cls: 'text-warning bg-warning/10 border-warning/20' },
  medium:  { label: 'Medium',  cls: 'text-accent  bg-accent/10  border-accent/20' },
  lag:     { label: 'Låg',     cls: 'text-white/30 bg-white/5   border-white/10' },
}

const ITEMS = [
  // ── Vattenklustret ──────────────────────────────────────────────────────
  {
    id: 'WS-20100',
    epic: true,
    title: 'EPIC – Vattenkluster: Sentinel-1 pipeline för dikeskartläggning',
    cluster: 'Vatten',
    Icon: Droplets,
    color: 'accent',
    status: 'redo',
    prio: 'kritisk',
    owner: 'TBD – Datatekniker',
    points: 13,
    dor: ['Use case-specifikation godkänd av Lena', 'AOI (area of interest) definierat för Sundsvall', 'Copernicus-avtal bekräftat'],
    blockers: [],
    deps: ['WS-20050'],
    desc: 'Etablera automatiserad insamlingspipeline för Sentinel-1 SAR-data. Leverera första förändringskarta för dikesnätverket.',
    tasks: [
      { id: 'WS-20101', title: 'Sätt upp STAC-ingress för Sentinel-1 GRD-data', status: 'redo', pts: 3 },
      { id: 'WS-20102', title: 'Definiera AOI och filtrera för Sundsvalls distrikt', status: 'redo', pts: 2 },
      { id: 'WS-20103', title: 'Implementera SAR-förbehandling (kalibrering, speckle-filter)', status: 'backlog', pts: 5 },
      { id: 'WS-20104', title: 'Generera första flödeskarta och validera mot befintligt dikeslager', status: 'backlog', pts: 3 },
    ],
  },
  {
    id: 'WS-20110',
    epic: false,
    title: 'Sentinel-2 NDWI-analys – vattenutbredning Sidsjön & bäckar',
    cluster: 'Vatten',
    Icon: Droplets,
    color: 'accent',
    status: 'redo',
    prio: 'hog',
    owner: 'TBD – GIS-analytiker',
    points: 5,
    dor: ['Shapefiler för testområden klara', 'Sentinel-2 L2A-tillgång verifierad'],
    blockers: [],
    deps: ['WS-20100'],
    desc: 'Beräkna NDWI-index för vattenklustrets testområden. Producera tidsserie som visualiseras i frontenden.',
    tasks: [
      { id: 'WS-20111', title: 'Ladda ner och filtrera Sentinel-2 L2A för maj–jun 2026', status: 'redo', pts: 1 },
      { id: 'WS-20112', title: 'Beräkna NDWI per testpolygon och exportera som GeoTIFF/GeoJSON', status: 'backlog', pts: 2 },
      { id: 'WS-20113', title: 'Integrera NDWI-lager i OGC STAC-katalog', status: 'backlog', pts: 2 },
    ],
  },

  // ── Urbana värmeöar ─────────────────────────────────────────────────────
  {
    id: 'WS-20200',
    epic: false,
    title: 'UHI-pilotanalys – Landsat 9 termisk för Sundsvalls tätort',
    cluster: 'Klimat',
    Icon: Thermometer,
    color: 'rose',
    status: 'redo',
    prio: 'hog',
    owner: 'TBD – GIS-analytiker',
    points: 8,
    dor: ['Kontakt etablerad med Movium/SLU', 'Definierat jämförelseperiod (sommar 2024 vs 2025)'],
    blockers: ['SLU-uppdrag ej bekräftat – påverkar om analysen bör göras generellt'],
    deps: [],
    desc: 'Producera en relativ UHI-karta (ytemperaturdifferens) för tätorten. Underlag för Movium-samverkan och klimatanpassningsstrategi.',
    tasks: [
      { id: 'WS-20201', title: 'Ladda ner Landsat 9 Band 10 (termisk) för sommarmånaderna', status: 'redo', pts: 1 },
      { id: 'WS-20202', title: 'Konvertera till yttemperatur (LST) och normalisera', status: 'backlog', pts: 3 },
      { id: 'WS-20203', title: 'Overlay mot NDVI-lager (grönyta/hårdyta)', status: 'backlog', pts: 2 },
      { id: 'WS-20204', title: 'Visualisera och exportera för Movium-rapport', status: 'backlog', pts: 2 },
    ],
  },

  // ── Teknisk infrastruktur ───────────────────────────────────────────────
  {
    id: 'WS-20050',
    epic: false,
    title: 'Källgodkännande & insamlingsavtal – register och flöde',
    cluster: 'Governance',
    Icon: Database,
    color: 'violet',
    status: 'pagar',
    prio: 'kritisk',
    owner: 'Malin Lampa',
    points: 5,
    dor: ['Governance-ramverk från Sprint 1 fastställt'],
    blockers: [],
    deps: [],
    desc: 'Upprätta register över datakällor med ägarskap och licenstyp. Säkerställ att Copernicus-villkor täcker kommunal vidaredistribution.',
    tasks: [
      { id: 'WS-20051', title: 'Komplettera tillgångsregister (Sentinel, Lantmäteriet, SGU)', status: 'pagar', pts: 2 },
      { id: 'WS-20052', title: 'Verifiera ESA/Copernicus-villkor för kommunal vidaredistribution', status: 'pagar', pts: 1 },
      { id: 'WS-20053', title: 'Godkännandeflöde: vem signerar per källtyp', status: 'backlog', pts: 2 },
    ],
  },
  {
    id: 'WS-20060',
    epic: false,
    title: 'OGC STAC-katalog – grundkonfiguration och testinmatning',
    cluster: 'Infrastruktur',
    Icon: Network,
    color: 'success',
    status: 'backlog',
    prio: 'hog',
    owner: 'TBD – Datatekniker',
    points: 8,
    dor: ['Server/miljö provisionerad', 'WS-20050 avklarat'],
    blockers: ['Miljö ej provisionerad'],
    deps: ['WS-20050'],
    desc: 'Sätt upp STAC-katalogen som gemensam ingångspunkt för alla bearbetade dataset. Mata in testdata från vattenklustret.',
    tasks: [
      { id: 'WS-20061', title: 'Installera och konfigurera STAC API (stac-fastapi / pgstac)', status: 'backlog', pts: 3 },
      { id: 'WS-20062', title: 'Skapa STAC-collections för Sentinel-1 och Sentinel-2', status: 'backlog', pts: 2 },
      { id: 'WS-20063', title: 'Mata in testdata och validera sökning per area/tidsintervall', status: 'backlog', pts: 3 },
    ],
  },

  // ── Bygglov ─────────────────────────────────────────────────────────────
  {
    id: 'WS-20300',
    epic: false,
    title: 'Bygglovstillsyn – indikationslager (Sentinel-2 förändringsdetektering)',
    cluster: 'Stadsbyggnad',
    Icon: Building2,
    color: 'warning',
    status: 'backlog',
    prio: 'medium',
    owner: 'TBD – GIS-analytiker',
    points: 5,
    dor: ['Befintliga bygglovspolygoner exporterade från kommunens system', 'Use case-beskrivning godkänd av bygglovsenheten'],
    blockers: ['Väntar på svar från bygglovsenheten om format/API'],
    deps: ['WS-20060'],
    desc: 'Testa Sentinel-2 förändringsdetektering mot bygglovspolygoner. Leverera ett indikationslager som visar var förändring skett sedan senaste beslutet.',
    tasks: [
      { id: 'WS-20301', title: 'Exportera bygglovspolygoner och matcha mot STAC-raster', status: 'backlog', pts: 2 },
      { id: 'WS-20302', title: 'Kör diff mot senaste bygglovsdatum per polygon', status: 'backlog', pts: 2 },
      { id: 'WS-20303', title: 'Presentera indikationslager i Origo Map-testinstans', status: 'backlog', pts: 1 },
    ],
  },

  // ── Kompetens & metadata ────────────────────────────────────────────────
  {
    id: 'WS-20400',
    epic: false,
    title: 'Datakännedom & metadata – arbetspaket 2.11',
    cluster: 'Kompetens',
    Icon: ClipboardList,
    color: 'accent',
    status: 'backlog',
    prio: 'medium',
    owner: 'Malin Lampa',
    points: 3,
    dor: [],
    blockers: [],
    deps: ['WS-20050'],
    desc: 'Inventera befintliga GIS-lager och komplettera med ägarskap, aktualitet och satellitpotential. Grunden för att kunna koppla satellitresultat till kommunens egna geodata.',
    tasks: [
      { id: 'WS-20401', title: 'Genomför inventeringsintervju med GIS-enheten', status: 'backlog', pts: 1 },
      { id: 'WS-20402', title: 'Komplettera GIS-layers-tabell i TechnicalArchitecture med ägarskapskolumn', status: 'backlog', pts: 1 },
      { id: 'WS-20403', title: 'Publicera inventering som öppen STAC-metadata', status: 'backlog', pts: 1 },
    ],
  },
]

// ── Definition of Ready ──────────────────────────────────────────────────────

const DOR_CRITERIA = [
  { text: 'Use case-beskrivning skriven och godkänd av verksamhetsägare', done: true },
  { text: 'Acceptanskriterier definierade (vad räknas som "klart"?)', done: true },
  { text: 'Datakällor och licenser bekräftade', done: false },
  { text: 'Teknisk miljö provisionerad (server, STAC, lagring)', done: false },
  { text: 'AOI (geografiskt område) fastställt och exporterat', done: true },
  { text: 'Ägare och utförare tilldelade', done: false },
  { text: 'Beroenden och blockers dokumenterade', done: true },
  { text: 'Story points estimerade av hela teamet', done: false },
]

// ── Beroendekarta ────────────────────────────────────────────────────────────

const DEPS = [
  { from: 'WS-20100', fromLabel: 'SAR pipeline (dikeskartläggning)', to: 'WS-20050', toLabel: 'Källgodkännande & avtal', type: 'beror_pa' },
  { from: 'WS-20110', fromLabel: 'NDWI-analys', to: 'WS-20100', toLabel: 'SAR pipeline', type: 'beror_pa' },
  { from: 'WS-20060', fromLabel: 'STAC-katalog', to: 'WS-20050', toLabel: 'Källgodkännande & avtal', type: 'beror_pa' },
  { from: 'WS-20300', fromLabel: 'Bygglovstillsyn', to: 'WS-20060', toLabel: 'STAC-katalog', type: 'beror_pa' },
  { from: 'WS-20400', fromLabel: 'Datakännedom & metadata', to: 'WS-20050', toLabel: 'Källgodkännande & avtal', type: 'beror_pa' },
]

// ── Risklogg (sprint-specifik) ───────────────────────────────────────────────

const RISKS = [
  { id: 'R-S1', level: 'hog', text: 'Miljö ej provisionerad i tid – blockerar WS-20060 och nedström pipeline', mitigation: 'Eskalera till styrgrupp om ej klart v.24' },
  { id: 'R-S2', level: 'hog', text: 'Datatekniker och GIS-analytiker ej tillsatta – kapacitet 60 %', mitigation: 'Prioritera WS-20050 och WS-20100 med befintliga resurser; skjut WS-20300' },
  { id: 'R-S3', level: 'medel', text: 'SLU/Movium-uppdrag oklart – kan påverka UHI-analysen scope', mitigation: 'Kör UHI-piloten generell; justera om SLU-uppdrag bekräftas' },
  { id: 'R-S4', level: 'lag', text: 'Bygglovsenheten svarar inte – WS-20300 blockeras', mitigation: 'Flytta WS-20300 till Sprint 3 om svar uteblir' },
]

const RISK_COLORS = {
  hog:   { dot: 'bg-rose',    text: 'text-rose',    label: 'Hög',   badge: 'bg-rose/10 border-rose/20 text-rose' },
  medel: { dot: 'bg-warning', text: 'text-warning', label: 'Medel', badge: 'bg-warning/10 border-warning/20 text-warning' },
  lag:   { dot: 'bg-success', text: 'text-success', label: 'Låg',   badge: 'bg-success/10 border-success/20 text-success' },
}

const ITEM_COLORS = {
  accent:  { icon: 'text-accent',  bg: 'bg-accent/10',  border: 'border-accent/20' },
  success: { icon: 'text-success', bg: 'bg-success/10', border: 'border-success/20' },
  violet:  { icon: 'text-violet',  bg: 'bg-violet/10',  border: 'border-violet/20' },
  warning: { icon: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
  rose:    { icon: 'text-rose',    bg: 'bg-rose/10',    border: 'border-rose/20' },
}

// ── Hjälpfunktioner ──────────────────────────────────────────────────────────

function totalPoints(items) {
  return items.reduce((s, i) => s + i.points, 0)
}
function pointsByStatus(items, status) {
  return items.filter(i => i.status === status).reduce((s, i) => s + i.points, 0)
}

// ── Subkomponenter ───────────────────────────────────────────────────────────

function ItemCard({ item, onOpen }) {
  const s = STATUS_META[item.status]
  const p = PRIO_META[item.prio]
  const c = ITEM_COLORS[item.color] || ITEM_COLORS.accent
  const Icon = item.Icon
  return (
    <button
      onClick={() => onOpen(item)}
      className={`w-full text-left p-4 rounded-xl border ${s.border} ${s.bg} hover:brightness-110 transition-all duration-200 group`}
    >
      <div className="flex items-start gap-3">
        <div className={`shrink-0 w-7 h-7 rounded-lg ${c.bg} ${c.icon} flex items-center justify-center mt-0.5`}>
          <Icon className="w-3.5 h-3.5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-white/30 text-[10px] font-mono">{item.id}</span>
            {item.epic && (
              <span className="text-[9px] bg-accent/15 text-accent border border-accent/20 px-1.5 py-0.5 rounded-full font-medium uppercase tracking-wide">Epic</span>
            )}
            <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-medium ${p.cls}`}>{p.label}</span>
          </div>
          <p className="text-white/85 text-sm font-medium leading-snug mb-2 group-hover:text-white transition-colors">{item.title}</p>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-medium ${s.color} flex items-center gap-1.5`}>
              <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
              {s.label}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-white/30 text-xs">{item.owner?.split(' ')[0]}</span>
              <span className="text-white/25 text-xs font-mono">{item.points} p</span>
            </div>
          </div>
          {item.blockers.length > 0 && (
            <div className="mt-2 flex items-center gap-1 text-rose text-xs">
              <X className="w-3 h-3" />
              <span>{item.blockers.length} blocker{item.blockers.length > 1 ? 's' : ''}</span>
            </div>
          )}
          {item.tasks.length > 0 && (
            <div className="mt-2">
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-success/50 rounded-full transition-all"
                  style={{ width: `${(item.tasks.filter(t => t.status === 'klart').length / item.tasks.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </button>
  )
}

function ItemModal({ item, onClose }) {
  if (!item) return null
  const s = STATUS_META[item.status]
  const p = PRIO_META[item.prio]
  const c = ITEM_COLORS[item.color] || ITEM_COLORS.accent
  const Icon = item.Icon
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl bg-surface border border-edge rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-6 border-b border-edge sticky top-0 bg-surface z-10">
          <div className="flex items-start gap-3">
            <div className={`shrink-0 w-9 h-9 rounded-xl ${c.bg} ${c.icon} flex items-center justify-center mt-0.5`}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-white/30 text-xs font-mono">{item.id}</span>
                {item.epic && <span className="text-[9px] bg-accent/15 text-accent border border-accent/20 px-1.5 py-0.5 rounded-full font-medium uppercase tracking-wide">Epic</span>}
                <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${p.cls}`}>{p.label}</span>
                <span className={`text-xs font-medium ${s.color} flex items-center gap-1.5`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                  {s.label}
                </span>
              </div>
              <h3 className="text-white font-semibold text-base leading-snug">{item.title}</h3>
            </div>
          </div>
          <button onClick={onClose} className="shrink-0 p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/10 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Meta row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white/3 border border-edge p-3">
              <p className="text-white/30 text-[10px] uppercase tracking-widest mb-1">Ägare</p>
              <p className="text-white/80 text-xs font-medium">{item.owner}</p>
            </div>
            <div className="rounded-xl bg-white/3 border border-edge p-3">
              <p className="text-white/30 text-[10px] uppercase tracking-widest mb-1">Story points</p>
              <p className="text-white/80 text-xs font-medium font-mono">{item.points} p</p>
            </div>
            <div className="rounded-xl bg-white/3 border border-edge p-3">
              <p className="text-white/30 text-[10px] uppercase tracking-widest mb-1">Kluster</p>
              <p className="text-white/80 text-xs font-medium">{item.cluster}</p>
            </div>
          </div>

          {/* Beskrivning */}
          <div>
            <p className="text-white/40 text-[10px] uppercase tracking-widest mb-2">Beskrivning</p>
            <p className="text-white/65 text-sm leading-relaxed">{item.desc}</p>
          </div>

          {/* Tasks */}
          {item.tasks.length > 0 && (
            <div>
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-2">Deluppgifter</p>
              <div className="space-y-1.5">
                {item.tasks.map(t => {
                  const ts = STATUS_META[t.status]
                  return (
                    <div key={t.id} className={`flex items-center gap-3 px-3 py-2 rounded-lg border ${ts.border} ${ts.bg}`}>
                      {t.status === 'klart'
                        ? <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                        : <Circle className="w-3.5 h-3.5 text-white/20 shrink-0" />
                      }
                      <span className="text-xs text-white/70 flex-1">{t.title}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`text-xs ${ts.color}`}>{ts.label}</span>
                        <span className="text-white/20 text-xs font-mono">{t.pts}p</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Definition of Ready */}
          {item.dor.length > 0 && (
            <div>
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-2">Redo-kriterier (DoR)</p>
              <ul className="space-y-1.5">
                {item.dor.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-white/55">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Blockers */}
          {item.blockers.length > 0 && (
            <div>
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-2">Blockers</p>
              <ul className="space-y-1.5">
                {item.blockers.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-rose/80 bg-rose/5 border border-rose/15 rounded-lg px-3 py-2">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Beroenden */}
          {item.deps.length > 0 && (
            <div>
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-2">Beroenden</p>
              <div className="flex flex-wrap gap-2">
                {item.deps.map(d => (
                  <span key={d} className="text-xs bg-violet/10 border border-violet/20 text-violet px-2.5 py-1 rounded-lg font-mono flex items-center gap-1.5">
                    <Link className="w-3 h-3" />{d}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Huvudkomponent ───────────────────────────────────────────────────────────

export default function PreSprintBoard() {
  const [activeView, setActiveView] = useState('board')
  const [openItem, setOpenItem] = useState(null)
  const [expandedSection, setExpandedSection] = useState('dor')

  const total = totalPoints(ITEMS)
  const klart = pointsByStatus(ITEMS, 'klart')
  const pagar = pointsByStatus(ITEMS, 'pagar')
  const redo  = pointsByStatus(ITEMS, 'redo')
  const backlog = pointsByStatus(ITEMS, 'backlog')

  const COLUMNS = ['backlog', 'redo', 'pagar', 'review', 'klart']
  const byStatus = Object.fromEntries(COLUMNS.map(s => [s, ITEMS.filter(i => i.status === s)]))

  return (
    <section className="py-16 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <Reveal>
          <div className="mb-8">
            <p className="text-accent/80 text-xs tracking-[0.25em] uppercase font-body mb-3">
              Pre-sprint planering · {SPRINT_META.spiral}
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">
              {SPRINT_META.sprint} – Detaljplanering
            </h2>
            <p className="text-white/45 text-sm max-w-2xl">{SPRINT_META.goal}</p>
          </div>
        </Reveal>

        {/* Sprint-meta-bar */}
        <Reveal delay={0.04}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            <div className="rounded-xl border border-edge bg-surface/40 p-4">
              <p className="text-white/35 text-[10px] uppercase tracking-widest mb-1.5">Period</p>
              <p className="text-white/80 text-sm font-medium">{SPRINT_META.period}</p>
              <p className="text-white/30 text-xs mt-0.5">{SPRINT_META.veckor}</p>
            </div>
            <div className="rounded-xl border border-edge bg-surface/40 p-4">
              <p className="text-white/35 text-[10px] uppercase tracking-widest mb-1.5">Kapacitet</p>
              <p className="text-white/80 text-sm font-medium">{SPRINT_META.capacity} %</p>
              <div className="mt-1 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-warning/60 rounded-full" style={{ width: `${SPRINT_META.capacity}%` }} />
              </div>
            </div>
            <div className="rounded-xl border border-edge bg-surface/40 p-4">
              <p className="text-white/35 text-[10px] uppercase tracking-widest mb-1.5">Story points</p>
              <p className="text-white/80 text-sm font-medium">{total} totalt</p>
              <p className="text-white/30 text-xs mt-0.5">{klart + pagar} aktiva · {backlog} backlog</p>
            </div>
            <div className="rounded-xl border border-edge bg-surface/40 p-4">
              <p className="text-white/35 text-[10px] uppercase tracking-widest mb-1.5">Blockers</p>
              <p className={`text-sm font-medium ${ITEMS.some(i => i.blockers.length > 0) ? 'text-rose' : 'text-success'}`}>
                {ITEMS.reduce((s, i) => s + i.blockers.length, 0)} aktiva
              </p>
              <p className="text-white/30 text-xs mt-0.5">
                {RISKS.filter(r => r.level === 'hog').length} högrisk-poster
              </p>
            </div>
          </div>
        </Reveal>

        {/* View toggle */}
        <Reveal delay={0.06}>
          <div className="flex items-center gap-1 mb-6 border-b border-edge pb-4">
            {[
              { id: 'board', label: 'Board-vy' },
              { id: 'list',  label: 'Listvy' },
              { id: 'dor',   label: 'Definition of Ready' },
              { id: 'risks', label: 'Risker & beroenden' },
            ].map(v => (
              <button
                key={v.id}
                onClick={() => setActiveView(v.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeView === v.id
                    ? 'bg-accent/10 border border-accent/30 text-accent'
                    : 'text-white/40 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* ── Board-vy ── */}
        {activeView === 'board' && (
          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {COLUMNS.map(col => {
                const s = STATUS_META[col]
                const colItems = byStatus[col]
                const colPts = colItems.reduce((sum, i) => sum + i.points, 0)
                return (
                  <div key={col} className="flex flex-col gap-2">
                    {/* Column header */}
                    <div className={`flex items-center justify-between px-3 py-2 rounded-xl border ${s.border} ${s.bg}`}>
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                        <span className={`text-xs font-medium ${s.color}`}>{s.label}</span>
                      </div>
                      <span className="text-white/25 text-xs font-mono">{colPts}p</span>
                    </div>
                    {/* Cards */}
                    <div className="flex flex-col gap-2">
                      {colItems.map(item => (
                        <ItemCard key={item.id} item={item} onOpen={setOpenItem} />
                      ))}
                      {colItems.length === 0 && (
                        <div className="h-16 rounded-xl border border-dashed border-white/5 flex items-center justify-center">
                          <span className="text-white/15 text-xs">—</span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        )}

        {/* ── Listvy ── */}
        {activeView === 'list' && (
          <Reveal delay={0.08}>
            <div className="space-y-2">
              {ITEMS.map(item => {
                const s = STATUS_META[item.status]
                const p = PRIO_META[item.prio]
                const c = ITEM_COLORS[item.color] || ITEM_COLORS.accent
                const Icon = item.Icon
                return (
                  <button
                    key={item.id}
                    onClick={() => setOpenItem(item)}
                    className="w-full text-left flex items-center gap-4 px-4 py-3.5 rounded-xl border border-edge bg-surface/40 hover:bg-surface hover:border-edge-light transition-all duration-200 group"
                  >
                    <div className={`shrink-0 w-8 h-8 rounded-lg ${c.bg} ${c.icon} flex items-center justify-center`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-white/25 text-xs font-mono w-20 shrink-0">{item.id}</span>
                    <span className="flex-1 text-sm text-white/80 font-medium leading-snug group-hover:text-white transition-colors">{item.title}</span>
                    {item.epic && (
                      <span className="shrink-0 text-[9px] bg-accent/15 text-accent border border-accent/20 px-1.5 py-0.5 rounded-full font-medium uppercase tracking-wide">Epic</span>
                    )}
                    <span className={`shrink-0 hidden sm:flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border font-medium ${p.cls}`}>{p.label}</span>
                    <span className={`shrink-0 hidden md:flex items-center gap-1.5 text-xs font-medium ${s.color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                      {s.label}
                    </span>
                    <span className="shrink-0 text-white/25 text-xs font-mono w-8 text-right">{item.points}p</span>
                    <ChevronRight className="shrink-0 w-4 h-4 text-white/15 group-hover:text-white/40 transition-colors" />
                  </button>
                )
              })}
            </div>
          </Reveal>
        )}

        {/* ── Definition of Ready ── */}
        {activeView === 'dor' && (
          <Reveal delay={0.08}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* DoR-checklista */}
              <div className="rounded-2xl border border-edge bg-surface/40 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Flag className="w-4 h-4 text-accent" />
                  <h3 className="text-white/80 text-sm font-semibold uppercase tracking-widest">Definition of Ready</h3>
                </div>
                <p className="text-white/45 text-xs mb-5 leading-relaxed">
                  En story/uppgift tas inte in i sprinten förrän dessa kriterier är uppfyllda. Ofärdiga items stannar i backlog tills dess.
                </p>
                <ul className="space-y-3">
                  {DOR_CRITERIA.map((c, i) => (
                    <li key={i} className={`flex items-start gap-3 px-3 py-2.5 rounded-xl border ${c.done ? 'border-success/20 bg-success/5' : 'border-white/8 bg-white/2'}`}>
                      {c.done
                        ? <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        : <Circle className="w-4 h-4 text-white/20 shrink-0 mt-0.5" />
                      }
                      <span className={`text-sm leading-snug ${c.done ? 'text-white/70' : 'text-white/40'}`}>{c.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 pt-4 border-t border-edge flex items-center gap-3">
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-success/60 rounded-full"
                      style={{ width: `${(DOR_CRITERIA.filter(c => c.done).length / DOR_CRITERIA.length) * 100}%` }}
                    />
                  </div>
                  <span className="text-white/40 text-xs font-mono shrink-0">
                    {DOR_CRITERIA.filter(c => c.done).length}/{DOR_CRITERIA.length} klara
                  </span>
                </div>
              </div>

              {/* Team & kapacitet */}
              <div className="space-y-4">
                <div className="rounded-2xl border border-edge bg-surface/40 p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <Users className="w-4 h-4 text-violet" />
                    <h3 className="text-white/80 text-sm font-semibold uppercase tracking-widest">Team & kapacitet</h3>
                  </div>
                  <ul className="space-y-3">
                    {SPRINT_META.team.map((name, i) => {
                      const isTbd = name.startsWith('TBD')
                      return (
                        <li key={i} className="flex items-center gap-3">
                          <div className={`w-7 h-7 rounded-full border flex items-center justify-center text-[10px] font-bold shrink-0 ${isTbd ? 'border-white/10 bg-white/5 text-white/20' : 'border-accent/20 bg-accent/10 text-accent'}`}>
                            {isTbd ? '?' : name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </div>
                          <span className={`text-sm ${isTbd ? 'text-white/25 italic' : 'text-white/75'}`}>{name}</span>
                          {isTbd && <span className="text-[9px] bg-rose/10 border border-rose/20 text-rose px-1.5 py-0.5 rounded-full">Ej tillsatt</span>}
                        </li>
                      )
                    })}
                  </ul>
                  <div className="mt-4 pt-4 border-t border-edge">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/35 text-xs">Total kapacitet</span>
                      <span className="text-warning text-xs font-medium">{SPRINT_META.capacity} %</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-warning/60 rounded-full" style={{ width: `${SPRINT_META.capacity}%` }} />
                    </div>
                    <p className="text-white/30 text-xs mt-2">
                      2 av 5 roller ej tillsatta – kapacitetsrestriktion gäller tills team är komplett.
                    </p>
                  </div>
                </div>

                {/* Points-fördelning */}
                <div className="rounded-2xl border border-edge bg-surface/40 p-5">
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-4">Story points · fördelning</p>
                  {[
                    { label: 'Backlog',    pts: backlog, s: STATUS_META.backlog },
                    { label: 'Redo',       pts: redo,    s: STATUS_META.redo },
                    { label: 'Pågår',      pts: pagar,   s: STATUS_META.pagar },
                    { label: 'Klart',      pts: klart,   s: STATUS_META.klart },
                  ].map(row => (
                    <div key={row.label} className="flex items-center gap-3 mb-2.5">
                      <span className={`text-xs w-16 shrink-0 ${row.s.color}`}>{row.label}</span>
                      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${row.s.dot}`} style={{ width: `${(row.pts / total) * 100}%`, opacity: 0.7 }} />
                      </div>
                      <span className="text-white/25 text-xs font-mono w-8 text-right">{row.pts}p</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* ── Risker & beroenden ── */}
        {activeView === 'risks' && (
          <Reveal delay={0.08}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Risker */}
              <div className="rounded-2xl border border-edge bg-surface/40 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  <h3 className="text-white/80 text-sm font-semibold uppercase tracking-widest">Risklogg · Sprint 2</h3>
                </div>
                <div className="space-y-3">
                  {RISKS.map(r => {
                    const rc = RISK_COLORS[r.level]
                    return (
                      <div key={r.id} className={`rounded-xl border p-4 ${r.level === 'hog' ? 'border-rose/20 bg-rose/5' : r.level === 'medel' ? 'border-warning/15 bg-warning/3' : 'border-edge bg-white/2'}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`w-2 h-2 rounded-full ${rc.dot} shrink-0`} />
                          <span className={`text-[10px] font-bold ${rc.text} font-mono`}>{r.id}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-medium ${rc.badge}`}>{rc.label}</span>
                        </div>
                        <p className="text-white/70 text-xs leading-relaxed mb-2">{r.text}</p>
                        <div className="flex items-start gap-2">
                          <Zap className="w-3 h-3 text-accent shrink-0 mt-0.5" />
                          <p className="text-white/40 text-xs leading-relaxed">{r.mitigation}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Beroendekarta */}
              <div className="rounded-2xl border border-edge bg-surface/40 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Link className="w-4 h-4 text-violet" />
                  <h3 className="text-white/80 text-sm font-semibold uppercase tracking-widest">Beroenden</h3>
                </div>
                <div className="space-y-3">
                  {DEPS.map((d, i) => (
                    <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl border border-violet/15 bg-violet/5">
                      <div className="flex-1 min-w-0">
                        <p className="text-white/70 text-xs font-medium truncate">{d.fromLabel}</p>
                        <p className="text-white/25 text-[10px] font-mono">{d.from}</p>
                      </div>
                      <div className="shrink-0 flex flex-col items-center gap-0.5">
                        <ArrowRight className="w-3.5 h-3.5 text-violet/60" />
                        <span className="text-violet/50 text-[9px]">beror på</span>
                      </div>
                      <div className="flex-1 min-w-0 text-right">
                        <p className="text-white/70 text-xs font-medium truncate">{d.toLabel}</p>
                        <p className="text-white/25 text-[10px] font-mono">{d.to}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Blockers summary */}
                <div className="mt-5 pt-4 border-t border-edge">
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-3">Aktiva blockers</p>
                  {ITEMS.filter(i => i.blockers.length > 0).map(item => (
                    <div key={item.id} className="mb-3">
                      <p className="text-white/50 text-xs font-medium mb-1.5">{item.id} · {item.title.slice(0, 50)}{item.title.length > 50 ? '…' : ''}</p>
                      {item.blockers.map((b, bi) => (
                        <div key={bi} className="flex items-start gap-2 ml-2 mb-1 text-xs text-rose/70">
                          <X className="w-3 h-3 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Modal */}
        {openItem && <ItemModal item={openItem} onClose={() => setOpenItem(null)} />}

      </div>
    </section>
  )
}
