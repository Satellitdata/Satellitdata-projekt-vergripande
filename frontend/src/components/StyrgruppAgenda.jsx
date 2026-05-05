import { Clock, CheckCircle2, AlertCircle, Circle, MessageSquare, Info, Vote } from 'lucide-react'
import Reveal from './Reveal'

const AGENDA = [
  { n: 1, title: 'Mötets öppnande', sub: 'Genomgång av agenda', type: 'info', min: 5 },
  { n: 2, title: 'Föregående protokoll', sub: '2026-03-23', type: 'beslut', min: 5 },
  { n: 3, title: 'Lägesuppdatering – Fas 0 avslut', sub: 'RAG-status, leveranser, frontend-prototyp', type: 'info', min: 15 },
  { n: 4, title: 'Spiral 1 – Kickoff & teamtillsättning', sub: 'Scope och rollbeslut', type: 'beslut', min: 15 },
  { n: 5, title: 'Strategisk orientering', sub: 'Satellitvärde och 3-minutersgränsen', type: 'diskussion', min: 10 },
  { n: 6, title: 'Risker och beroenden', sub: 'R-01 till R-04', type: 'info', min: 5 },
  { n: 7, title: 'Beslutspunkter', sub: 'DB-1 · DB-2 · DB-3', type: 'beslut', min: 5 },
  { n: 8, title: 'Nästa period & nästa möte', sub: 'Prioriteringar maj 2026', type: 'info', min: 5 },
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
  { label: 'Tidplan',   status: 'gul',  comment: 'Spiral 1 kickoff ~3 v försenad' },
  { label: 'Budget',    status: 'gron', comment: 'Inom ram' },
  { label: 'Scope',     status: 'gron', comment: 'Oförändrat' },
  { label: 'Kvalitet',  status: 'gron', comment: 'Governance på plats' },
  { label: 'Bemanning', status: 'gul',  comment: 'Spiral 1-roller ej tillsatta' },
]

const RAG_COLORS = {
  gron: { dot: 'bg-success', text: 'text-success', label: 'Grön' },
  gul:  { dot: 'bg-warning',  text: 'text-warning',  label: 'Gul' },
  rod:  { dot: 'bg-rose',    text: 'text-rose',    label: 'Röd' },
}

const DECISIONS = [
  { id: 'DB-1', title: 'Godkänn Spiral 1-scope', sub: 'Starta teamtillsättning WS-20002–WS-20006', rec: 'Godkänn' },
  { id: 'DB-2', title: 'Stäng Fas 0 formellt', sub: 'Kvarstående leverabler hanteras i Spiral 1 Sprint 0', rec: 'Godkänn' },
  { id: 'DB-3', title: 'Mandat – Rymdstyrelserapport', sub: 'Skicka rapport baserat på nuläge', rec: 'Godkänn' },
]

const SPIRALS = [
  { n: 0, label: 'Foundation', period: 'Feb–Apr 2026', pct: 85, color: 'success', current: true },
  { n: 1, label: 'Min. samverkan', period: 'Apr–Jul 2026', pct: 0,  color: 'accent', next: true },
  { n: 2, label: 'Realtid & styrning', period: 'Aug–Dec 2026', pct: 0, color: 'violet' },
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
              Styrgrupp · 20 april 2026
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
              Agenda & Lägesuppdatering
            </h2>
            <p className="text-white/50 text-sm max-w-xl">
              RECON – Resilient miljö- och samhällsobservationsnod · Projectledare: Malin Lampa · Ordförande: Markus Matteby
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

            {/* RAG */}
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-edge bg-surface/40 p-5">
                <h3 className="text-white/70 text-xs tracking-widest uppercase mb-4">RAG-status</h3>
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
                <h3 className="text-white/70 text-xs tracking-widest uppercase mb-4">Beslutspunkter</h3>
                <div className="space-y-3">
                  {DECISIONS.map((d) => (
                    <div key={d.id} className="flex items-start gap-3 p-3 rounded-xl border border-success/20 bg-success/5">
                      <CheckCircle2 size={14} className="text-success shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-success text-xs font-bold">{d.id}</span>
                          <span className="text-white/80 text-xs font-medium">{d.title}</span>
                        </div>
                        <p className="text-white/40 text-xs mt-0.5">{d.sub}</p>
                        <p className="text-success/70 text-[10px] mt-1">Rek: {d.rec}</p>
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
