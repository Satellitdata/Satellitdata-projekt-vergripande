import { Clock, CheckCircle2, AlertCircle, Circle, MessageSquare, Info, Vote } from 'lucide-react'
import Reveal from './Reveal'

const AGENDA = [
  { n: 1, title: 'Mötets öppnande', sub: 'Genomgång av agenda', type: 'info', min: 5 },
  { n: 2, title: 'Föregående protokoll', sub: '2026-05-18', type: 'beslut', min: 5 },
  { n: 3, title: 'Lägesuppdatering – Spiral 1', sub: 'Leveranser: presentation och beslut i direktionen · behovsworkshop 29 maj', type: 'info', min: 15 },
  { n: 4, title: 'Uppföljning åtgärdspunkter', sub: 'Från möte 2026-05-18 (beslutspunkt 3 & 4 – förankring)', type: 'beslut', min: 10 },
  { n: 5, title: 'Use case-status & portföljjustering', sub: 'Hårdgjorda ytor · Grönytor · Skog · nya behov från workshop 29 maj', type: 'diskussion', min: 15 },
  { n: 6, title: 'Risker och beroenden', sub: 'Bemanning · Datalatens · Inlåsning i proprietära gränssnitt', type: 'info', min: 5 },
  { n: 7, title: 'Förslag till beslut', sub: 'Justering av use case-portfölj efter behovsworkshop', type: 'beslut', min: 5 },
  { n: 8, title: 'Nästa period & nästa möte', sub: 'Prioriteringar juni–juli 2026', type: 'info', min: 5 },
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
  { label: 'Tidplan',   status: 'gron', comment: 'Spiral 1 pågår enligt plan' },
  { label: 'Budget',    status: 'gron', comment: 'Inom ram' },
  { label: 'Scope',     status: 'gul',  comment: 'Utökning utreds efter behovsworkshop' },
  { label: 'Kvalitet',  status: 'gul',  comment: 'Behovsbild behöver fördjupas ytterligare' },
  { label: 'Bemanning', status: 'gul',  comment: 'Roller delvis tillsatta – behöver verifieras utifrån use cases · utvecklingsteam ska tillsättas' },
]

const RAG_COLORS = {
  gron: { dot: 'bg-success', text: 'text-success', label: 'Grön' },
  gul:  { dot: 'bg-warning',  text: 'text-warning',  label: 'Gul' },
  rod:  { dot: 'bg-rose',    text: 'text-rose',    label: 'Röd' },
}

const PREV_NOTES = [
  { text: 'Beslutspunkt 1 – godkände satellitdata-initiativet i nuvarande status (statusbedömning 18 maj)' },
  { text: 'Beslutspunkt 2 – grönytainventering läggs in som tillägg i pågående upphandling (drönare/flyg för grundinventering + satellit för löpande förändringsdetektion över tid)' },
  { text: 'Beslutspunkt 3 & 4 – utökar styrgruppens uppdrag till digital transformation av samhällsbyggnadssystemet' },
  { text: 'Hårdgjorda ytor/dagvatten + Grönytor prioriteras i behovsanalys under Spiral 1; skog skjuts till hösten (verksamheten bunden av stormskador & nedfallande träd), partiklar hålls aktiva' },
  { text: 'Åtgärd: Marcus & Andreaz förankrar utökat uppdrag med direktionen senast 2026-05-28' },
]

const DECISIONS = [
  { id: 'Förslag', title: 'Justering av use case-portfölj efter behovsworkshop 29 maj', sub: 'Vattenkluster (2.2 + 2.6 + 2.3/2.7) prioriteras; 2.8 solkarta & 2.17 buller utgår; 2.15 markfukt & 2.16 dricksvatten lyfts in', rec: 'Diskuteras' },
]

const SPIRALS = [
  { n: 0, label: 'Foundation', period: 'Feb–Apr 2026', pct: 100, color: 'success' },
  { n: 1, label: 'Min. samverkan', period: 'Apr–Jul 2026', pct: 55, color: 'success', current: true },
  { n: 2, label: 'Realtid & styrning', period: 'Aug–Dec 2026', pct: 0, color: 'violet', next: true },
  { n: 3, label: 'AI & automation', period: 'Jan–Jun 2027', pct: 0, color: 'warning' },
  { n: 4, label: 'Federerad intelligens', period: 'Jul–Dec 2027', pct: 0, color: 'rose' },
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
              Styrgrupp · 1 juni 2026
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
                    key={s.n}
                    className={`rounded-xl border p-3 ${
                      s.current
                        ? 'border-success/40 bg-success/10 ring-1 ring-success/30'
                        : 'border-edge bg-white/2'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className={`text-xs font-bold ${s.current ? 'text-success' : 'text-white/30'}`}>
                        {s.n === 0 ? 'Fas 0' : `S${s.n}`}
                      </span>
                      {s.current && (
                        <span className="text-[9px] bg-success/20 text-success px-1.5 py-0.5 rounded-full border border-success/30">Aktiv</span>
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
          <div className="mt-4 rounded-2xl border border-success/30 bg-success/5 p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-success text-xs font-bold tracking-widest uppercase">Spiral 1 · Omvärldsanalys & behovsbeskrivningar</span>
              <span className="text-[10px] bg-success/20 text-success px-1.5 py-0.5 rounded-full border border-success/30">Aktiv · apr–jul 2026</span>
            </div>
            <p className="text-white/65 text-sm leading-relaxed mb-5 max-w-3xl">
              Spiral 1 levererar inga skarpa tjänster. Den bygger det
              <span className="text-white/85"> kunskaps- och beslutsunderlag</span> som krävs
              för att rätt use cases ska gå vidare till realisering i Spiral 2 – en omvärldsanalys
              kring satellitdata och kommunal nytta, parad med dokumenterade behov från
              verksamheten.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-xl border border-success/20 bg-success/5 p-3">
                <p className="text-success text-[10px] uppercase tracking-wider mb-1">Omvärldsanalys</p>
                <p className="text-white/80 text-xs leading-snug">
                  Vad gör andra kommuner, regioner och myndigheter med satellitdata?
                  Kartläggning av datakällor, leverantörer, metoder och pågående initiativ
                  (nationellt + EU).
                </p>
              </div>
              <div className="rounded-xl border border-success/20 bg-success/5 p-3">
                <p className="text-success text-[10px] uppercase tracking-wider mb-1">Behovsbeskrivningar</p>
                <p className="text-white/80 text-xs leading-snug">
                  Dokumenterade behov från verksamheten – två workshops (20 & 29 maj) +
                  fördjupningar med MSVA, miljö, plan och drift. Use cases beskrivs i samma mall.
                </p>
              </div>
              <div className="rounded-xl border border-success/20 bg-success/5 p-3">
                <p className="text-success text-[10px] uppercase tracking-wider mb-1">Samverkan</p>
                <p className="text-white/80 text-xs leading-snug">
                  Sundsvall + Ånge · MSVA (Timrå dagvattentaxa) · Movium/SLU ·
                  Sakarta · Techseed · BruhnBruhn · Rymdstyrelsen.
                </p>
              </div>
              <div className="rounded-xl border border-success/20 bg-success/5 p-3">
                <p className="text-success text-[10px] uppercase tracking-wider mb-1">Leveranser</p>
                <p className="text-white/80 text-xs leading-snug">
                  Omvärldsrapport · prioriterad use case-portfölj ·
                  behovs- och datakartor · rekommendation till Spiral 2 ·
                  förankring i direktionen.
                </p>
              </div>
            </div>
            <p className="text-white/45 text-[11px] italic mt-4">
              Avgränsning: ingen skarp tjänsteleverans i Spiral 1. Skog skjuts till hösten
              (verksamheten bunden av stormskador). 2.8 solkarta och 2.17 buller utgår.
              Taxe-modellen drivs vidare av MSVA i Timrå.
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
                <h3 className="text-white/70 text-xs tracking-widest uppercase mb-4">Föregående protokoll · 18 maj</h3>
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
                      <div key={s.n} className={`rounded-xl border p-3 ${s.current || s.next ? sc.border + ' ' + sc.bg : 'border-edge'}`}>
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold ${s.current || s.next ? sc.text : 'text-white/30'}`}>
                              {s.n === 0 ? 'Fas 0' : `S${s.n}`}
                            </span>
                            <span className={`text-xs ${s.current ? 'text-white/80' : 'text-white/40'}`}>{s.label}</span>
                            {s.current && <span className="text-[10px] bg-success/20 text-success px-1.5 py-0.5 rounded-full border border-success/30">Aktiv</span>}
                            {s.next && <span className="text-[10px] bg-accent/20 text-accent px-1.5 py-0.5 rounded-full border border-accent/30">Nästa</span>}
                          </div>
                          <span className={`text-xs ${s.current || s.next ? sc.text : 'text-white/20'}`}>{s.pct}%</span>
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
