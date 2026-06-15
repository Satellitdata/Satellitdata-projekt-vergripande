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
  spiral: 'Pre-Spiral 1',
  sprint: 'Sprint 2',
  goal: 'Avsluta behovsfördjupning, fatta broker-arkitekturbeslut och etablera de två baslinjer (krontäckning + UHI) som är förutsättning för Spiral 1-start',
  period: '12 jun – 4 jul 2026',
  veckor: 'v.25–v.27',
  team: ['Malin Lampa', 'Cecilia (Sundsvalls kommun)', 'Harald Klein (SLU)', 'Hanna Fors (SLU)', 'Teknisk PL'],
  capacity: 70,
  previousSprint: 'Sprint 1 – Behovsworkshops & teknisk kartläggning (klar)',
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
  // ── Spår B: Teknisk infrastruktur ────────────────────────────────────────
  {
    id: 'PRE-B8',
    epic: false,
    title: 'Slutför broker-utredning – regelmotor-beroenden & avvecklingsväg',
    cluster: 'Teknisk infrastruktur',
    Icon: Network,
    color: 'accent',
    status: 'pagar',
    prio: 'kritisk',
    owner: 'Teknisk PL',
    points: 8,
    dor: ['Kartläggning av Broker A och Broker B genomförd', 'Nuvarande regelmotor-regler inventerade'],
    blockers: [],
    deps: [],
    desc: 'Slutför utredningen av de två parallella Orion-LD-instanserna. Dokumentera regelmotor-beroenden, identifiera överlapp och konflikter, och ta fram konkret rekommendation: sammanfoga, rollseparera eller nyörja.',
    tasks: [
      { id: 'PRE-B8-1', title: 'Inventera alla aktiva regler i Broker A – ägare, syfte, beroenden', status: 'pagar', pts: 2 },
      { id: 'PRE-B8-2', title: 'Inventera alla aktiva regler i Broker B – identifiera överlapp med Broker A', status: 'pagar', pts: 2 },
      { id: 'PRE-B8-3', title: 'Kartlägg entitetstyper som skapar djupa @context-hierarkier', status: 'backlog', pts: 2 },
      { id: 'PRE-B8-4', title: 'Skriv rekommendation med konsekvensanalys – presentera för teknisk styrgrupp', status: 'backlog', pts: 2 },
    ],
  },
  {
    id: 'PRE-B9',
    epic: false,
    title: 'Arkitekturbeslut – broker-konsolidering',
    cluster: 'Teknisk infrastruktur',
    Icon: Database,
    color: 'violet',
    status: 'backlog',
    prio: 'kritisk',
    owner: 'Teknisk PL + Malin Lampa',
    points: 3,
    dor: ['PRE-B8 levererad och granskad', 'Styrgrupp-möte bokad'],
    blockers: ['Väntar på PRE-B8'],
    deps: ['PRE-B8'],
    desc: 'Fatta det formella arkitekturbeslutet: sammanfoga brokers med tydliga namespaces, rollseparera (IoT-broker vs. analytisk broker) eller nyörja. Beslutet måste vara fattat innan någon ny entitetstyp läggs till i produktion.',
    tasks: [
      { id: 'PRE-B9-1', title: 'Beslutmöte teknisk styrgrupp – godkänn rekommendation', status: 'backlog', pts: 1 },
      { id: 'PRE-B9-2', title: 'Dokumentera beslutet som ADR (Architecture Decision Record)', status: 'backlog', pts: 1 },
      { id: 'PRE-B9-3', title: 'Uppdatera acceptanskriterier: vad krävs för ny entitetstyp i produktion', status: 'backlog', pts: 1 },
    ],
  },
  {
    id: 'PRE-B10',
    epic: false,
    title: 'Verifiera 2-partsflöde för Träd-entity i testmiljö',
    cluster: 'Teknisk infrastruktur',
    Icon: Zap,
    color: 'success',
    status: 'backlog',
    prio: 'hog',
    owner: 'Teknisk PL',
    points: 5,
    dor: ['Keycloak-instans tillgänglig i testmiljö', 'Orion-LD-testinstans provisionerad'],
    blockers: ['Testmiljö ej provisionerad'],
    deps: ['PRE-B9'],
    desc: 'Implementera och testa hela 2-partsflödet: Keycloak client_credentials → JWT Bearer → POST Tree-entity till Orion-LD. Verifiera att token-validering och scope-kontroll fungerar korrekt.',
    tasks: [
      { id: 'PRE-B10-1', title: 'Provisionera Orion-LD-testinstans och Keycloak', status: 'backlog', pts: 2 },
      { id: 'PRE-B10-2', title: 'Konfigurera client_credentials-flöde – scope: ngsi-ld:write:Tree', status: 'backlog', pts: 1 },
      { id: 'PRE-B10-3', title: 'POST Tree-entity och validera svar – dokumentera med curl-exempel', status: 'backlog', pts: 1 },
      { id: 'PRE-B10-4', title: 'PATCH krondiameter med ny observedAt – verifiera att historik bevaras', status: 'backlog', pts: 1 },
    ],
  },

  // ── Spår A: Behovsfördjupning & baslinjer ────────────────────────────────
  {
    id: 'PRE-A8',
    epic: false,
    title: 'Krontäckningsbaslinje 2026 – beställ Boverket GeoTIFF',
    cluster: 'Urbana miljöer',
    Icon: TreePine,
    color: 'success',
    status: 'redo',
    prio: 'kritisk',
    owner: 'Cecilia (Sundsvalls kommun)',
    points: 5,
    dor: ['Kontakt med Boverket etablerad', 'Användningsvillkor granskade'],
    blockers: [],
    deps: [],
    desc: 'EU:s naturrestaureringsförordning kräver krontäckningsbaslinj med 2024 som referensår och mål från 2030. Beställ Boverkets 1.1 m GeoTIFF-data och registrera Sundsvalls krontäckningsgrad per stadsdel.',
    tasks: [
      { id: 'PRE-A8-1', title: 'Kontakta Boverket FTP – beställ krontäckningsdata för Sundsvalls kommun', status: 'redo', pts: 1 },
      { id: 'PRE-A8-2', title: 'Granska användningsvillkor och bekräfta att kommunal publicering tillåts', status: 'redo', pts: 1 },
      { id: 'PRE-A8-3', title: 'Importera GeoTIFF och beräkna krontäckningsgrad per stadsdelspolygon', status: 'backlog', pts: 2 },
      { id: 'PRE-A8-4', title: 'Registrera värden med 2026-06-12 som basdatum – exportera som JSON för STAC', status: 'backlog', pts: 1 },
    ],
  },
  {
    id: 'PRE-A9',
    epic: false,
    title: 'UHI-temperaturbaslinje 2026 – MSB + ECOSTRESS',
    cluster: 'Urbana miljöer',
    Icon: Thermometer,
    color: 'rose',
    status: 'redo',
    prio: 'kritisk',
    owner: 'Malin Lampa',
    points: 8,
    dor: ['MSB värmekartering laddad som referenslager', 'Testplatser definierade av Cecilia'],
    blockers: [],
    deps: [],
    desc: 'Utan en temperaturbaslinje nu kan kommunen inte mäta effekten av grönska-åtgärder om 5 år. Aktivera MSB-raster, komplettera med ECOSTRESS sommarsäsong 2026 och dokumentera 5–10 prioriterade mätpunkter.',
    tasks: [
      { id: 'PRE-A9-1', title: 'Ladda in MSB värmekartering (30 m-raster) – dokumentera version och datum', status: 'redo', pts: 1 },
      { id: 'PRE-A9-2', title: 'Hämta ECOSTRESS-data för sommarsäsongen jun–aug 2026', status: 'backlog', pts: 3 },
      { id: 'PRE-A9-3', title: 'Definiera 5–10 prioriterade mätpunkter med Cecilia – centrala torget + jämförelseplatser', status: 'redo', pts: 1 },
      { id: 'PRE-A9-4', title: 'Koppla temperaturpunkter till planerade grönskaåtgärder (plats + planerat datum)', status: 'backlog', pts: 2 },
      { id: 'PRE-A9-5', title: 'Dokumentera mätprotokoll för 5-årsuppvärdering – sensor, normering, vädermatchning', status: 'backlog', pts: 1 },
    ],
  },
  {
    id: 'PRE-A10',
    epic: false,
    title: 'UC-2.15 + UC-2.5 – Spiral 1-backlogg och scope-bekräftelse',
    cluster: 'Planering',
    Icon: ClipboardList,
    color: 'accent',
    status: 'backlog',
    prio: 'hog',
    owner: 'Malin Lampa',
    points: 3,
    dor: ['UC-spec klara för UC-2.15 och UC-2.5', 'PRE-B9 beslut fattat'],
    blockers: ['Väntar på PRE-B9 broker-beslut'],
    deps: ['PRE-B9', 'PRE-A8', 'PRE-A9'],
    desc: 'Bryt ner UC-2.15 (Trädinventering) och UC-2.5 (UHI) till konkreta Spiral 1-backlogg-items i work-items.yaml. Bekräfta scope med styrgruppen inför Spiral 1-kickoff i juli.',
    tasks: [
      { id: 'PRE-A10-1', title: 'Skapa Spiral 1-items för UC-2.15 – första datakontrakt + krontäckning', status: 'backlog', pts: 1 },
      { id: 'PRE-A10-2', title: 'Skapa Spiral 1-items för UC-2.5 – UHI-analys + spridningsmodell', status: 'backlog', pts: 1 },
      { id: 'PRE-A10-3', title: 'Bekräfta Spiral 1-scope med styrgrupp – presentera på nästa styrgrupp', status: 'backlog', pts: 1 },
    ],
  },

  // ── Spår C: Samverkan ────────────────────────────────────────────────────
  {
    id: 'PRE-A11',
    epic: false,
    title: 'Movium/SLU – bekräfta samverkan och förbered höstansökan 2026',
    cluster: 'Samverkan',
    Icon: Users,
    color: 'violet',
    status: 'redo',
    prio: 'medium',
    owner: 'Malin Lampa',
    points: 3,
    dor: ['Kontakt etablerad med Harald Klein och Hanna Fors (SLU)', 'Moviums utlysningsdatum bekräftat'],
    blockers: [],
    deps: [],
    desc: 'Kommunen är redan Movium-partner. Nästa utlysning är höst 2026. Förbered underlag för ansökan med RECON-metodiken för krontäckning + UHI som generaliserbar metod.',
    tasks: [
      { id: 'PRE-A11-1', title: 'Möte med Harald Klein (SLU) – bekräfta intresse för gemensam Movium-ansökan', status: 'redo', pts: 1 },
      { id: 'PRE-A11-2', title: 'Formulera RECON-case i Moviums språk: generaliserbar metod, nationellt relevant', status: 'backlog', pts: 1 },
      { id: 'PRE-A11-3', title: 'Kartlägg Moviums höstutlysning – deadline, format, krav på medfinansiering', status: 'backlog', pts: 1 },
    ],
  },
]

// ── Definition of Ready ──────────────────────────────────────────────────────

const DOR_CRITERIA = [
  { text: 'Use case-beskrivning skriven och godkänd av verksamhetsägare', done: true },
  { text: 'Acceptanskriterier definierade (vad räknas som "klart"?)', done: true },
  { text: 'Datakällor och licenser bekräftade (Boverket, MSB, Copernicus)', done: false },
  { text: 'Teknisk miljö provisionerad (Orion-LD-testinstans, Keycloak)', done: false },
  { text: 'Mätpunkter och AOI fastställda och exporterade', done: true },
  { text: 'Ägare och utförare tilldelade per aktivitet', done: true },
  { text: 'Beroenden och blockers dokumenterade', done: true },
  { text: 'Broker-beslut (PRE-B9) fattat innan tekniska aktiviteter eskaleras', done: false },
]

// ── Beroendekarta ────────────────────────────────────────────────────────────

const DEPS = [
  { from: 'PRE-B9',  fromLabel: 'Broker-beslut',              to: 'PRE-B8',  toLabel: 'Broker-utredning',          type: 'beror_pa' },
  { from: 'PRE-B10', fromLabel: '2-partsflöde verifiering',   to: 'PRE-B9',  toLabel: 'Broker-beslut',             type: 'beror_pa' },
  { from: 'PRE-A10', fromLabel: 'Spiral 1-backlogg',           to: 'PRE-B9',  toLabel: 'Broker-beslut',             type: 'beror_pa' },
  { from: 'PRE-A10', fromLabel: 'Spiral 1-backlogg',           to: 'PRE-A8',  toLabel: 'Krontäckningsbaslinje',     type: 'beror_pa' },
  { from: 'PRE-A10', fromLabel: 'Spiral 1-backlogg',           to: 'PRE-A9',  toLabel: 'UHI-temperaturbaslinje',    type: 'beror_pa' },
]

// ── Risklogg (sprint-specifik) ───────────────────────────────────────────────

const RISKS = [
  { id: 'R-P1', level: 'hog',   text: 'Testmiljö (Orion-LD + Keycloak) ej provisionerad – blockerar PRE-B10 och teknisk verifiering', mitigation: 'Eskalera till teknisk styrgrupp. Deadline: 2026-06-20 för provisionering.' },
  { id: 'R-P2', level: 'hog',   text: 'Broker-beslut (PRE-B9) fördröjs – blockerar Spiral 1-scopemöte och alla tekniska aktiviteter', mitigation: 'Boka beslutmöte omgående. PRE-B8 måste levereras senast v.25.' },
  { id: 'R-P3', level: 'medel', text: 'Boverket FTP-data levereras för sent – krontäckningsbaslinje känslighetsberor av sommarsäsong', mitigation: 'Beställ data omgående. Alternativ: använd stadsträd.se som platshållare.' },
  { id: 'R-P4', level: 'medel', text: 'Movium höstutlysning har snabbare deadline än känt – ansökan hinner inte förberedas', mitigation: 'Bekräfta deadline med Movium direkt. Prioritera PRE-A11 tidigt i sprinten.' },
  { id: 'R-P5', level: 'lag',   text: 'SLU byter kontaktperson efter Harald Klein – påverkar kontinuitet i samverkan', mitigation: 'Dokumentera kontaktuppgifter och möteshistorik. Inkludera Hanna Fors som sekundär kontakt.' },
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
