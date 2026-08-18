import { FileText, Users, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

const PARTICIPANTS = [
  { name: 'Marcus Matteby', role: 'Styrgruppordförande', org: 'Sundsvalls kommun' },
  { name: 'Malin Lampa', role: 'Projektledare', org: 'Techseed' },
  { name: 'Lena', role: 'Deltagare', org: 'Partner' },
  { name: 'Andreasz', role: 'Deltagare', org: 'Partner' },
  { name: 'Jens', role: 'Deltagare', org: 'Partner' },
]

const COMPLETED = [
  'Spiral 1 kickoff genomförd – Sprint 1 påbörjad',
  'Hårdgjordyta/dagvatten: Lena påbörjat kartläggning av use case',
  'Partikelmätning identifierat – satellitdata kompletterar markbaserade sensorer',
  'Styrgruppen begärde "fail case"-avsnitt: vad kan vi INTE göra idag?',
  'Grönytadigitalisering lyft som strategisk möjlighet (drönare → satellit-vegetationsindex)',
  'Skogssammansättning (lövskog/barrskog) identifierat som lovande use case',
  'Kombinerad dataplattform (luft + grönyta + hårdyta + skog) = målbild Spiral 2–3',
]

const ACTIONS = [
  { text: 'Use case-specifikation hårdgjordyta/dagvatten – presenteras idag', owner: 'Lena', due: '2026-05-18', done: false },
  { text: 'Behovsformulering partikelmätning + lämpliga datakällor', owner: 'TBD', due: '2026-05-18', done: false },
  { text: '"Fail case"-avsnitt till statusrapport (latens, upplösning, täckning)', owner: 'Malin Lampa', due: '2026-05-18', done: false },
  { text: 'Grönytainventering – utreda inkludering i kommande upphandling', owner: 'Malin Lampa', due: '2026-05-18', done: false },
  { text: 'Behovsverifiering skogssammansättning (satellit-tidsserie)', owner: 'TBD', due: '2026-05-18', done: false },
]

const RISKS_NOTED = [
  { id: 'Datalatens', text: 'Copernicus-latens räcker ej för operativt värde (vegetationsindex)', level: 'lag' },
  { id: 'Inlåsning', text: 'Inlåsning i proprietära gränssnitt vid upphandling', level: 'hog' },
  { id: 'Presentation', text: 'Presentationskomplexitet – teknik vs. politisk/strategisk nivå', level: 'medel' },
]

const LEVEL_STYLE = {
  hog:   { dot: 'bg-rose',    label: 'Hög' },
  medel: { dot: 'bg-warning', label: 'Medel' },
  lag:   { dot: 'bg-success', label: 'Låg' },
}

export default function PreviousMeeting() {
  return (
    <section className="py-16 px-5 sm:px-8 border-t border-edge">
      <div className="max-w-7xl mx-auto">

        <Reveal>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-white/5 border border-edge">
              <FileText size={16} className="text-white/40" />
            </div>
            <div>
              <p className="text-white/90 font-medium text-sm">Föregående protokoll – 4 maj 2026</p>
              <p className="text-white/40 text-xs">Styrgruppsmöte RECON · Sammanfattning</p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {/* Deltagare */}
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-edge bg-surface/40 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Users size={13} className="text-accent" />
                <h4 className="text-white/70 text-xs tracking-widest uppercase">Deltagare</h4>
              </div>
              <div className="space-y-3">
                {PARTICIPANTS.map((p) => (
                  <div key={p.name} className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                      <span className="text-accent text-[10px] font-bold">{p.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <p className="text-white/80 text-xs font-medium">{p.name}</p>
                      <p className="text-white/40 text-[10px]">{p.role} · {p.org}</p>
                    </div>
                  </div>
                ))}
                <p className="text-white/30 text-[10px] pt-1 border-t border-edge">+ Petronella, Jari och ytterligare deltagare</p>
              </div>
            </div>
          </Reveal>

          {/* Genomfört */}
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-edge bg-surface/40 p-5">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 size={13} className="text-success" />
                <h4 className="text-white/70 text-xs tracking-widest uppercase">Genomfört</h4>
              </div>
              <ul className="space-y-2.5">
                {COMPLETED.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={11} className="text-success shrink-0 mt-0.5" />
                    <span className="text-white/60 text-xs leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Åtgärdspunkter + Risker */}
          <Reveal delay={0.11}>
            <div className="space-y-5">
              {/* Åtgärdspunkter */}
              <div className="rounded-2xl border border-edge bg-surface/40 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <ArrowRight size={13} className="text-violet" />
                  <h4 className="text-white/70 text-xs tracking-widest uppercase">Åtgärdspunkter</h4>
                </div>
                <div className="space-y-2.5">
                  {ACTIONS.map((a, i) => (
                    <div key={i} className={`flex items-start gap-2 ${a.done ? 'opacity-50' : ''}`}>
                      <div className={`shrink-0 w-3 h-3 rounded-full border mt-0.5 flex items-center justify-center ${a.done ? 'bg-success border-success' : 'border-white/20'}`}>
                        {a.done && <span className="text-[8px] text-deep font-bold">✓</span>}
                      </div>
                      <div className="min-w-0">
                        <p className={`text-xs leading-snug ${a.done ? 'line-through text-white/30' : 'text-white/70'}`}>{a.text}</p>
                        <p className="text-white/30 text-[10px] mt-0.5">{a.owner} · {a.due}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Noterade risker */}
              <div className="rounded-2xl border border-edge bg-surface/40 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle size={13} className="text-warning" />
                  <h4 className="text-white/70 text-xs tracking-widest uppercase">Noterade risker</h4>
                </div>
                <div className="space-y-2.5">
                  {RISKS_NOTED.map((r) => {
                    const s = LEVEL_STYLE[r.level]
                    return (
                      <div key={r.id} className="flex items-start gap-2">
                        <div className={`shrink-0 w-2 h-2 rounded-full mt-1 ${s.dot}`} />
                        <div>
                          <span className="text-white/40 text-[10px] font-bold mr-1.5">{r.id}</span>
                          <span className="text-white/60 text-xs">{r.text}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}
