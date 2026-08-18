import { Info, Vote, MessageSquare, Clock } from 'lucide-react'
import Reveal from './Reveal'

const ITEMS = [
  { n: 1, type: 'info',       title: 'Mötets öppnande',                          sub: 'Genomgång av agenda',                                          min: 5  },
  { n: 2, type: 'beslut',     title: 'Föregående protokoll',                    sub: '18 maj 2026',                                                 min: 5  },
  { n: 3, type: 'info',       title: 'Lägesuppdatering – Spiral 1',  sub: 'Leveranser: presentation och beslut i direktionen · behovsworkshop 29 maj',  min: 15 },
  { n: 4, type: 'beslut',     title: 'Uppföljning åtgärdspunkter',            sub: 'Från möte 2026-05-18 (beslutspunkt 3 & 4 – förankring)',         min: 10 },
  { n: 5, type: 'diskussion', title: 'Use case-status',                        sub: 'Hårdgjorda ytor · Grönytor · Skog · nya behov från workshop',          min: 15 },
  { n: 6, type: 'info',       title: 'Risker och beroenden',                  sub: 'Bemanning · Datalatens · Inlåsning i proprietära gränssnitt',     min: 5  },
  { n: 7, type: 'beslut',     title: 'Beslutspunkter',                        sub: 'Use case-portfölj efter behovsworkshop',                       min: 5  },
  { n: 8, type: 'info',       title: 'Nästa period & nästa möte',             sub: 'Prioriteringar juni–juli 2026',                                min: 5  },
]

const TYPE = {
  info:       { label: 'Info',       Icon: Info,          cls: 'text-accent  bg-accent/10  border-accent/20'  },
  beslut:     { label: 'Beslut',     Icon: Vote,          cls: 'text-success bg-success/10 border-success/20' },
  diskussion: { label: 'Diskussion', Icon: MessageSquare, cls: 'text-violet  bg-violet/10  border-violet/20'  },
}

export default function Agenda() {
  const total = ITEMS.reduce((s, i) => s + i.min, 0)

  return (
    <section className="relative py-20 sm:py-24 bg-surface">
      <div className="absolute inset-0 dot-bg opacity-60" />

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8">

        <Reveal>
          <div className="text-center mb-12">
            <p className="text-accent/70 text-xs tracking-[0.25em] uppercase mb-4 font-medium">
              Styrgrupp · 29 juni 2026
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-4 font-bold">
              Agenda
            </h2>
            <p className="text-gray-400 text-sm flex items-center justify-center gap-1.5">
              <Clock size={13} className="text-white/30" />
              {total} minuter · RECON · Malin Lampa & Markus Matteby
            </p>
          </div>
        </Reveal>

        <div className="space-y-2">
          {ITEMS.map((item, i) => {
            const { label, Icon, cls } = TYPE[item.type]
            return (
              <Reveal key={item.n} delay={0.04 + i * 0.04}>
                <div className="flex items-center gap-4 px-5 py-4 rounded-2xl border border-edge bg-elevated/60 hover:bg-elevated transition-colors">
                  <span className="shrink-0 w-7 h-7 rounded-full border border-edge flex items-center justify-center text-white/25 text-xs font-bold font-display">
                    {item.n}
                  </span>

                  <div className="flex-1 min-w-0">
                    <p className="text-white/85 text-sm font-medium">{item.title}</p>
                    <p className="text-white/35 text-xs mt-0.5 truncate">{item.sub}</p>
                  </div>

                  <span className={`shrink-0 hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium ${cls}`}>
                    <Icon size={10} />{label}
                  </span>

                  <span className="shrink-0 text-white/25 text-xs w-8 text-right">{item.min}m</span>
                </div>
              </Reveal>
            )
          })}
        </div>

      </div>
    </section>
  )
}
