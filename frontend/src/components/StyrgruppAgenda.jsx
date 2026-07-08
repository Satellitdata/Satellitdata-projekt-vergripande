import { Clock, CheckCircle2, AlertCircle, Circle, MessageSquare, Info, Vote } from 'lucide-react'
import Reveal from './Reveal'

const AGENDA = [
  { n: 1, title: 'Mötets öppnande', sub: 'Genomgång av agenda', type: 'info', min: 5 },
  { n: 2, title: 'Föregående protokoll', sub: '2026-06-15', type: 'beslut', min: 5 },
  { n: 3, title: 'Lägesuppdatering – Pre-Spiral 1 slutrapport', sub: 'Status per 28 juni · leveranser och utfall', type: 'info', min: 10 },
  { n: 4, title: 'Utvecklingsteam – formering och bemanning', sub: 'Björn Laurell · Jari · Jens · roller och mandat inför Sprint 1', type: 'beslut', min: 20 },
  { n: 5, title: 'Context broker-utredning – resultat och rekommendation', sub: 'Underlag från utvecklingsmöte 26 juni · Orion-LD vs Diwise', type: 'diskussion', min: 15 },
  { n: 6, title: 'Spiral 1-kickoff – förutsättningar och tidplan', sub: 'Sprint 1: context broker-implementation och datakontrakt v0.1', type: 'beslut', min: 10 },
  { n: 7, title: 'Risker och beroenden', sub: 'Uppföljning R-01 · Diwise-förvaltning · GIS-karta · förvaltningsmodell', type: 'info', min: 5 },
  { n: 8, title: 'Förslag till beslut', sub: 'Team · Sprint 1-start · context broker-val · Spiral 1-kickoff', type: 'beslut', min: 5 },
  { n: 9, title: 'Nästa period & nästa möte', sub: 'Prioriteringar juli–aug 2026', type: 'info', min: 5 },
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
  { label: 'Tidplan',   status: 'gron', comment: 'Pre-Spiral 1 avslutas; Spiral 1-kickoff planeras till juli' },
  { label: 'Budget',    status: 'gron', comment: 'Inom ram' },
  { label: 'Scope',     status: 'gron', comment: 'UC-2.15 och UC-2.5 klara; context broker-val föreligger' },
  { label: 'Kvalitet',  status: 'gul',  comment: 'Context broker-utredning klar; datakontrakt under utformning' },
  { label: 'Bemanning', status: 'gul',  comment: 'Björn Laurell aktiv sedan 15 juni; Spiral 1-team fastslås idag' },
]

const RAG_COLORS = {
  gron: { dot: 'bg-success', text: 'text-success', label: 'Grön' },
  gul:  { dot: 'bg-warning',  text: 'text-warning',  label: 'Gul' },
  rod:  { dot: 'bg-rose',    text: 'text-rose',    label: 'Röd' },
}

const PREV_NOTES = [
  { text: 'DB-1 – UC-2.15 Urbana träd/krontäckning och UC-2.5 Urbana värmeöar godkända som primära use cases för Spiral 1' },
  { text: 'DB-2 – Uppdrag att utreda formell samverkan Movium/SLU och initiering av kunskapsgrupp för satellitdata' },
  { text: 'DB-4 – Agil utvecklingsstrategi frikopplad från kvartalscykel godkänd; Jari + Jens sätter upp testmiljöer' },
  { text: 'DB-5 – Utredning av alternativ Diwise-förvaltning under övergångsperiod godkänd; PO-rekrytering pågår (Jari)' },
  { text: 'Björn Laurell startade som första utvecklare 2026-06-15; Sprint 1 påbörjad – utreda befintliga context broker-lösningar' },
]

const DECISIONS = [
  { id: 'DB-1', title: 'Godkänn Spiral 1-teamet', sub: 'Björn Laurell (tech lead) · Jari + Jens (kommunal IT) · Malin Lampa (PL) – formell teamformering inför Sprint 1', rec: 'Beslut' },
  { id: 'DB-2', title: 'Bekräfta Sprint 1-start', sub: 'Context broker-implementation och datakontrakt v0.1 som primär leverans; kickoff vecka 27–28 juni/juli', rec: 'Beslut' },
  { id: 'DB-3', title: 'Godkänn context broker-rekommendation', sub: 'Björn Laurells utredning (26 juni) som grund för Sprint 1-implementation', rec: 'Beslut' },
  { id: 'DB-4', title: 'Spiral 1-kickoff', sub: 'Formellt beslut om att Spiral 1 (Minimal samverkan) påbörjas med kickoff juli 2026', rec: 'Beslut' },
]

const SPIRALS = [
  { n: 0, tag: 'Fas 0', label: 'Foundation', period: 'Feb–Apr 2026', pct: 100, color: 'success' },
  { n: 0, tag: 'Pre-S1', label: 'Behovsfördjupning', period: 'Apr–Jun 2026', pct: 90, color: 'success', finishing: true },
  { n: 1, tag: 'S1', label: 'Min. samverkan', period: 'Jul–Sep 2026', pct: 0, color: 'accent', next: true },
  { n: 2, tag: 'S2', label: 'Realtid & styrning', period: 'Okt–Dec 2026', pct: 0, color: 'violet' },
  { n: 3, tag: 'S3', label: 'AI & automation', period: 'Jan–Jun 2027', pct: 0, color: 'warning' },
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
              Styrgrupp · 29 juni 2026
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
              Agenda & Lägesuppdatering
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
              <span className="text-accent text-xs font-bold tracking-widest uppercase">Spiral 1 · Minimal samverkan – Sprint 1</span>
              <span className="text-[10px] bg-accent/20 text-accent px-1.5 py-0.5 rounded-full border border-accent/30">Kickoff · jul 2026</span>
            </div>
            <p className="text-white/65 text-sm leading-relaxed mb-5 max-w-3xl">
              Spiral 1 levererar en fungerande
              <span className="text-white/85"> minimal integration</span> som möjliggör att
              satellitdata kan flöda in i kommunens system via en definierad context broker
              och ett första datakontrakt. Sprint 1 startar med att utreda och implementera
              befintliga context broker-lösningar.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
                <p className="text-accent text-[10px] uppercase tracking-wider mb-1">Sprint 1 · Context Broker</p>
                <p className="text-white/80 text-xs leading-snug">
                  Utreda och implementera vald context broker-lösning i testmiljö.
                  Björn Laurells utredning (Orion-LD vs Diwise) utgör beslutsunderlag.
                </p>
              </div>
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
                <p className="text-accent text-[10px] uppercase tracking-wider mb-1">Datakontrakt v0.1</p>
                <p className="text-white/80 text-xs leading-snug">
                  Första lilla datakontraktet för UC-2.15 Urbana träd/krontäckning.
                  Valideras mot use case-krav i testmiljö (Jari + Jens).
                </p>
              </div>
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
                <p className="text-accent text-[10px] uppercase tracking-wider mb-1">Teamet</p>
                <p className="text-white/80 text-xs leading-snug">
                  Björn Laurell (tech lead) · Jari + Jens (kommunal IT/testmiljö) ·
                  Malin Lampa (PL) · SLU domänexpert · BruhnBruhn.
                </p>
              </div>
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
                <p className="text-accent text-[10px] uppercase tracking-wider mb-1">Leveranser</p>
                <p className="text-white/80 text-xs leading-snug">
                  Context broker-implementation · datakontrakt v0.1 ·
                  teknisk spec · arkitekturunderlag · validering mot UC-2.15.
                </p>
              </div>
            </div>
            <p className="text-white/45 text-[11px] italic mt-4">
              Pre-Spiral 1 avslutas 28 juni med godkänd behovsbild, use case-specifikationer och
              context broker-utredning. Spiral 1 kickar igång juli 2026 med agil planering
              frikopplad från kommunens kvartalscykel.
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
                <h3 className="text-white/70 text-xs tracking-widest uppercase mb-4">Föregående protokoll · 15 juni</h3>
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
