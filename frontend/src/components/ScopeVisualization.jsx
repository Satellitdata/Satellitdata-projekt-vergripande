import { Satellite, Wind, MapPin, Wifi, Newspaper, ArrowDown, Shield, Cpu, BarChart3, Wheat, Trees, Construction } from 'lucide-react'
import Reveal from './Reveal'

const DOMAINS = [
  { icon: Satellite, label: 'Rymd', sub: 'Satelliter & sensorer', color: 'accent' },
  { icon: Wind, label: 'Luft', sub: 'UAVs & luftfart', color: 'violet' },
  { icon: MapPin, label: 'Mark', sub: 'Fältenheter & IoT', color: 'success' },
  { icon: Wifi, label: 'Internet', sub: 'Datakällor & API:er', color: 'warning' },
  { icon: Newspaper, label: 'Media', sub: 'Öppna källor / OSINT', color: 'rose' },
]

const DATA_TYPES = [
  {
    label: 'Historisk data',
    sub: 'Trendanalys · AI-träning · Samhällsperspektiv',
    delay: '> 24h',
    color: 'gray',
  },
  {
    label: 'Kommersiell data',
    sub: 'Operativ verksamhet · Kostnad per bild',
    delay: '> 3 min',
    color: 'warning',
  },
  {
    label: 'Realtidsdata',
    sub: 'Taktiska beslut · Realtidsanalys',
    delay: '< 3 min',
    color: 'success',
  },
]

const STANDARDS = [
  { label: 'FMN / Spiraler', sub: 'Federerad samverkan' },
  { label: 'MOSA', sub: 'Modulär öppen arkitektur' },
  { label: 'OGC API / SensorThings', sub: 'Standardiserade anrop' },
  { label: 'Civil MTF', sub: 'Händelse- & meddelandestandard' },
]

const APPLICATIONS = [
  { icon: Shield, label: 'Krisledning', sub: 'Storm, brand, översvämning' },
  { icon: Wheat, label: 'Jordbruk', sub: 'Precisionsjordbruk' },
  { icon: Trees, label: 'Skogsindustri', sub: 'Storm & brandövervakning' },
  { icon: Construction, label: 'Infrastruktur', sub: 'Ras, trafik, skada' },
]

const SPIRALS = [
  {
    n: 1,
    label: 'Minimal samverkan',
    items: ['Gemensam karta', 'Incidentobjekt', 'Grundläggande datadelning'],
    color: 'accent',
  },
  {
    n: 2,
    label: 'Realtidsflöden',
    items: ['Realtidsflöden', 'Rollbaserad åtkomst', 'Spårbarhet'],
    color: 'violet',
  },
  {
    n: 3,
    label: 'Automatisering',
    items: ['Automatiserade arbetsflöden', 'AI-stöd', 'Edge/satellit som sensor'],
    color: 'success',
  },
  {
    n: 4,
    label: 'Multi-domän',
    items: ['Federerad inlärning', 'Agentiska beslut', 'Multi-domän orchestration'],
    color: 'warning',
  },
]

const colors = {
  accent:  { bg: 'bg-accent/10',   text: 'text-accent',   border: 'border-accent/30',   dot: '#00c8ff' },
  violet:  { bg: 'bg-violet/10',   text: 'text-violet',   border: 'border-violet/30',   dot: '#a78bfa' },
  success: { bg: 'bg-success/10',  text: 'text-success',  border: 'border-success/30',  dot: '#34d399' },
  warning: { bg: 'bg-warning/10',  text: 'text-warning',  border: 'border-warning/30',  dot: '#fbbf24' },
  rose:    { bg: 'bg-rose/10',     text: 'text-rose',     border: 'border-rose/30',     dot: '#fb7185' },
  gray:    { bg: 'bg-white/5',     text: 'text-gray-400', border: 'border-white/10',    dot: '#64748b' },
}

function LayerConnector() {
  return (
    <div className="flex justify-center my-1 pointer-events-none">
      <div className="flex flex-col items-center">
        <div className="w-px h-6 bg-gradient-to-b from-white/15 to-transparent" />
        <div
          className="w-0 h-0"
          style={{
            borderLeft: '5px solid transparent',
            borderRight: '5px solid transparent',
            borderTop: '6px solid rgba(255,255,255,0.12)',
          }}
        />
      </div>
    </div>
  )
}

function LayerHeader({ label, color = 'gray' }) {
  const c = colors[color]
  return (
    <div className="text-center mb-5">
      <span className={`text-xs tracking-[0.22em] uppercase font-medium ${c.text} opacity-70`}>{label}</span>
    </div>
  )
}

export default function ScopeVisualization() {
  return (
    <section id="scope" className="relative py-24 sm:py-32 bg-deep overflow-hidden">
      {/* Subtle radial glow behind the diagram */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse, rgba(0,200,255,0.025) 0%, rgba(167,139,250,0.015) 40%, transparent 70%)',
        }}
      />
      <div className="absolute inset-0 dot-bg opacity-40" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header */}
        <Reveal>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-accent/70 text-xs tracking-[0.25em] uppercase mb-4 font-medium">
              Systemarkitektur
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-6 font-bold">
              Hela systemets räckvidd
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed font-light">
              Från rymdbaserade sensorer till civil krisledning – en interoperabel arkitektur
              som förenar{' '}
              <span className="text-white font-medium">flera domäner</span> i en gemensam
              lägesbild.
            </p>
          </div>
        </Reveal>

        {/* ── Architecture stack ── */}
        <div className="max-w-5xl mx-auto">

          {/* Layer 1 – Multi-domain sensors */}
          <Reveal>
            <div className="rounded-2xl border border-accent/20 bg-elevated/50 p-6">
              <LayerHeader label="Lager 1 — Multi-domän sensorer" color="accent" />
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {DOMAINS.map((d) => {
                  const Icon = d.icon
                  const c = colors[d.color]
                  return (
                    <div
                      key={d.label}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl border ${c.border} ${c.bg}`}
                    >
                      <Icon className={`w-5 h-5 ${c.text}`} />
                      <span className={`text-sm font-semibold ${c.text}`}>{d.label}</span>
                      <span className="text-xs text-gray-500 text-center leading-tight">{d.sub}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <LayerConnector />

          {/* Layer 2 – Data types */}
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-violet/20 bg-elevated/50 p-6">
              <LayerHeader label="Lager 2 — Datakategorier & aktualitet" color="violet" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {DATA_TYPES.map((dt) => {
                  const c = colors[dt.color]
                  return (
                    <div
                      key={dt.label}
                      className={`p-4 rounded-xl border ${c.border} ${c.bg}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-sm font-semibold ${c.text}`}>{dt.label}</span>
                        <span
                          className={`text-xs font-mono px-2 py-0.5 rounded-full border ${c.border} ${c.text} ${c.bg}`}
                        >
                          {dt.delay}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">{dt.sub}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <LayerConnector />

          {/* Layer 3 – Standards */}
          <Reveal delay={0.16}>
            <div className="rounded-2xl border border-warning/20 bg-elevated/50 p-6">
              <LayerHeader label="Lager 3 — Standarder & interoperabilitet" color="warning" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STANDARDS.map((s) => (
                  <div
                    key={s.label}
                    className="p-3 rounded-xl border border-warning/20 bg-warning/5 text-center"
                  >
                    <div className="text-sm font-semibold text-warning mb-1">{s.label}</div>
                    <div className="text-xs text-gray-500 leading-tight">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <LayerConnector />

          {/* Layer 4 – GIS / COP hub */}
          <Reveal delay={0.24}>
            <div
              className="rounded-2xl border border-success/30 p-8 relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, rgba(52,211,153,0.07) 0%, rgba(52,211,153,0.03) 100%)' }}
            >
              <div
                className="absolute inset-0 rounded-2xl"
                style={{ boxShadow: 'inset 0 0 80px rgba(52,211,153,0.06)' }}
              />
              <div className="relative text-center">
                <span className="text-success/70 text-xs tracking-[0.22em] uppercase font-medium block mb-3">
                  Lager 4 — Integrationsnavet
                </span>
                <div className="flex items-center justify-center gap-3 mb-3">
                  <BarChart3 className="w-7 h-7 text-success" />
                  <h3 className="text-3xl font-display font-bold text-success">GIS / COP</h3>
                  <Cpu className="w-7 h-7 text-success" />
                </div>
                <p className="text-base text-gray-300 font-medium mb-2">Gemensam Operativ Bild</p>
                <p className="text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
                  Väglänk som geografisk nyckel · Kontrollrum · Krisledningsrum · Stabsarbete &amp;
                  resursledning · It-kommunikation + sensorer + analys
                </p>
              </div>
            </div>
          </Reveal>

          <LayerConnector />

          {/* Layer 5 – Applications */}
          <Reveal delay={0.32}>
            <div className="rounded-2xl border border-rose/20 bg-elevated/50 p-6">
              <LayerHeader label="Lager 5 — Civil C2 / Tillämpningar" color="rose" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {APPLICATIONS.map((a) => {
                  const Icon = a.icon
                  return (
                    <div
                      key={a.label}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl border border-rose/20 bg-rose/5 text-center"
                    >
                      <Icon className="w-5 h-5 text-rose" />
                      <span className="text-sm font-semibold text-rose">{a.label}</span>
                      <span className="text-xs text-gray-500 leading-tight">{a.sub}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* ── FMN Spiral roadmap ── */}
        <Reveal delay={0.1}>
          <div className="mt-20 max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-accent/70 text-xs tracking-[0.25em] uppercase mb-3 font-medium">
                Evolutionsplan
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-white font-bold">
                FMN-inspirerade Spiraler
              </h3>
              <p className="text-gray-500 mt-2 text-sm">
                Kontrollerad evolution – inte allt på en gång
              </p>
            </div>

            <div className="relative">
              {/* Connecting line across cards */}
              <div
                className="hidden sm:block absolute top-8 left-12 right-12 h-px"
                style={{
                  background:
                    'linear-gradient(to right, rgba(0,200,255,0.3), rgba(167,139,250,0.3), rgba(52,211,153,0.3), rgba(251,191,36,0.3))',
                }}
              />

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
                {SPIRALS.map((s, i) => {
                  const c = colors[s.color]
                  return (
                    <Reveal key={s.n} delay={0.1 * i}>
                      <div
                        className={`relative p-5 rounded-2xl border ${c.border} bg-elevated/60 hover:bg-elevated transition-colors duration-300`}
                      >
                        {/* Spiral number bubble */}
                        <div
                          className={`w-10 h-10 rounded-full ${c.bg} border ${c.border} flex items-center justify-center mb-4 relative z-10`}
                        >
                          <span className={`text-lg font-bold font-display ${c.text}`}>{s.n}</span>
                        </div>

                        <div className={`text-sm font-semibold ${c.text} mb-3`}>{s.label}</div>

                        <ul className="space-y-1.5">
                          {s.items.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-gray-400">
                              <span
                                className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ backgroundColor: c.dot }}
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
