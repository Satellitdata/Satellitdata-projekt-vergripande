import {
  Satellite, Target, ClipboardList, Calendar, Banknote,
  Network, Users, BarChart3, AlertTriangle, CheckCircle2,
  Leaf, Zap, TrendingUp, Shield, Globe, ExternalLink,
} from 'lucide-react'
import Reveal from './Reveal'

// ── Data ─────────────────────────────────────────────────────────────────────

const EFFEKTMAL = [
  { label: 'Effektivisering', desc: 'Automatiserad detektion av behov och händelser via satellitdata', Icon: Zap, color: 'accent' },
  { label: 'Klimatnytta', desc: 'Minskade transporter och platsbesök', Icon: Leaf, color: 'success' },
  { label: 'Digitalisering', desc: 'Integration av satellitdata i befintliga kommunala verktyg', Icon: Network, color: 'violet' },
  { label: 'Rättssäkerhet', desc: 'Snabbare åtgärder vid miljöbrott och högre kvalitet i miljöbeslut', Icon: Shield, color: 'sky' },
  { label: 'Organisatorisk förmåga', desc: 'Högre samverkansgrad, tydligare processer och bättre resursanvändning', Icon: Users, color: 'warning' },
  { label: 'Skalbarhet', desc: 'Lösningen återanvändbar av andra kommuner via öppen källkod', Icon: TrendingUp, color: 'rose' },
]

const LEVERANSER = [
  { num: 1, title: 'Två praktiska testfall', desc: 'AI-baserade satellitdata för miljötillsyn och proaktiv drift- och underhållsplanering av grönstruktur och vägar.' },
  { num: 2, title: 'Integrationslösningar', desc: 'API:er och datakopplingar för Origo Map, QGIS och ärendehanteringssystem.' },
  { num: 3, title: 'Färdigtränade AI-modeller', desc: 'Automatiserad detektion av förändringar i natur- och infrastrukturlandskap.' },
  { num: 4, title: 'Metodstöd & riktlinjer', desc: 'Hur kommuner kan arbeta med datadriven tillsyn och drift med hjälp av fjärranalys.' },
  { num: 5, title: 'Behovsanalys & kartläggning', desc: 'Tillämpningsområden inom kommunens samtliga förvaltningar.' },
  { num: 6, title: 'Öppen källkod', desc: 'Dokumentation som möjliggör återanvändning i andra kommuner.' },
  { num: 7, title: 'Slutrapport', desc: 'Uppföljning av mål, resultat, nyttor och förslag till fortsatt förvaltning.' },
]

const TIDPLAN = [
  { fas: 'Förberedelse & etablering', period: 'Jan–Apr 2026', ap: 'AP1', desc: 'Etablering av styrgrupp, team och kommunikationskanaler. Projektplan, styrdokument och kommunikationsstruktur på plats.' },
  { fas: 'Omvärldsanalys & behovsfördjupning', period: 'Apr–Jul 2026', ap: 'AP1–AP2', desc: 'Behovsworkshops, datainventering, omvärldsanalys och kravspecifikationer. Fastställande av prioriterade testfall.' },
  { fas: 'Semesterpaus', period: 'Jul–Aug 2026', ap: '—', desc: 'Ingen aktiv sprintutveckling. Förberedelser inför teknisk uppstart.' },
  { fas: 'Teknisk utveckling & AI-modellering', period: 'Sep 2026–Jun 2027', ap: 'AP3–AP4', desc: 'Backend, API:er och GIS-gränssnitt. AI-modeller tränas på satellit- och myndighetsdata. Inköp av bilder och licenser. Iterativ testning.' },
  { fas: 'Implementering, test & utvärdering', period: 'Aug–Dec 2027', ap: 'AP5', desc: 'Utbildning och kompetenshöjning. Nya verksamhetsrutiner. Genomförande av de två piloterna.' },
  { fas: 'Avslut & spridning', period: 'Okt–Dec 2027', ap: 'AP1', desc: 'Slutrapport och spridningsaktiviteter. Plan för långsiktig implementering beslutas.' },
]

const ARBETSPAKET = [
  {
    id: 'AP1', title: 'Projektledning & samverkan',
    timmar: '800 h ext + 700 h intern', budget: '740 000 kr',
    color: 'accent',
    aktiviteter: ['Projektledning, planering, uppföljning och riskhantering', 'Samordning av kommuner, tekniska partners och externa experter', 'Rapportering till finansiär och internt', 'Genomförande av fysiska projektmöten i Sundsvall'],
    leveranser: ['Projektplan och styrdokument', 'Mötesprotokoll och beslutsunderlag', 'Halvtids- och slutrapport'],
  },
  {
    id: 'AP2', title: 'Behovsanalys & datainventering',
    timmar: '300 h ext + 300 h intern', budget: '240 000 kr',
    color: 'violet',
    aktiviteter: ['Workshops med verksamhet (miljö, drift, planering)', 'Inventering av datakällor (satellit, NGP, verksamhetssystem)', 'Utformning av testcase (miljötillsyn, sly, rastplatser)', 'Dokumentation av behov och kravställning'],
    leveranser: ['Kravspecifikation', 'Översikt datakällor och arbetsflöden', 'Beskrivning av testcase 1 och 2'],
  },
  {
    id: 'AP3', title: 'Teknisk utveckling & integration',
    timmar: '2 100 h ext + 300 h intern', budget: '2 180 000 kr',
    color: 'sky',
    aktiviteter: ['UX-koncept och behovsbeskrivning', 'Utveckla backend och API:er för dataflöden', 'Integrera satellitdata och AI-resultat', 'Bygga kartgränssnitt för miljö- och driftpersonal', 'Säkerställa säkerhet och driftsmiljö'],
    leveranser: ['Backendplattform och API-dokumentation', 'Integrerat GIS-lager med analysresultat', 'Användargränssnitt'],
  },
  {
    id: 'AP4', title: 'AI-modellering & satellitdataanalys',
    timmar: '1 350 h', budget: '1 080 000 kr',
    color: 'warning',
    aktiviteter: ['Val av satellitkällor och bildformat', 'Annotering och träning av AI-modeller', 'Detektion av dumpning, sly, vegetationsförändringar', 'Integration av AI-resultat i GIS', 'Inköp av högupplösta bilder och datalicenser'],
    leveranser: ['Tränade AI-modeller', 'Precisionstest och dokumentation', 'Visualiseringar av förändringar och riskområden'],
  },
  {
    id: 'AP5', title: 'Test & verksamhetsutveckling',
    timmar: '500 h ext + 1 200 h intern', budget: '400 000 kr',
    color: 'success',
    aktiviteter: ['Genomföra två testfall', 'Fältverifiering av AI-resultat och kartgränssnitt', 'Insamling av återkoppling från användare', 'Anpassning av system utifrån testresultat', 'Organisationsutveckling'],
    leveranser: ['Loggar och observationer från testfall', 'Utvärderingsrapporter', 'Slutlig funktionsbeskrivning'],
  },
]

const RISKER = [
  { risk: 'Teknisk komplexitet vid AI-modellering', sanno: 'Medel', kons: 'Hög', atgard: 'Anlita extern AI-expertis. Iterativ utveckling med tidig testning.' },
  { risk: 'Teknisk komplexitet att tolka fjärrdata', sanno: 'Medel', kons: 'Hög', atgard: 'Anlita extern fjärrdataanalytiker. Tidig verksamhetstestning.' },
  { risk: 'Begränsad tillgång till högupplösta satellitbilder', sanno: 'Låg', kons: 'Medel', atgard: 'Tidig upphandling. Alternativa källor (Sentinel, Planet m.fl.).' },
  { risk: 'Låg användarförankring i kommunal verksamhet', sanno: 'Medel', kons: 'Hög', atgard: 'Behovsägare i projektgruppen. Tidig involvering och användartester.' },
  { risk: 'Tidsförskjutning teknik vs. verksamhet', sanno: 'Medel', kons: 'Medel', atgard: 'Parallella spår med överlapp. Koordinering via projektledning.' },
  { risk: 'Personberoende i nyckelroller', sanno: 'Låg', kons: 'Medel', atgard: 'Dokumentation, dubbelkompetens och tydlig rollfördelning.' },
  { risk: 'Svårighet att omsätta till långsiktig drift', sanno: 'Medel', kons: 'Hög', atgard: 'Förvaltningsplan ingår. Förankring i styrgrupp och budgetprocess.' },
]

const SPRIDNING_NATVERK = [
  'SKR:s Kompetensgemenskap för AI',
  'Smart City Transformation Lab',
  'Urban TwinTransition',
  'Viable Cities',
  'eSamverkan i Region Västernorrland (8 kommuner + regionen)',
]

const COLOR = {
  accent:  { bg: 'bg-accent/10',   border: 'border-accent/25',   text: 'text-accent',   dot: 'bg-accent' },
  violet:  { bg: 'bg-violet/10',   border: 'border-violet/25',   text: 'text-violet',   dot: 'bg-violet' },
  sky:     { bg: 'bg-sky-400/10',  border: 'border-sky-400/25',  text: 'text-sky-400',  dot: 'bg-sky-400' },
  success: { bg: 'bg-success/10',  border: 'border-success/25',  text: 'text-success',  dot: 'bg-success' },
  warning: { bg: 'bg-warning/10',  border: 'border-warning/25',  text: 'text-warning',  dot: 'bg-warning' },
  rose:    { bg: 'bg-rose/10',     border: 'border-rose/25',     text: 'text-rose',     dot: 'bg-rose' },
}

// ── Komponent ─────────────────────────────────────────────────────────────────

export default function ReconProjectInfo() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-16">

      {/* ── Hero ── */}
      <Reveal>
        <div className="relative rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/5 to-transparent p-8 overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-10" />
          <div className="relative">
            <div className="flex items-center gap-2 text-accent/70 text-xs tracking-widest uppercase mb-4">
              <Satellite className="w-4 h-4" />
              Rymdstyrelsen · 2026–2027
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
              RECON
            </h1>
            <p className="text-accent text-lg font-medium mb-4">Resilient miljö- och samhällsobservationsnod</p>
            <p className="text-white/60 text-base leading-relaxed max-w-3xl mb-6">
              RECON är ett tvåårigt innovationsprojekt som utvecklar och testar en satellitbaserad, distribuerad dataplattform för kommunal drift, miljöövervakning och samhällsutveckling. Genom att kombinera automatiserad satellitobservation med AI-analyser, fältdata och statlig geodata skapas en verksamhetsnära lösning för allt från slyhantering och vägslitage till tillsyn av föroreningar och olaglig dumpning.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              {[
                { label: 'Finansiär', value: 'Rymdstyrelsen' },
                { label: 'Sökt finansiering', value: '4 590 000 kr' },
                { label: 'Total budget', value: '6 590 000 kr' },
                { label: 'Projektperiod', value: '2026–2027' },
                { label: 'Huvudsökande', value: 'Sundsvalls kommun' },
              ].map(({ label, value }) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/3 px-4 py-2">
                  <p className="text-white/30 text-[10px] uppercase tracking-widest">{label}</p>
                  <p className="text-white font-semibold text-sm mt-0.5">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* ── Effektmål ── */}
      <Reveal>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-accent" />
            <h2 className="text-white font-bold text-xl">Effektmål</h2>
          </div>
          <p className="text-white/45 text-sm mb-6 max-w-2xl">Projektet syftar till att undersöka, utveckla och tillämpa möjligheterna med satellitdata i kombination med centrala myndighetsdata, lokala verksamhetsdata och AI.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EFFEKTMAL.map(({ label, desc, Icon, color }) => {
              const c = COLOR[color]
              return (
                <div key={label} className={`rounded-xl border ${c.border} ${c.bg} p-5 flex gap-4`}>
                  <div className={`shrink-0 w-9 h-9 rounded-lg bg-black/20 flex items-center justify-center ${c.text}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${c.text}`}>{label}</p>
                    <p className="text-white/50 text-xs mt-1 leading-relaxed">{desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Reveal>

      {/* ── Delmål ── */}
      <Reveal>
        <div className="rounded-2xl border border-edge bg-surface/40 p-6">
          <div className="flex items-center gap-2 mb-5">
            <CheckCircle2 className="w-4 h-4 text-success" />
            <h2 className="text-white font-bold text-xl">Delmål</h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              'Genomförd behovsanalys och datainventering',
              'Utvecklad teknisk infrastruktur och integration i Origo Map, QGIS m.fl.',
              'Utvecklade AI-modeller för detektion av vägslitage, vegetation, dumpning och miljöförändringar',
              'Två testfall i skarp kommunal miljö',
              'Kartlagda och testade arbetsprocesser samt piloter för nya organisationsformer',
              'Publicerad öppen källkod',
              'Resultatspridning via nationella nätverk (eSam, SKR:s AI-nätverk, Viable Cities m.fl.)',
              'Slutrapport och plan för långsiktig förvaltning',
            ].map((mal) => (
              <li key={mal} className="flex items-start gap-3 px-4 py-3 rounded-xl border border-success/15 bg-success/5">
                <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">{mal}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* ── Leveranser ── */}
      <Reveal>
        <div>
          <div className="flex items-center gap-2 mb-6">
            <ClipboardList className="w-4 h-4 text-violet" />
            <h2 className="text-white font-bold text-xl">Förväntade leveranser</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LEVERANSER.map(({ num, title, desc }) => (
              <div key={num} className="flex gap-4 rounded-xl border border-edge bg-surface/40 p-5">
                <div className="shrink-0 w-8 h-8 rounded-lg bg-violet/10 border border-violet/20 text-violet flex items-center justify-center font-mono text-sm font-bold">{num}</div>
                <div>
                  <p className="text-white font-semibold text-sm">{title}</p>
                  <p className="text-white/45 text-xs mt-1 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ── Tidsplan ── */}
      <Reveal>
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-4 h-4 text-sky-400" />
            <h2 className="text-white font-bold text-xl">Tidsplan</h2>
          </div>
          <div className="relative pl-6 border-l border-accent/20 space-y-6">
            {TIDPLAN.map(({ fas, period, ap, desc }, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[1.6rem] top-1 w-3 h-3 rounded-full bg-accent border-2 border-deep" />
                <div className="rounded-xl border border-edge bg-surface/40 p-5">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-white font-semibold text-sm">{fas}</span>
                    <span className="text-[10px] bg-accent/10 border border-accent/20 text-accent px-2 py-0.5 rounded-full">{period}</span>
                    <span className="text-[10px] bg-white/5 border border-white/10 text-white/40 px-2 py-0.5 rounded-full font-mono">{ap}</span>
                  </div>
                  <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Gantt-fördelning */}
          <div className="mt-8 rounded-2xl border border-edge bg-surface/40 p-6 overflow-x-auto">
            <p className="text-white/35 text-[10px] uppercase tracking-widest mb-4">Arbetspaket per kvartal</p>
            <table className="w-full text-xs">
              <thead>
                <tr>
                  <th className="text-left text-white/40 font-medium pb-3 pr-4 w-36">Arbetspaket</th>
                  {['Q1 2026','Q2 2026','Q3 2026','Q4 2026','Q1 2027','Q2 2027','Q3 2027','Q4 2027'].map(q => (
                    <th key={q} className="text-center text-white/25 font-medium pb-3 px-1">{q}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="space-y-2">
                {[
                  { ap: 'AP1 Projektledning', active: [1,1,1,1,1,1,1,1] },
                  { ap: 'AP2 Behovsanalys',   active: [1,1,1,0,0,0,0,0] },
                  { ap: 'AP3 Teknisk utv.',   active: [0,0,1,1,1,1,1,0] },
                  { ap: 'AP4 AI-modellering', active: [0,0,1,1,1,1,1,0] },
                  { ap: 'AP5 Test & utv.',    active: [0,0,0,1,1,1,1,1] },
                ].map(({ ap, active }) => (
                  <tr key={ap}>
                    <td className="text-white/60 pr-4 py-1.5 font-medium">{ap}</td>
                    {active.map((on, i) => (
                      <td key={i} className="px-1 py-1.5 text-center">
                        {on ? <div className="w-full h-5 rounded bg-accent/40 border border-accent/20" /> : <div className="w-full h-5 rounded bg-white/3" />}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

      {/* ── Arbetspaket ── */}
      <Reveal>
        <div>
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-4 h-4 text-warning" />
            <h2 className="text-white font-bold text-xl">Arbetspaket</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {ARBETSPAKET.map((ap) => {
              const c = COLOR[ap.color]
              return (
                <div key={ap.id} className={`rounded-xl border ${c.border} bg-surface/40 p-6`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center`}>
                      <span className={`text-xs font-bold font-mono ${c.text}`}>{ap.id}</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">{ap.title}</p>
                      <p className="text-white/30 text-xs">{ap.timmar} · {ap.budget}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-white/30 text-[10px] uppercase tracking-widest mb-2">Aktiviteter</p>
                      <ul className="space-y-1.5">
                        {ap.aktiviteter.map((a) => (
                          <li key={a} className="text-white/55 text-xs flex gap-2">
                            <span className={`shrink-0 mt-1 w-1 h-1 rounded-full ${c.dot}`} />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-white/30 text-[10px] uppercase tracking-widest mb-2">Leveranser</p>
                      <ul className="space-y-1.5">
                        {ap.leveranser.map((l) => (
                          <li key={l} className="text-white/55 text-xs flex gap-2">
                            <CheckCircle2 className={`shrink-0 mt-0.5 w-3 h-3 ${c.text}`} />
                            {l}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Reveal>

      {/* ── Finansiering ── */}
      <Reveal>
        <div className="rounded-2xl border border-edge bg-surface/40 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Banknote className="w-4 h-4 text-success" />
            <h2 className="text-white font-bold text-xl">Projektfinansiering</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[
              { label: 'Sökt stöd – Rymdstyrelsen', value: '4 590 000 kr', note: 'Exkl. moms, direkta projektkostnader', color: 'accent' },
              { label: 'Egenfinansiering kommunerna', value: '2 000 000 kr', note: 'Arbetstid + systemmiljö', color: 'success' },
              { label: 'Total projektbudget', value: '6 590 000 kr', note: '', color: 'violet' },
            ].map(({ label, value, note, color }) => {
              const c = COLOR[color]
              return (
                <div key={label} className={`rounded-xl border ${c.border} ${c.bg} p-5`}>
                  <p className="text-white/40 text-xs mb-2">{label}</p>
                  <p className={`text-2xl font-bold font-mono ${c.text}`}>{value}</p>
                  {note && <p className="text-white/25 text-[10px] mt-1">{note}</p>}
                </div>
              )
            })}
          </div>
          <p className="text-white/30 text-xs">Kostnader beräknade utifrån timpris 800 kr/h. Interna resurser från kommunerna debiteras inte projektet.</p>
        </div>
      </Reveal>

      {/* ── Spridning ── */}
      <Reveal>
        <div className="rounded-2xl border border-edge bg-surface/40 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Globe className="w-4 h-4 text-violet" />
            <h2 className="text-white font-bold text-xl">Spridningsstrategi</h2>
          </div>
          <p className="text-white/50 text-sm mb-5 leading-relaxed max-w-3xl">
            Sundsvall är etablerad som en ledande part inom digitalisering i offentlig sektor med lösningar som Open ePlatform (200+ kommuner), Eneo AI (20+ kommuner), Diwise IoT-plattform och Origo Map & QGIS (22 kommuner).
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-white/30 text-[10px] uppercase tracking-widest mb-3">Nationella nätverk</p>
              <ul className="space-y-2">
                {SPRIDNING_NATVERK.map((n) => (
                  <li key={n} className="flex items-center gap-2 text-sm text-white/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet shrink-0" />
                    {n}
                  </li>
                ))}
                <li className="flex items-center gap-2 text-sm text-white/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet shrink-0" />
                  <a href="https://geoforum.se/event/geoforum-satellitdata-for-smarta-samhallen/" target="_blank" rel="noopener noreferrer" className="text-violet hover:text-white transition-colors flex items-center gap-1">
                    Geoforum – Satellitdata för smarta samhällen <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-white/30 text-[10px] uppercase tracking-widest mb-3">Kvantifierbara spridningsmål</p>
              <ul className="space-y-2">
                {[
                  'Projektresultat presenterade i minst 5 externa sammanhang',
                  'Minst 1 generisk återanvändbar mjukvarukomponent/API publicerad som öppen källkod',
                  'Minst 3 interna workshops genomförda',
                  'Satellitdata integreras i minst 3 befintliga system',
                ].map((m) => (
                  <li key={m} className="flex items-start gap-2 text-sm text-white/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>

      {/* ── Riskanalys ── */}
      <Reveal>
        <div>
          <div className="flex items-center gap-2 mb-6">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <h2 className="text-white font-bold text-xl">Riskanalys</h2>
          </div>
          <div className="rounded-2xl border border-edge bg-surface/40 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-edge">
                  <th className="text-left text-white/30 text-[10px] uppercase tracking-widest font-medium p-4">Riskfaktor</th>
                  <th className="text-center text-white/30 text-[10px] uppercase tracking-widest font-medium p-4 hidden md:table-cell">Sannolikhet</th>
                  <th className="text-center text-white/30 text-[10px] uppercase tracking-widest font-medium p-4 hidden md:table-cell">Konsekvens</th>
                  <th className="text-left text-white/30 text-[10px] uppercase tracking-widest font-medium p-4">Åtgärd</th>
                </tr>
              </thead>
              <tbody>
                {RISKER.map(({ risk, sanno, kons, atgard }, i) => {
                  const isHog = kons === 'Hög'
                  return (
                    <tr key={i} className={`border-b border-edge/50 last:border-0 ${isHog ? 'bg-rose/3' : ''}`}>
                      <td className="p-4 text-white/70 align-top">{risk}</td>
                      <td className="p-4 text-center hidden md:table-cell">
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${sanno === 'Medel' ? 'bg-warning/10 border-warning/20 text-warning' : 'bg-white/5 border-white/10 text-white/30'}`}>{sanno}</span>
                      </td>
                      <td className="p-4 text-center hidden md:table-cell">
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${isHog ? 'bg-rose/10 border-rose/20 text-rose' : 'bg-warning/10 border-warning/20 text-warning'}`}>{kons}</span>
                      </td>
                      <td className="p-4 text-white/40 text-xs align-top">{atgard}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

    </div>
  )
}
