import { Clock, CheckCircle2, AlertCircle, Circle, MessageSquare, Info, Vote } from 'lucide-react'
import Reveal from './Reveal'

const AGENDA = [
<<<<<<< HEAD
  { n: 1, title: 'Mötets öppnande', sub: 'Genomgång av agenda', type: 'info', min: 5 },
  { n: 2, title: 'Föregående protokoll (2026-08-10)', sub: 'Godkännande', type: 'beslut', min: 5 },
  { n: 3, title: 'Utvecklingsstatus', sub: 'Datamodeller · datakontrakt · IoT-plattformsåteranvändning · testmiljöer riggade i Sundsvall', type: 'info', min: 20 },
  { n: 4, title: 'Programdirektiv – uppdatering', sub: 'Justering efter inkomna synpunkter', type: 'beslut', min: 15 },
  { n: 5, title: 'Samverkan SLU', sub: 'Skalningspotential · ny Rymdstyrelseansökan · möte fredag 28 aug', type: 'diskussion', min: 20 },
  { n: 6, title: 'Uppföljning åtgärdspunkter (Å1–Å6)', sub: 'TNC-budgetpåverkan · ISY Road-inventering · halvtidsrapport', type: 'info', min: 10 },
  { n: 7, title: 'Risker och beroenden', sub: 'ISY Road-beslut · Rymdstyrelsetidplan SLU', type: 'info', min: 5 },
  { n: 8, title: 'Förslag till beslut', sub: 'DB-1 – DB-4', type: 'beslut', min: 5 },
  { n: 9, title: 'Nästa period & nästa möte', sub: 'SLU-möte 28 aug · halvtidsrapport 1 sep', type: 'info', min: 5 },
=======
  { n: 1, title: 'Beslut om reviderat programdirektiv', sub: 'Ny inriktning, scope, prioriteringar, beslutsförhet och mandat', type: 'beslut', min: 15 },
  { n: 2, title: 'Finansieringsstrategi', sub: 'SLU-ansökan, TNC inför kommande omgångar, in-kind och internfinansiering', type: 'beslut', min: 10 },
  { n: 3, title: 'Status utveckling', sub: 'Kort läge för context broker-prototyp, karta, entiteter och spatiala frågor', type: 'info', min: 5 },
  { n: 4, title: 'Samverkan och spridning', sub: 'DES-koppling, Geoforum-webbinarium och Sundsvalls IoT-mässa', type: 'diskussion', min: 5 },
  { n: 5, title: 'Beslut, mandat och åtgärder', sub: 'Beslutslogg, ansvariga och deadlines efter mötet', type: 'beslut', min: 10 },
>>>>>>> 1c0d84d (Uppdatera styrgruppsrapport och frontend)
]

const TYPE_META = {
  info:      { label: 'Info',       color: 'accent',   Icon: Info },
  beslut:    { label: 'Beslut',     color: 'success',  Icon: Vote },
  diskussion:{ label: 'Diskussion', color: 'violet',   Icon: MessageSquare },
}

const COLOR_CLASSES = {
  accent:  { badge: 'bg-accent/10 text-accent border-accent/20',    dot: 'bg-accent',   bar: 'bg-accent/60' },
  success: { badge: 'bg-success/10 text-success border-success/20', dot: 'bg-success',  bar: 'bg-success/60' },
  violet:  { badge: 'bg-violet/10 text-violet border-violet/20',    dot: 'bg-violet',   bar: 'bg-violet/60' },
}

const RAG = [
<<<<<<< HEAD
  { label: 'Tidplan',   status: 'gron', comment: 'Spiral 1 igång sedan 18 aug – kickoff genomförd enligt plan' },
  { label: 'Budget',    status: 'gul',  comment: 'TNC-bortfall – budgetpåverkan under utredning; SLU-ansökan förbereds' },
  { label: 'Scope',     status: 'gron', comment: 'Datamodeller, datakontrakt och IoT-återanvändning i fokus' },
  { label: 'Infrastruktur', status: 'gron', comment: 'Testmiljöer riggade i Sundsvall – allt överflytt till kommunens infra' },
  { label: 'Samverkan', status: 'gul',  comment: 'SLU-ansökan kräver mandat – möte fredag 28 aug avgörande' },
=======
  { label: 'Programdirektiv', status: 'gul',  comment: 'Reviderad inriktning behöver styrgruppsbeslut och uppdaterade styrdokument' },
  { label: 'Finansiering',    status: 'gul',  comment: 'SLU-ansökan aktiv; TNC-spår formas inför kommande ansökningar' },
  { label: 'Scope',           status: 'gul',  comment: 'Masshantering bort som eget use case; prioriteringar samlas i reviderat programdirektiv' },
  { label: 'Samverkan',       status: 'gron', comment: 'Digital Earth of Sweden-koppling framtagen som diskussionsutkast' },
  { label: 'Förankring',      status: 'gul',  comment: 'In-kind-personer och timmar behöver förankras via chefsnivå' },
>>>>>>> 1c0d84d (Uppdatera styrgruppsrapport och frontend)
]

const RAG_COLORS = {
  gron: { dot: 'bg-success', text: 'text-success', label: 'Grön' },
  gul:  { dot: 'bg-warning',  text: 'text-warning',  label: 'Gul' },
  rod:  { dot: 'bg-rose',    text: 'text-rose',    label: 'Röd' },
}

const PREV_NOTES = [
<<<<<<< HEAD
  { text: 'TNC-finansiering bekräftad som förlorad – budgetpåverkan utreds (Å1)' },
  { text: 'Masshantering struket som use case ur Spiral 1-scope (DB-2)' },
  { text: 'Reviderat kärnsyfte godkänt: tekniska förmågor för avveckling av ISY Road (DB-3)' },
  { text: 'Internfinansieringsutredning beställd kopplad till ISY Road-besparing (DB-4)' },
  { text: 'Spiral 1-kickoff bekräftad 18 aug 2026 med reviderad inriktning (DB-5)' },
]

const DECISIONS = [
  { id: 'DB-1', title: 'Godkänn protokoll 2026-08-10', sub: 'Protokollet från extra sammanträdet justeras och godkänns', rec: 'Beslut' },
  { id: 'DB-2', title: 'Notera Spiral 1-status', sub: 'Testmiljöer riggade i Sundsvall – utveckling med datamodeller och datakontrakt igång', rec: 'Beslut' },
  { id: 'DB-3', title: 'Godkänn uppdaterat programdirektiv', sub: 'Programdirektivet justerat efter inkomna synpunkter föreläggs för godkännande', rec: 'Beslut' },
  { id: 'DB-4', title: 'Mandat för Rymdstyrelseansökan med SLU', sub: 'Projektledningen ges mandat att gå vidare med ny ansökan baserat på SLU-forskning och skalningspotential', rec: 'Beslut' },
=======
  { text: 'TNC-styrgruppen har beslutat att Sundsvall får söka själv och delge övriga kommuner arbetet' },
  { text: 'TNC-ansökan bör inte pressas fram nu; hållbarhetsanalyser och bättre förankring krävs inför kommande omgångar' },
  { text: 'SLU-ansökan skrivs av Cecilia och Malin tillsammans med Harald, Hanna och Niel; sista ansökningsdatum 17 sep' },
  { text: 'Excel-underlag för in-kind-personer finns, men timmar behöver förankras via berörda chefer' },
  { text: 'Samverkan med Digital Earth of Sweden har förstärkts genom DES ↔ RECON/Sundsvall-koppling' },
]

const DECISIONS = [
  { id: 'DB-1', title: 'Godkänn reviderad programinriktning', sub: 'Fastställ nytt programdirektiv som grund för scope, prioritering och kommunikation', rec: 'Beslut' },
  { id: 'DB-2', title: 'Godkänn scopejustering', sub: 'Masshantering kvarstår inte som eget use case; prioriteringar styrs av reviderat programdirektiv', rec: 'Beslut' },
  { id: 'DB-3', title: 'Forma TNC-spåret inför kommande ansökningar', sub: 'Inte pressa fram ansökan nu; ta fram hållbarhetsanalyser och stärkt förankring', rec: 'Beslut' },
  { id: 'DB-4', title: 'Bekräfta SLU-ansökan', sub: 'Cecilia och Malin färdigställer med Harald, Hanna och Niel inför 17 sep', rec: 'Beslut' },
  { id: 'DB-5', title: 'Säkra in-kind och hållbarhetsunderlag', sub: 'Förankra personer och timmar via chefsnivå; identifiera analyser inför nästa ansökan', rec: 'Beslut' },
  { id: 'DB-6', title: 'Mandat att uppdatera underlag', sub: 'Programdirektiv, backlog och kommunikationsunderlag uppdateras enligt dagens beslut', rec: 'Beslut' },
>>>>>>> 1c0d84d (Uppdatera styrgruppsrapport och frontend)
]

const SPIRALS = [
  { n: 0, tag: 'Fas 0', label: 'Foundation', period: 'Feb–Apr 2026', pct: 100, color: 'success' },
<<<<<<< HEAD
  { n: 0, tag: 'Pre-S1', label: 'Behovsfördjupning', period: 'Apr–Jun 2026', pct: 100, color: 'success' },
  { n: 1, tag: 'S1', label: 'Min. samverkan', period: 'Aug–Okt 2026', pct: 15, color: 'accent', current: true },
  { n: 2, tag: 'S2', label: 'Realtid & styrning', period: 'Nov 2026–Jan 2027', pct: 0, color: 'violet' },
  { n: 3, tag: 'S3', label: 'AI & automation', period: 'Feb–Jun 2027', pct: 0, color: 'warning' },
=======
  { n: 0, tag: 'Pre-S1', label: 'Behovsfördjupning', period: 'Apr–Jun 2026', pct: 90, color: 'success', finishing: true },
  { n: 1, tag: 'S1', label: 'Min. samverkan', period: 'Jul–Sep 2026', pct: 35, color: 'accent', current: true },
  { n: 2, tag: 'S2', label: 'Realtid & styrning', period: 'Okt–Dec 2026', pct: 0, color: 'violet' },
  { n: 3, tag: 'S3', label: 'AI & automation', period: 'Jan–Jun 2027', pct: 0, color: 'warning' },
>>>>>>> 1c0d84d (Uppdatera styrgruppsrapport och frontend)
]

const SPIRAL_COLORS = {
  success: { bar: 'bg-success', text: 'text-success', border: 'border-success/30', bg: 'bg-success/5' },
  accent:  { bar: 'bg-accent',  text: 'text-accent',  border: 'border-accent/30',  bg: 'bg-accent/5' },
  violet:  { bar: 'bg-violet',  text: 'text-violet',  border: 'border-violet/30',  bg: 'bg-violet/5' },
  warning: { bar: 'bg-warning', text: 'text-warning', border: 'border-warning/30', bg: 'bg-warning/5' },
  rose:    { bar: 'bg-rose',    text: 'text-rose',    border: 'border-rose/30',    bg: 'bg-rose/5' },
}

export default function StyrgruppAgenda() {
  const totalMin = AGENDA.reduce((s, a) => s + a.min, 0)

  return (
    <section className="py-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <Reveal>
          <div className="mb-4">
            <p className="text-accent/80 text-xs tracking-[0.25em] uppercase font-body mb-3">
<<<<<<< HEAD
              Styrgrupp · 24 aug 2026
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
              Spiral 1 igång – Samverkan SLU & ny finansieringsansökan
=======
              Styrgrupp · 7 sep 2026 · Beslutsmöte
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
              Beslut – Reviderat programdirektiv
>>>>>>> 1c0d84d (Uppdatera styrgruppsrapport och frontend)
            </h2>
            <p className="text-white/50 text-sm max-w-xl">
              RECON – Resilient miljö- och samhällsobservationsnod · Projektledare: Malin Lampa · Ordförande: Markus Matteby
            </p>
          </div>
        </Reveal>

        {/* Project intro */}
        <Reveal delay={0.06}>
          <div className="mt-8 mb-2 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-edge bg-surface/40 p-6">
              <p className="text-accent/70 text-xs tracking-widest uppercase mb-2">Om projektet</p>
              <p className="text-white/70 text-sm leading-relaxed">
                RECON är ett tvåårigt innovationsprojekt finansierat av Rymdstyrelsen som utvecklar en satellitbaserad dataplattform för kommunal drift, miljöövervakning och samhällsutveckling. Projektet drivs av Sundsvalls och Ånge kommun i samarbete med BruhnBruhn Innovation, Techseed och Sakarta.
              </p>
            </div>
            <div className="rounded-2xl border border-accent/20 bg-accent/5 p-6">
              <p className="text-accent/70 text-xs tracking-widest uppercase mb-2">Vision</p>
              <p className="text-white/70 text-sm leading-relaxed italic">
                "Vi utvecklar en interoperabel civil ledningsarkitektur där satellitdata är en sensor i ett större ekosystem – och där kommuner, regioner och myndigheter kan dela lägesbild och samverka, utan att ge upp äganderätten till sina egna system och data."
              </p>
            </div>
          </div>
        </Reveal>

        {/* Projektstruktur */}
        <Reveal delay={0.1}>
          <div className="mt-4 rounded-2xl border border-edge bg-surface/40 p-6">
            <p className="text-white/70 text-xs tracking-widest uppercase mb-4">Projektstruktur</p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {SPIRALS.map((s) => {
                const sc = SPIRAL_COLORS[s.color]
                return (
                  <div
                    key={s.tag ?? s.n}
                    className={`rounded-xl border p-3 ${
                      s.finishing
                        ? 'border-warning/40 bg-warning/10 ring-1 ring-warning/30'
                        : s.current
                        ? 'border-success/40 bg-success/10 ring-1 ring-success/30'
                        : 'border-edge bg-white/2'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className={`text-xs font-bold ${s.current || s.finishing || s.next ? 'text-success' : 'text-white/30'}`}>
                        {s.tag ?? (s.n === 0 ? 'Fas 0' : `S${s.n}`)}
                      </span>
                      {s.current && (
                        <span className="text-[9px] bg-success/20 text-success px-1.5 py-0.5 rounded-full border border-success/30">Aktiv</span>
                      )}
                      {s.finishing && (
                        <span className="text-[9px] bg-warning/20 text-warning px-1.5 py-0.5 rounded-full border border-warning/30">Avslutas</span>
                      )}
                    </div>
                    <p className={`text-xs font-medium leading-tight ${s.current ? 'text-white/90' : 'text-white/40'}`}>{s.label}</p>
                    <p className="text-white/25 text-[10px] mt-1">{s.period}</p>
                    {s.pct > 0 && (
                      <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${sc.bar}`} style={{ width: `${s.pct}%` }} />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Spiral 1 – innehåll */}
        <Reveal delay={0.12}>
          <div className="mt-4 rounded-2xl border border-accent/30 bg-accent/5 p-6">
            <div className="flex items-center gap-2 mb-4">
<<<<<<< HEAD
              <span className="text-accent text-xs font-bold tracking-widest uppercase">Spiral 1 · Minimal samverkan – Sprint 1</span>
              <span className="text-[10px] bg-success/20 text-success px-1.5 py-0.5 rounded-full border border-success/30">Aktiv · Sprint 1</span>
            </div>
            <p className="text-white/65 text-sm leading-relaxed mb-5 max-w-3xl">
              Spiral 1 är igång sedan 18 aug med fokus på
              <span className="text-white/85"> rena datamodeller, datakontrakt och återanvändning av Sundsvalls IoT-plattform</span>.
              Testmiljöerna är riggade i Sundsvall – allt är överflytt till kommunens infrastruktur.
              SLU:s forskning visar stor potential för skalning och en ny Rymdstyrelseansökan förbereds.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
                <p className="text-accent text-[10px] uppercase tracking-wider mb-1">Datamodeller & kontrakt</p>
                <p className="text-white/80 text-xs leading-snug">
                  Rena, domänspecifika informationsmodeller utan systemkoppling.
                  Strukturerade datakontrakt för delning mellan system och aktörer.
=======
              <span className="text-accent text-xs font-bold tracking-widest uppercase">Spiral 1 · Minimal samverkan – utvecklingsläge</span>
              <span className="text-[10px] bg-warning/20 text-warning px-1.5 py-0.5 rounded-full border border-warning/30">Programdirektiv · 7 sep 2026</span>
            </div>
            <p className="text-white/65 text-sm leading-relaxed mb-5 max-w-3xl">
              Utvecklingen fokuserar på en context broker-prototyp där karta, entiteter,
              GeoJSON-geometrier, lokal eventhistorik och spatiala frågor kan visas i en sammanhållen mockup.
              UC-2.15 Urbana träd och UC-2.5 Urbana värmeöar kvarstår som viktiga exempel.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
                <p className="text-accent text-[10px] uppercase tracking-wider mb-1">Context broker</p>
                <p className="text-white/80 text-xs leading-snug">
                  Prototypen visar hur ytor, träd och sträckor kan sparas som entiteter
                  med geometri, historik och länkar mellan sammanhang.
>>>>>>> 1c0d84d (Uppdatera styrgruppsrapport och frontend)
                </p>
              </div>
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
                <p className="text-accent text-[10px] uppercase tracking-wider mb-1">IoT-återanvändning</p>
                <p className="text-white/80 text-xs leading-snug">
<<<<<<< HEAD
                  Befintliga komponenter från Sundsvalls diwise/Orion-LD-stack
                  återanvänds – minskar leveransrisk och bygger på beprövad infra.
=======
                  Masshantering struket. UC-2.15 Urbana träd och UC-2.5 Urbana värmeöar
                  kvarstår – kompletteras med prioriterade kommunala tillämpningar.
>>>>>>> 1c0d84d (Uppdatera styrgruppsrapport och frontend)
                </p>
              </div>
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
                <p className="text-accent text-[10px] uppercase tracking-wider mb-1">Testmiljöer i Sundsvall</p>
                <p className="text-white/80 text-xs leading-snug">
<<<<<<< HEAD
                  Testmiljöerna är riggade och allt är överflytt till Sundsvalls
                  infrastruktur – kommunen är primär driftmiljö från dag ett.
=======
                  SLU-ansökan är aktiv till 17 sep. TNC-spåret formas inför kommande
                  ansökningar när hållbarhetsanalyser och in-kind är förankrade.
>>>>>>> 1c0d84d (Uppdatera styrgruppsrapport och frontend)
                </p>
              </div>
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
                <p className="text-accent text-[10px] uppercase tracking-wider mb-1">SLU & ny ansökan</p>
                <p className="text-white/80 text-xs leading-snug">
                  SLU:s forskning visar stor skalningspotential. Ny Rymdstyrelseansökan
                  förbereds – möte med SLU fredag 28 aug.
                </p>
              </div>
            </div>
            <p className="text-white/45 text-[11px] italic mt-4">
<<<<<<< HEAD
              Spiral 1 är aktiv med fokus på datamodeller, datakontrakt och IoT-återanvändning.
              Testmiljöer riggade i Sundsvall. SLU-samverkan och ny Rymdstyrelseansökan på agendan.
=======
              Dagens möte ska landa ett beslut: reviderat programdirektiv med fokuserat scope,
              realistisk finansieringsstrategi, förstärkt samverkan och tydliga nästa steg.
>>>>>>> 1c0d84d (Uppdatera styrgruppsrapport och frontend)
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12">

          {/* LEFT – Agenda */}
          <div className="lg:col-span-2 space-y-3">
            <Reveal delay={0.05}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white/70 text-xs tracking-widest uppercase">Agenda</h3>
                <span className="flex items-center gap-1.5 text-white/40 text-xs">
                  <Clock size={12} />
                  {totalMin} min
                </span>
              </div>
            </Reveal>

            {AGENDA.map((item, i) => {
              const { color, Icon, label } = TYPE_META[item.type]
              const c = COLOR_CLASSES[color]
              return (
                <Reveal key={item.n} delay={0.06 + i * 0.05}>
                  <div className="flex items-start gap-4 p-4 rounded-xl border border-edge bg-surface/40 hover:bg-surface/70 transition-colors group">
                    {/* Number */}
                    <div className="shrink-0 w-7 h-7 rounded-full border border-edge flex items-center justify-center text-white/30 text-xs font-display font-bold group-hover:border-white/20 transition-colors">
                      {item.n}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-white/90 text-sm font-medium leading-tight">{item.title}</p>
                      <p className="text-white/40 text-xs mt-0.5">{item.sub}</p>
                    </div>

                    {/* Badge + time */}
                    <div className="shrink-0 flex items-center gap-2">
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs ${c.badge}`}>
                        <Icon size={10} />
                        {label}
                      </span>
                      <span className="text-white/30 text-xs w-10 text-right">{item.min} min</span>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          {/* RIGHT – Status panels */}
          <div className="space-y-5">

            {/* Previous meeting notes */}
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-edge bg-surface/40 p-5">
<<<<<<< HEAD
                <h3 className="text-white/70 text-xs tracking-widest uppercase mb-4">Föregående protokoll · 10 aug</h3>
=======
                <h3 className="text-white/70 text-xs tracking-widest uppercase mb-4">Aktuellt inför beslut · 7 sep</h3>
>>>>>>> 1c0d84d (Uppdatera styrgruppsrapport och frontend)
                <ul className="space-y-2.5">
                  {PREV_NOTES.map((note, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full bg-accent/50" />
                      <span className="text-white/55 text-xs leading-relaxed">{note.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* RAG */}
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-edge bg-surface/40 p-5">
                <h3 className="text-white/70 text-xs tracking-widest uppercase mb-4">Status</h3>
                <div className="space-y-3">
                  {RAG.map((r) => {
                    const rc = RAG_COLORS[r.status]
                    return (
                      <div key={r.label} className="flex items-center gap-3">
                        <div className={`shrink-0 w-2 h-2 rounded-full ${rc.dot}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-white/80 text-xs font-medium">{r.label}</p>
                          <p className="text-white/40 text-xs truncate">{r.comment}</p>
                        </div>
                        <span className={`text-xs ${rc.text}`}>{rc.label}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </Reveal>

            {/* Spirals */}
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-edge bg-surface/40 p-5">
                <h3 className="text-white/70 text-xs tracking-widest uppercase mb-4">Spiralplan</h3>
                <div className="space-y-3">
                  {SPIRALS.map((s) => {
                    const sc = SPIRAL_COLORS[s.color]
                    return (
                      <div key={s.tag ?? s.n} className={`rounded-xl border p-3 ${s.current || s.next || s.finishing ? sc.border + ' ' + sc.bg : 'border-edge'}`}>
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold ${s.current || s.next || s.finishing ? sc.text : 'text-white/30'}`}>
                              {s.tag ?? (s.n === 0 ? 'Fas 0' : `S${s.n}`)}
                            </span>
                            <span className={`text-xs ${s.current || s.finishing ? 'text-white/80' : 'text-white/40'}`}>{s.label}</span>
                            {s.current && <span className="text-[10px] bg-success/20 text-success px-1.5 py-0.5 rounded-full border border-success/30">Aktiv</span>}
                            {s.finishing && <span className="text-[10px] bg-warning/20 text-warning px-1.5 py-0.5 rounded-full border border-warning/30">Avslutas</span>}
                            {s.next && <span className="text-[10px] bg-accent/20 text-accent px-1.5 py-0.5 rounded-full border border-accent/30">Nästa</span>}
                          </div>
                          <span className={`text-xs ${s.current || s.next || s.finishing ? sc.text : 'text-white/20'}`}>{s.pct}%</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-700 ${sc.bar}`}
                            style={{ width: `${s.pct}%` }}
                          />
                        </div>
                        <p className="text-white/30 text-[10px] mt-1">{s.period}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </Reveal>

            {/* Decisions */}
            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-edge bg-surface/40 p-5">
                <h3 className="text-white/70 text-xs tracking-widest uppercase mb-4">Förslag till beslut</h3>
                <div className="space-y-3">
                  {DECISIONS.map((d) => (
                    <div key={d.id} className="flex items-start gap-3 p-3 rounded-xl border border-accent/20 bg-accent/5">
                      <Vote size={14} className="text-accent shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-accent text-xs font-bold">{d.id}</span>
                          <span className="text-white/80 text-xs font-medium">{d.title}</span>
                        </div>
                        <p className="text-white/40 text-xs mt-0.5">{d.sub}</p>
                        <p className="text-accent/70 text-[10px] mt-1">Status: {d.rec}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  )
}
