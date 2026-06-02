import { ShieldCheck, FileText, Network, Users, Database, BookOpen, AlertTriangle, Scale } from 'lucide-react'
import Reveal from './Reveal'

/**
 * Samlad governancebild – vad som behöver etableras för att de prioriterade
 * use casen och de tekniska förmågorna ska kunna realiseras i en federerad
 * informationsarkitektur.
 *
 * Logik: S1 = definiera & besluta, S2 = implementera grundnivå, S3+ = mogna
 */

const GOVERNANCE_AREAS = [
  // ── Informationsägarskap ─────────────────────────────────────────────────
  {
    id: 'agarskap',
    label: 'Informationsägarskap',
    Icon: BookOpen,
    color: 'accent',
    summary: 'Varje datamängd och lager måste ha en namngiven ägare med mandat att besluta om åtkomst, uppdateringscykel och radering.',
    spiral: 'S1',
    spiralNote: 'Beslutas och registreras i Spiral 1 – förutsättning för allt annat.',
    enables: ['2.9 Integrerad lägesbild', '2.11 Datakännedom & metadata', 'Observation & insamling', 'Lägesbild & visualisering'],
    tasks: [
      'Utse informationsägare per datalager (kommunal organisation)',
      'Upprätta ett tillgångsregister med ägarskap, uppdateringscykel och sekretessnivå',
      'Fastslå vem som har mandat att dela data utanför kommunen',
    ],
  },
  // ── Dataavtalsramverk ────────────────────────────────────────────────────
  {
    id: 'dataavtal',
    label: 'Dataavtalsramverk',
    Icon: FileText,
    color: 'violet',
    summary: 'Standardiserade avtalsmallar som reglerar ändamålsbegränsning, lagringstid, vidarebefordran och exiträtt vid datadelning med externa aktörer.',
    spiral: 'S1',
    spiralNote: 'Mallar tas fram i Spiral 1; tecknas när S2-delning startar.',
    enables: ['2.13 Vattenuttag & nivåer', '2.16 Dricksvatten', 'Federerad samverkan', 'Interoperabilitet & öppenhet'],
    tasks: [
      'Ta fram en standardavtalsmall för datadelning (bilateral och multilateral)',
      'Inkludera klausuler för ändamålsbegränsning, retentionstid och incidentnotifiering',
      'Besluta vem som är avtalspart på kommunsidan (juridisk enhet)',
    ],
  },
  // ── Källgodkännande & insamlingsavtal ────────────────────────────────────
  {
    id: 'kallgodkannande',
    label: 'Källgodkännande & insamlingsavtal',
    Icon: Database,
    color: 'accent',
    summary: 'Varje datakälla – Sentinel/Copernicus, Lantmäteriet, SGU, kommersiella leverantörer – kräver ett godkännandeflöde och ett registrerat avtal innan data matas in.',
    spiral: 'S1–S2',
    spiralNote: 'Processen designas i S1; avtal tecknas löpande från S2.',
    enables: ['2.6 Bäckar & diken', '2.3+2.7 Höjddata', '2.15 Markfuktighet', 'Observation & insamling'],
    tasks: [
      'Identifiera och registrera alla datakällor med ägarskap och licenstyp',
      'Upprätta ett godkännandeflöde (vem signerar för respektive källa)',
      'Säkerställ att Copernicus/ESA-villkor täcker kommunal vidaredistribution',
    ],
  },
  // ── Modellregister & versionshantering ──────────────────────────────────
  {
    id: 'modellregister',
    label: 'Modellregister & versionshantering',
    Icon: Database,
    color: 'success',
    summary: 'Alla analysmodeller (NDVI-index, klassificeringsmodeller, SAR-algoritmer) versionshanteras och godkänns av utsedd modellägarfunktion innan de används för beslutsunderlag.',
    spiral: 'S2',
    spiralNote: 'Behövs när första skarpa analyser levereras i S2.',
    enables: ['2.5 Urbana värmeöar', '2.4 Restaurering', '2.14 Sidsjön', '2.1 Bygglov', 'Analys & förändringsdetektion'],
    tasks: [
      'Sätt upp ett enkelt modellregister (version, ägare, godkännanddatum, dataset-referens)',
      'Definiera minimikrav på konfidensvärden för delat beslutsunderlag',
      'Fastslå krav på reproducerbarhet – vilka artefakter måste sparas',
    ],
  },
  // ── Åtkomst- & sekretessmodell ───────────────────────────────────────────
  {
    id: 'atkomst',
    label: 'Åtkomst- & sekretessmodell',
    Icon: ShieldCheck,
    color: 'success',
    summary: 'Rollbaserade vyer och åtkomstnivåer definieras gemensamt – vilken aktör ser vilket lager, och vem beslutar om höjd behörighet. Klassificering sker per lager, inte per system.',
    spiral: 'S2',
    spiralNote: 'Måste finnas innan integrerad lägesbild delas över förvaltningsgränser.',
    enables: ['2.9 Integrerad lägesbild', '2.16 Dricksvatten', 'Lägesbild & visualisering', 'Plattform, säkerhet & drift'],
    tasks: [
      'Definiera klassificeringsnivåer (öppen / intern / begränsad) per datalager',
      'Kartlägg roller och behörighetsbehov för varje förvaltning som ska dela data',
      'Upprätta process för att bevilja och återkalla höjd behörighet',
    ],
  },
  // ── Schemastyrning (API-råd) ─────────────────────────────────────────────
  {
    id: 'schemastyrning',
    label: 'Schemastyrning · API-råd',
    Icon: Network,
    color: 'violet',
    summary: 'Gemensamma datakontrakt och API-scheman godkänns av ett API-råd och versionsmarkeras. Ingen part ändrar ett delat schema ensidigt utan förändringsprocess.',
    spiral: 'S2',
    spiralNote: 'Krävs när data börjar delas mellan förvaltningar och externa aktörer.',
    enables: ['2.9 Integrerad lägesbild', '2.11 Datakännedom & metadata', 'Interoperabilitet & öppenhet', 'Federerad samverkan'],
    tasks: [
      'Inrätta ett API-råd (eller utse en befintlig grupp) med mandat att godkänna scheman',
      'Välj en versionshanteringsstrategi för datakontrakt (semantic versioning)',
      'Dokumentera beroendeanalysprocess vid ny integration – exitstrategi obligatorisk vid proprietär koppling',
    ],
  },
  // ── Tillitsmodell & federationsråd ──────────────────────────────────────
  {
    id: 'tillitsmodell',
    label: 'Tillitsmodell & federationsråd',
    Icon: Users,
    color: 'accent',
    summary: 'Deltagande organisationer godkänns och klassificeras av ett federationsråd. Rådet har mandat att häva åtkomst och hanterar tvärsektoriella frågor kring datadelning.',
    spiral: 'S2–S3',
    spiralNote: 'Grundnivå etableras i S2 (kommunnivå); utvidgas i S3 när region/myndighet ansluter.',
    enables: ['2.13 Vattenuttag & nivåer', '2.16 Dricksvatten', 'Federerad samverkan', 'Plattform, säkerhet & drift'],
    tasks: [
      'Definiera federationsrådets sammansättning, mandat och mötescykel',
      'Fastslå tillitsklasser och de krav som gäller per klass',
      'Upprätta en lista över vilka organisationer som är aktuella parter i S2',
    ],
  },
  // ── Incidenthantering & återkallelse ────────────────────────────────────
  {
    id: 'incident',
    label: 'Incidenthantering & återkallelse',
    Icon: AlertTriangle,
    color: 'warning',
    summary: 'En gemensam eskaleringsväg för dataintrång, felaktig delning eller missbruk – med tydliga återkallelserutiner per aktör och krav på notifieringstid.',
    spiral: 'S2',
    spiralNote: 'Måste finnas på plats när data börjar delas externt.',
    enables: ['Federerad samverkan', 'Plattform, säkerhet & drift'],
    tasks: [
      'Definiera incidentklasser och notifieringskrav (GDPR kräver 72h)',
      'Upprätta återkallelseprocedur per aktör och datalager',
      'Testa och öva eskaleringsvägen innan första skarpa datadelning',
    ],
  },
  // ── Livscykel- & retentionspolicy ────────────────────────────────────────
  {
    id: 'livscykel',
    label: 'Livscykel- & retentionspolicy',
    Icon: Scale,
    color: 'success',
    summary: 'Varje aktör deklarerar livslängden på sina bidrag. Inaktuell data tas bort eller arkiveras enligt gemensamt beslutad policy. Analysresultat sparas tillräckligt länge för efterhandsrevision.',
    spiral: 'S2–S3',
    spiralNote: 'Grundpolicy i S2; fullständig implementation i S3.',
    enables: ['2.4 Restaurering', '2.14 Sidsjön', 'Analys & förändringsdetektion', 'Plattform, säkerhet & drift'],
    tasks: [
      'Fastslå retentionstider per dataklass (observationsdata, analysresultat, loggar)',
      'Definiera arkiveringsprocedur och vem som äger arkivet',
      'Koppla retentionskrav till GDPR-klassificering för eventuella personuppgifter',
    ],
  },
]

const COLOR = {
  accent:  { ring: 'border-accent/30',   bg: 'bg-accent/5',   text: 'text-accent',   pill: 'bg-accent/10 text-accent border-accent/20',   icon: 'bg-accent/10 border-accent/30' },
  violet:  { ring: 'border-violet/30',   bg: 'bg-violet/5',   text: 'text-violet',   pill: 'bg-violet/10 text-violet border-violet/20',   icon: 'bg-violet/10 border-violet/30' },
  success: { ring: 'border-success/30',  bg: 'bg-success/5',  text: 'text-success',  pill: 'bg-success/10 text-success border-success/20', icon: 'bg-success/10 border-success/30' },
  warning: { ring: 'border-warning/30',  bg: 'bg-warning/5',  text: 'text-warning',  pill: 'bg-warning/10 text-warning border-warning/20', icon: 'bg-warning/10 border-warning/30' },
}

const SPIRAL_ORDER = ['S1', 'S1–S2', 'S2', 'S2–S3', 'S3+']

const SPIRAL_COLOR = {
  'S1':    'bg-accent/15 text-accent border-accent/30',
  'S1–S2': 'bg-accent/10 text-accent/80 border-accent/20',
  'S2':    'bg-violet/15 text-violet border-violet/30',
  'S2–S3': 'bg-violet/10 text-violet/80 border-violet/20',
  'S3+':   'bg-success/10 text-success border-success/20',
}

// Group areas by when they need to start
const bySpiral = SPIRAL_ORDER.reduce((acc, s) => {
  const items = GOVERNANCE_AREAS.filter((a) => a.spiral === s)
  if (items.length) acc.push({ spiral: s, items })
  return acc
}, [])

const SPIRAL_LABELS = {
  'S1':    'Spiral 1 · apr–jul 2026 · Definiera & besluta',
  'S1–S2': 'Spiral 1–2 · process i S1, tecknas i S2',
  'S2':    'Spiral 2 · aug–dec 2026 · Implementera grundnivå',
  'S2–S3': 'Spiral 2–3 · grund i S2, mognar i S3',
  'S3+':   'Spiral 3+ · jan 2027+ · Fullt mogen',
}

export default function GovernanceRoadmap() {
  return (
    <section className="py-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <Reveal>
          <div className="mb-4">
            <p className="text-accent/80 text-xs tracking-[0.25em] uppercase font-body mb-3">
              RECON · Federerad informationsarkitektur
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
              Governance-färdplan
            </h2>
            <p className="text-white/55 text-sm max-w-2xl leading-relaxed">
              Samlad bild av de governance-strukturer som behöver etableras för att de{' '}
              <span className="text-white/80">prioriterade use casen</span> och de{' '}
              <span className="text-white/80">tekniska förmågorna</span> ska kunna realiseras
              inom ramen för en federerad informationsarkitektur.
              Organiserat efter när varje struktur senast måste finnas på plats.
            </p>
          </div>
        </Reveal>

        {/* Principruta */}
        <Reveal delay={0.05}>
          <div className="mt-6 rounded-2xl border border-accent/20 bg-accent/5 p-5">
            <p className="text-accent/70 text-xs tracking-widest uppercase mb-1.5">Grundprincipen</p>
            <p className="text-white/70 text-sm leading-relaxed">
              I en <span className="text-white/90">federerad arkitektur</span> äger varje aktör sin data och sina system.
              Governance-strukturerna ersätter centraliserad kontroll med{' '}
              <span className="text-white/90">avtalad samordning</span> –
              gemensamma regler, tydliga ägarskap och ömsesidiga åtaganden snarare än en gemensam databas.
            </p>
          </div>
        </Reveal>

        {/* Spiralgrupperade governance-areas */}
        {bySpiral.map((group, gi) => (
          <div key={group.spiral} className="mt-10">
            <Reveal delay={0.06 + gi * 0.03}>
              <div className="flex items-center gap-3 mb-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${SPIRAL_COLOR[group.spiral]}`}>
                  {group.spiral}
                </span>
                <p className="text-white/45 text-xs">{SPIRAL_LABELS[group.spiral]}</p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.items.map((area, ai) => {
                const c = COLOR[area.color]
                const { Icon } = area
                return (
                  <Reveal key={area.id} delay={0.08 + gi * 0.03 + ai * 0.03}>
                    <div className={`rounded-2xl border ${c.ring} ${c.bg} p-5 flex flex-col gap-4`}>

                      {/* Title row */}
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-lg border ${c.icon} flex items-center justify-center shrink-0 mt-0.5`}>
                          <Icon size={14} className={c.text} />
                        </div>
                        <div>
                          <p className={`${c.text} text-[10px] uppercase tracking-wider mb-0.5`}>Governance-område</p>
                          <h3 className="text-white font-display text-sm font-semibold leading-tight">
                            {area.label}
                          </h3>
                        </div>
                        <span className={`ml-auto shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full border ${SPIRAL_COLOR[area.spiral]}`}>
                          {area.spiral}
                        </span>
                      </div>

                      {/* Summary */}
                      <p className="text-white/60 text-xs leading-relaxed">{area.summary}</p>

                      {/* Konkreta uppgifter */}
                      <div>
                        <p className="text-white/35 text-[10px] uppercase tracking-wider mb-1.5">Vad som ska beslutas / etableras</p>
                        <ul className="space-y-1.5">
                          {area.tasks.map((t, i) => (
                            <li key={i} className="flex items-start gap-2 text-[11px] text-white/65 leading-snug">
                              <span className={`${c.text} mt-0.5 shrink-0 text-[10px]`}>→</span>
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Möjliggör */}
                      <div className="pt-2 border-t border-edge">
                        <p className="text-white/30 text-[10px] uppercase tracking-wider mb-1.5">Möjliggör</p>
                        <div className="flex flex-wrap gap-1.5">
                          {area.enables.map((e) => (
                            <span
                              key={e}
                              className={`text-[10px] px-2 py-0.5 rounded-full border ${c.pill}`}
                            >
                              {e}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        ))}

        {/* Sammanfattningstabell */}
        <Reveal delay={0.3}>
          <div className="mt-12 rounded-2xl border border-edge bg-surface/40 p-6">
            <p className="text-white/40 text-[10px] uppercase tracking-wider mb-4">Sammanfattning · governance per spiral</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-white/35 text-[10px] uppercase tracking-wider border-b border-edge">
                    <th className="text-left font-medium py-2 pr-6 w-24">Spiral</th>
                    <th className="text-left font-medium py-2 pr-6">Governance att etablera</th>
                    <th className="text-left font-medium py-2">Kritisk förutsättning för</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-edge/50">
                    <td className="py-3 pr-6 align-top">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${SPIRAL_COLOR['S1']}`}>S1</span>
                    </td>
                    <td className="py-3 pr-6 text-white/70 align-top leading-relaxed">
                      Informationsägarskap · Dataavtalsmallar · Källgodkännandeprocess
                    </td>
                    <td className="py-3 text-white/50 align-top leading-relaxed">
                      All datadelning i S2 – utan ägarskap ingen legitimitet att dela
                    </td>
                  </tr>
                  <tr className="border-b border-edge/50">
                    <td className="py-3 pr-6 align-top">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${SPIRAL_COLOR['S2']}`}>S2</span>
                    </td>
                    <td className="py-3 pr-6 text-white/70 align-top leading-relaxed">
                      Modellregister · Åtkomst- & sekretessmodell · Schemastyrning (API-råd) · Tillitsmodell (kommunnivå) · Incidenthantering
                    </td>
                    <td className="py-3 text-white/50 align-top leading-relaxed">
                      Integrerad lägesbild · Värmeöar · Vattenuttag · Förändringsdetektion
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-6 align-top">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${SPIRAL_COLOR['S2–S3']}`}>S3</span>
                    </td>
                    <td className="py-3 pr-6 text-white/70 align-top leading-relaxed">
                      Livscykel- & retentionspolicy · Tillitsmodell (region/myndighet) · Fullständig MOSA-efterlevnadsgranskning
                    </td>
                    <td className="py-3 text-white/50 align-top leading-relaxed">
                      Tvärsektoriell lägesbild · Civil ledningsarkitektur · Skalbar federation
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}
