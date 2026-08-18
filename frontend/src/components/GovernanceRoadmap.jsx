import { ShieldCheck, FileText, Network, Users, Database, BookOpen, AlertTriangle, Scale, ExternalLink, GitBranch, Layers, Zap, Key, ArrowRight, ArrowRightLeft, TreePine } from 'lucide-react'
import Reveal from './Reveal'

/**
 * Samlad governancebild – vad som behöver etableras för att de prioriterade
 * use casen och de tekniska förmågorna ska kunna realiseras i en federerad
 * informationsarkitektur.
 *
 * Logik: S1 = definiera & besluta, S2 = implementera grundnivå, S3+ = mogna
 */

const GOVERNANCE_AREAS = [
  // ── Aktivitet 3: Broker-konsolidering ───────────────────────────────────
  {
    id: 'broker-konsolidering',
    label: 'Aktivitet 3 · Beslut om broker-konsolidering',
    Icon: GitBranch,
    color: 'accent',
    summary: 'Utredningen av de två Orion-LD-instanserna (Aktivitet 1) ska mynna ut i ett konkret arkitekturbeslut: avveckla, slå ihop eller rollseparera. Beslutet är blockerat om det inte fattas före Spiral 1-start.',
    spiral: 'S1',
    spiralNote: 'Måste beslutas innan fler entitetstyper läggs till – annars ökar komplexiteten okontrollerat.',
    enables: ['UC-2.15 Trädinventering', 'UC-2.5 Urbana värmeöar', 'UC-2.2 Dagvattentaxa', 'Alla framtida datakontrakt'],
    tasks: [
      'Presentera utredningsresultat för teknisk styrgrupp – rekommendation med konsekvensanalys',
      'Besluta: sammanfoga till en broker med tydliga namespaces ELLER rollseparera (IoT-broker vs. analytisk broker)',
      'Fastslå migreringsplan för befintliga regler i Broker B – vem äger, vad avvecklas, vad bevaras',
      'Definiera acceptanskriterier: vad krävs för att en ny entitetstyp godkänns i produktion',
    ],
  },
  // ── Aktivitet 4: Krontäckningsbaslinje ─────────────────────────────────
  {
    id: 'krontackning-baslinje',
    label: 'Aktivitet 4 · Krontäckningsbaslinje 2026',
    Icon: TreePine,
    color: 'success',
    summary: 'EU:s naturrestaureringsförordning fastslår 2024 som referensår och kräver att krontäckningsgraden ökar till tillfredsställande nivåer från 2030. Baslinjen måste etableras nu – utan den finns inget att mäta mot.',
    spiral: 'S1',
    spiralNote: 'Tidskritiskt: ju längre baslinjemätningen skjuts upp, desto svagare är jämförelseunderlaget.',
    enables: ['Naturrestaureringsförordningen 2030', 'UC-2.15 Trädinventering', 'UC-2.2 Dagvattentaxa (grönyta)', 'i-Tree-beräkningar'],
    tasks: [
      'Beställ Boverkets krontäckningsdata (1.1 m GeoTIFF) via FTP – granska användningsvillkor',
      'Registrera Sundsvalls krontäckningsgrad per stadsdelsnivå med 2024/2026 som basår',
      'Koppla baslinjen till trädinventeringens positioner – validera mot befintliga drönarmätningar',
      'Definiera uppdateringscykel: hur ofta ska krontäckning mätas om? (förslag: årligen via Sentinel-2)',
      'Synka format med det nationella krontäckningssystem Boverket driver mot – undvik parallella system',
    ],
  },
  // ── Aktivitet 5: UHI-temperaturbaslinje ─────────────────────────────────
  {
    id: 'uhi-baslinje',
    label: 'Aktivitet 5 · UHI-temperaturbaslinje 2026',
    Icon: Zap,
    color: 'warning',
    summary: 'Om kommunen ska kunna mäta effekten av grönska-åtgärder om 5 år måste en temperaturbaslinje etableras nu. Utan den är det omöjligt att bevisa att plantering av träd faktiskt sänkte temperaturen.',
    spiral: 'S1',
    spiralNote: 'Varje vecka utan baslinje minskar jämförbarheten – sommarens mätningar är strategiskt viktiga.',
    enables: ['UC-2.5 Urbana värmeöar', 'Movium-samverkan SLU', 'Klimatanpassningsplan', '5-årseffektmätning'],
    tasks: [
      'Aktivera MSB:s nationella värmekartering (30 m-raster) som referenslager – dokumentera datum och version',
      'Komplettera med ECOSTRESS-data för sommarsäsongen 2026 – hög temporal upplösning under värmeböljar',
      'Identifiera 5–10 prioriterade mätpunkter (centrala torget + 4–6 jämförelseplatser med varierande grönska)',
      'Koppla temperaturpunkterna till planerade träd-/grönska-åtgärder – datum och plats dokumenteras',
      'Definiera protokoll för nästa jämförbara värmeböljetillfälle: samma sensor, samma position, samma normering',
    ],
  },
  // ── Aktivitet 6: Fler datakontrakt ──────────────────────────────────────
  {
    id: 'fler-kontrakt',
    label: 'Aktivitet 6 · Utöka datakontrakt: dagvatten + UHI',
    Icon: FileText,
    color: 'violet',
    summary: 'Träd-entiteten (Aktivitet 2) etablerar mönstret. Nästa steg är att replikera det för dagvatten och UHI-temperatur – tre parallella kontrakt som var och en testas mot 2-partsflödet innan federation läggs till.',
    spiral: 'S1',
    spiralNote: 'Börja med dagvatten (koppling till UC-2.2 och taxa-användaren) som andra kontrakt – starkast verksamhetsbehov.',
    enables: ['UC-2.2 Dagvattentaxa', 'UC-2.5 Urbana värmeöar', 'UC-2.6 Bäckar & diken', 'Federerad 3-partsmodell'],
    tasks: [
      'Definiera Dagvatten-entity: urn:ngsi-ld:DrainageArea – hårdgjord yta %, grönyta %, fastighetsbeteckning',
      'Definiera TemperatureObservation-entity: urn:ngsi-ld:TemperatureObservation – position, värde, tidsstämpel, sensor',
      'Implementera och testa 2-partsflöde för respektive entitet (Keycloak → Orion-LD)',
      'Dokumentera scheman i ett enkelt kontraktregister (version, ägare, godkännanddatum)',
      'Fastslå process: ingen ny entitetstyp i produktion utan godkänt schema – vem beslutar?',
    ],
  },
  // ── Aktivitet 7: OGC STAC-index ─────────────────────────────────────────
  {
    id: 'ogc-stac',
    label: 'Aktivitet 7 · OGC STAC-index för geospatial data',
    Icon: Database,
    color: 'accent',
    summary: 'Satellitdata, rasterdata och tidserier är inte NGSI-LD-entiteter – de är geospatiala datamängder som behöver ett eget katalogformat. OGC STAC separerar observation-indexet från IoT-kontexten och gör data sökbar utan att belasta brokern.',
    spiral: 'S1–S2',
    spiralNote: 'Designas i S1 parallellt med brokerutredningen; driftsätts i S2 när första satellitanalyser levereras.',
    enables: ['Satellitdata Sentinel-2/Landsat', 'Krontäckningsdata Boverket', 'ECOSTRESS UHI', 'Copernicus-produkter'],
    tasks: [
      'Utvärdera open source STAC-servrar (t.ex. stac-server, pgstac) – krav: lätt att driftsätta i Sundsvalls infra',
      'Definiera STAC Collection per datakälla: krontäckning, UHI-temperatur, NDVI-tidsserier',
      'Koppla STAC-items till NGSI-LD-entiteter via stabila identifierare (Tree-ID → STAC asset-länk)',
      'Verifiera att Copernicus- och Boverket-licensvillkor tillåter intern indexering och caching',
    ],
  },
  // ── Aktivitet 8: Movium-samverkan ────────────────────────────────────────
  {
    id: 'movium',
    label: 'Aktivitet 8 · Movium/SLU-samverkan – höstansökan 2026',
    Icon: Users,
    color: 'success',
    summary: 'Kommunen är redan partner till Movium (SLU:s tankesmedja för hållbar stadsutveckling). Nästa utlysning är höst 2026. RECON-metodik för krontäckning och UHI är ett starkt case – men ansökan måste formuleras som generaliserbar metod, inte lokalt sundsvallsprojekt.',
    spiral: 'S1–S2',
    spiralNote: 'Movium-utlysning höst 2026 – ansökan behöver förberedas parallellt med Spiral 1.',
    enables: ['UC-2.15 Trädinventering', 'UC-2.5 Urbana värmeöar', 'Nationell spridning av metodik', 'SLU-expertis arborister'],
    tasks: [
      'Formulera RECON-metodiken som generaliserbar: "metod som fungerar i Skellefteå lika väl som Sundsvall"',
      'Identifiera vilken del av RECON som passar Moviums urvalskriterium – förslag: krontäckningsmätning + UHI',
      'Kontakta Harald Klein och Hanna Fors (SLU) – bekräfta intresse för gemensam ansökan',
      'Synka med Malin Lampa om tidsplan för ansökningsunderlag (höst 2026)',
    ],
  },
  // ── Aktivitet 9: Åtkomst & schemastyrning ───────────────────────────────
  {
    id: 'atkomst-schema',
    label: 'Aktivitet 9 · Åtkomst, rollmodell & API-råd',
    Icon: ShieldCheck,
    color: 'violet',
    summary: 'När fler entitetstyper och fler aktörer ansluter behövs en rollmodell som bestämmer vem som ser vad, och ett lättviktigt API-råd som godkänner schemaändringar utan att bli en flaskhals.',
    spiral: 'S2',
    spiralNote: 'Etableras i S2 – måste finnas innan data delas utanför kommunen (Boverket, SLU, MSB).',
    enables: ['3-partsflöde federation', 'Integrerad lägesbild', 'Federerad samverkan', 'Revision & spårbarhet'],
    tasks: [
      'Definiera klassificeringsnivåer per entitetstyp: öppen (krontäckning) / intern (dagvattentaxa) / begränsad',
      'Kartlägg OAuth2-scope per entitetstyp: ngsi-ld:read:Tree, ngsi-ld:write:DrainageArea, etc.',
      'Inrätta API-råd (2–3 personer): mandat att godkänna nya scheman och entitetstyper',
      'Välj versionshanteringsstrategi för datakontrakt (semantic versioning: schema/v1, schema/v2)',
      'Dokumentera återkallelseprocedur: vad händer om Boverket upphör att leverera krontäckningsdata?',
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
  'S1':    'Spiral 1 · jul–sep 2026 · Definiera & besluta',
  'S1–S2': 'Spiral 1–2 · process i S1, tecknas i S2',
  'S2':    'Spiral 2 · okt–dec 2026 · Implementera grundnivå',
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

        {/* Nuläge – tekniskt utgångsläge */}
        <Reveal delay={0.06}>
          <div className="mt-8 rounded-2xl border border-warning/20 bg-warning/5 p-6 space-y-5">
            <div>
              <p className="text-warning/70 text-xs tracking-[0.2em] uppercase font-semibold mb-2">Nuläge · tekniskt utgångsläge</p>
              <h3 className="text-white font-display text-lg font-semibold mb-3">Sundsvalls digitala infrastruktur – diwise &amp; NGSI-LD</h3>
              <p className="text-white/65 text-sm leading-relaxed mb-3">
                Sundsvall har via projektet <span className="text-white font-medium">Utveckling Sundsvall</span> byggt upp en av Sveriges mer avancerade kommunala digitala infrastrukturer.
                Kärnan är den öppna IoT-plattformen <span className="text-white font-medium">diwise</span> – ett open source-projekt som omvandlar sensorsignaler (MQTT, LoRaWAN) till 
                strukturerad kontextdata via standarden <span className="text-white font-medium">NGSI-LD</span> och en FIWARE-kompatibel context broker (<span className="text-white font-medium">Orion-LD</span>).
              </p>
              <p className="text-white/65 text-sm leading-relaxed">
                Det är en stark grund – men modellen har en strukturell utmaning när den skalas upp med komplexa datamängder som satellitdata.
              </p>
            </div>

            {/* Problemet med hierarkisk FIWARE-kontextstruktur */}
            <div className="rounded-xl border border-rose/20 bg-rose/5 p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-rose mt-0.5 shrink-0" />
                <div>
                  <p className="text-rose/80 text-xs uppercase tracking-wider font-semibold mb-2">Identifierat strukturellt problem</p>
                  <p className="text-white/70 text-sm leading-relaxed mb-2">
                    Sundsvall kör idag <span className="text-white font-medium">två parallella Orion-LD context brokers</span> – båda med var sin regelmotor som 
                    vuxit organiskt och blivit svåröverskådliga. FIWARE-modellen tenderar att växa in i en <span className="text-white font-medium">hierarkisk kontextstruktur</span> – t.ex. 
                    när väderdata länkas nästlat via <code className="text-warning/80 text-xs bg-warning/10 px-1 rounded">@context</code>-kedjor 
                    och relationer byggs som djupa träd snarare än flata grafer. Varje anrop drar med sig en lång harang av 
                    onödig information uppåt i hierarkin.
                  </p>
                  <p className="text-white/70 text-sm leading-relaxed mb-3">
                    Konsekvensen: systemet blir <span className="text-white font-medium">omöjligt att skala</span> – varje ny datakälla (satellitlager, rasterdata, 
                    tidsserier) ökar komplexiteten exponentiellt snarare än linjärt. FIWARE-modellen i sin nuvarande form 
                    passar väl för IoT-sensorer med enkla entiteter, men <span className="text-white font-medium">är inte designad för kontextdriven geospatial analys</span> med 
                    dynamiska relationer och multidimensionella tidserier.
                  </p>

                  {/* De två brookers */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                    {[
                      { label: 'Broker A', note: 'Primär produktionsbroker. Stor regelmotor med ackumulerade regler. Risk för sidoeffekter vid ny entitetstyp. Svår att testa isolerat.', status: 'Aktiv · behöver utredas' },
                      { label: 'Broker B', note: 'Sekundär broker, delvis parallell logik. Oklart ägarskap på reglerna. Synkronisering mot broker A är manuell och felprone.', status: 'Aktiv · behöver utredas' },
                    ].map((b) => (
                      <div key={b.label} className="rounded-lg border border-rose/15 bg-black/20 p-3">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-white text-xs font-semibold">{b.label}</span>
                          <span className="text-[10px] text-rose/70 border border-rose/20 rounded px-1.5 py-0.5">{b.status}</span>
                        </div>
                        <p className="text-white/55 text-[11px] leading-snug">{b.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Aktivitet 1 – utred brokers */}
            <div className="rounded-xl border border-accent/25 bg-accent/5 p-4">
              <div className="flex items-start gap-3">
                <Zap className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-accent/15 text-accent border-accent/30">Aktivitet 1 · S1</span>
                    <p className="text-accent/80 text-xs uppercase tracking-wider font-semibold">Utred nuvarande context brokers</p>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed mb-3">
                    Kartlägg för- och nackdelar med de två befintliga Orion-LD-instanserna. Analysera regelmotorernas 
                    komplexitet, ägarskap och kopplingar. Ta fram ett konkret förslag på hur en renare, 
                    kontextdriven arkitektur kan se ut – antingen genom refaktorering av befintliga brokers 
                    eller nyutveckling.
                  </p>
                  <ul className="space-y-1.5 mb-3">
                    {[
                      'Inventera alla aktiva regler i båda brokers – ägare, syfte, beroenden',
                      'Identifiera överlapp och konflikter mellan broker A och broker B',
                      'Kartlägg vilka entitetstyper och relationer som skapar djupa hierarkier',
                      'Bedöm om brokers kan sammanfogas, separeras rollmässigt eller ersättas',
                      'Ta fram arkitekturförslag: renare kontextmodell utan nästlade @context-kedjor',
                      'Rekommendera om diwise IoT-lager ska isoleras från analytisk contextmodell',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-white/65 leading-snug">
                        <span className="text-accent mt-0.5 shrink-0">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://catalog.redhat.com/en/software/containers/fiware/orion-ld/61e68c9a4ec9945c187876f2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/25 transition-all"
                  >
                    <ExternalLink className="w-3 h-3 shrink-0" />
                    Red Hat – FIWARE Orion-LD container
                  </a>
                </div>
              </div>
            </div>

            {/* Lösningsriktning */}
            <div className="rounded-xl border border-success/20 bg-success/5 p-4">
              <div className="flex items-start gap-3">
                <GitBranch className="w-4 h-4 text-success mt-0.5 shrink-0" />
                <div>
                  <p className="text-success/80 text-xs uppercase tracking-wider font-semibold mb-2">Riktning framåt – renare, kontextdriven modell</p>
                  <p className="text-white/70 text-sm leading-relaxed mb-3">
                    RECON behöver en <span className="text-white font-medium">renare och mer kontextdriven informationsmodell</span> – där varje informationsobjekt 
                    (träd, yta, temperaturpunkt) bär sin kontext direkt utan att kräva nästlade uppslag i hierarkiska scheman. 
                    Det innebär att separera <span className="text-white font-medium">observation</span> (vad mättes), <span className="text-white font-medium">kontext</span> (var, när, av vem) 
                    och <span className="text-white font-medium">tillämpning</span> (vad det används till) – tre lager som hanteras oberoende men länkas via stabila identifierare.
                  </p>
                  <ul className="space-y-1.5">
                    {[
                      'Flata NGSI-LD-entiteter med direkta relationer – inga nästlade @context-kedjor',
                      'OGC STAC som primärt index för geospatial data – separerat från IoT-entiteterna',
                      'Informationsobjekt med eget ID och livscykel – inte beroende av parent-entiteter',
                      'diwise behålls för IoT-insamling men isoleras från analytisk kontextmodell',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-white/65 leading-snug">
                        <span className="text-success mt-0.5 shrink-0">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* ── Första datakontrakt: träd-use case ──────────────────── */}
            <div className="rounded-xl border border-violet/20 bg-violet/5 p-5 space-y-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-violet/15 text-violet border-violet/30">Aktivitet 2 · S1</span>
                <div className="flex items-center gap-2">
                  <TreePine className="w-4 h-4 text-violet" />
                  <p className="text-violet/80 text-xs uppercase tracking-wider font-semibold">Det första datakontraktet – trädobjektet</p>
                </div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Det minsta möjliga datakontraktet är ett <span className="text-white font-medium">enskilt NGSI-LD-trädobjekt</span> med position, art och krondiameter – 
                skickat från kommunens trädinventering till Orion-LD. Det är enkelt nog att implementera på en dag, 
                men innehåller alla tekniska lager som sedan skalas: autentisering, token exchange, schema och livscykel.
              </p>

              {/* Entitet */}
              <div>
                <p className="text-white/35 text-[10px] uppercase tracking-wider mb-2">Entitetsstruktur – NGSI-LD</p>
                <pre className="text-[11px] text-success/80 bg-black/40 border border-white/8 rounded-lg p-4 overflow-x-auto leading-relaxed">{`{
  "id": "urn:ngsi-ld:Tree:sundsvall-12345",
  "type": "Tree",
  "location": {
    "type": "GeoProperty",
    "value": { "type": "Point", "coordinates": [17.307, 62.390] }
  },
  "species": {
    "type": "Property",
    "value": "Tilia cordata"
  },
  "crownDiameter": {
    "type": "Property",
    "value": 6.2,
    "unitCode": "MTR",
    "observedAt": "2026-06-11T10:00:00Z"
  },
  "health": {
    "type": "Property",
    "value": "good",
    "dataSource": "field-inspection"
  },
  "@context": "https://recon.sundsvall.se/ngsi-ld/context/tree/v1"
}`}</pre>
              </div>

              {/* 2-partsflöde */}
              <div>
                <p className="text-white/35 text-[10px] uppercase tracking-wider mb-3">Steg 1 · 2-partsflöde – Sundsvall ↔ Orion-LD</p>
                <div className="flex items-stretch gap-2 flex-wrap">
                  {/* Part A */}
                  <div className="flex-1 min-w-[140px] rounded-lg border border-accent/20 bg-accent/5 p-3">
                    <p className="text-accent text-[10px] font-bold uppercase tracking-wider mb-1">Part A</p>
                    <p className="text-white text-xs font-semibold mb-1">Sundsvalls kommun</p>
                    <p className="text-white/50 text-[11px]">Trädinventeringssystem (GIS/QGIS export)</p>
                  </div>
                  {/* Token exchange */}
                  <div className="flex flex-col items-center justify-center gap-1 px-1">
                    <div className="flex items-center gap-1">
                      <Key className="w-3 h-3 text-warning" />
                      <ArrowRight className="w-3 h-3 text-gray-600" />
                    </div>
                    <p className="text-[10px] text-warning/70 text-center leading-tight max-w-[72px]">OAuth2<br/>client_credentials</p>
                    <div className="flex items-center gap-1">
                      <ArrowRight className="w-3 h-3 text-gray-600 rotate-180" />
                      <Key className="w-3 h-3 text-success" />
                    </div>
                    <p className="text-[10px] text-success/70 text-center leading-tight max-w-[72px]">JWT Bearer<br/>token</p>
                  </div>
                  {/* Part B */}
                  <div className="flex-1 min-w-[140px] rounded-lg border border-violet/20 bg-violet/5 p-3">
                    <p className="text-violet text-[10px] font-bold uppercase tracking-wider mb-1">Part B</p>
                    <p className="text-white text-xs font-semibold mb-1">Orion-LD (RECON)</p>
                    <p className="text-white/50 text-[11px]">Context broker · tar emot och lagrar entiteten</p>
                  </div>
                </div>
                {/* Flow steps */}
                <ol className="mt-3 space-y-1.5">
                  {[
                    'Kommunen anropar Keycloak med client_id + client_secret → får JWT-token (Bearer)',
                    'Kommunen POST:ar trädobjektet till Orion-LD: POST /ngsi-ld/v1/entities med Authorization: Bearer <token>',
                    'Orion-LD validerar token, kontrollerar scope (ngsi-ld:write:Tree), lagrar entiteten',
                    'Kommunen kan sedan PATCH:a krondiameter när ny mätning görs – samma token, ny observedAt',
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-2 text-[11px] text-white/60 leading-snug">
                      <span className="text-violet/60 font-mono shrink-0 mt-0.5">{i + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* 3-partsflöde */}
              <div className="pt-4 border-t border-white/8">
                <p className="text-white/35 text-[10px] uppercase tracking-wider mb-3">Steg 2 · 3-partsflöde – Sundsvall + Boverket ↔ Orion-LD (federation)</p>
                <div className="flex items-stretch gap-2 flex-wrap">
                  {/* Part A */}
                  <div className="flex-1 min-w-[110px] rounded-lg border border-accent/20 bg-accent/5 p-3">
                    <p className="text-accent text-[10px] font-bold uppercase tracking-wider mb-1">Part A</p>
                    <p className="text-white text-xs font-semibold mb-1">Sundsvall</p>
                    <p className="text-white/50 text-[11px]">Trädinventering med art, position, hälsa</p>
                  </div>
                  <div className="flex flex-col items-center justify-center px-0.5">
                    <ArrowRightLeft className="w-3.5 h-3.5 text-gray-600" />
                  </div>
                  {/* Part B – broker */}
                  <div className="flex-1 min-w-[110px] rounded-lg border border-violet/25 bg-violet/8 p-3">
                    <p className="text-violet text-[10px] font-bold uppercase tracking-wider mb-1">Broker</p>
                    <p className="text-white text-xs font-semibold mb-1">Orion-LD (RECON)</p>
                    <p className="text-white/50 text-[11px]">Federation: berikar Tree-entitet med krontäckning från Boverket</p>
                  </div>
                  <div className="flex flex-col items-center justify-center px-0.5">
                    <ArrowRightLeft className="w-3.5 h-3.5 text-gray-600" />
                  </div>
                  {/* Part C */}
                  <div className="flex-1 min-w-[110px] rounded-lg border border-success/20 bg-success/5 p-3">
                    <p className="text-success text-[10px] font-bold uppercase tracking-wider mb-1">Part C</p>
                    <p className="text-white text-xs font-semibold mb-1">Boverket</p>
                    <p className="text-white/50 text-[11px]">Krontäckningsdata 1.1 m GeoTIFF via API</p>
                  </div>
                </div>
                <ol className="mt-3 space-y-1.5">
                  {[
                    'Orion-LD tar emot Tree-entitet från Sundsvall (steg 1 ovan) och indexerar positionen',
                    'Broker anropar Boverkets API med eget service-token → hämtar krontäckningsvärde för träkets koordinat',
                    'Broker berikar Tree-entiteten med nytt attribut: canopyCover { value: 0.78, dataSource: "boverket-tradtackning-2024" }',
                    'Konsumenter (t.ex. RECON-analysmodul) anropar broker med GET /ngsi-ld/v1/entities/urn:ngsi-ld:Tree:sundsvall-12345 och får det berikade objektet i ett svar – ingen nästling, inga separata anrop',
                    'Token exchange: varje part (Sundsvall, Boverket, broker) har egna credentials – broker gör token exchange internt, konsumenten ser aldrig Boverkets credentials',
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-2 text-[11px] text-white/60 leading-snug">
                      <span className="text-success/60 font-mono shrink-0 mt-0.5">{i + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
                <div className="mt-4 p-3 rounded-lg bg-white/3 border border-white/8">
                  <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Nyckelinsikt</p>
                  <p className="text-white/65 text-xs leading-relaxed">
                    I 3-partsmodellen är <span className="text-white font-medium">broker den enda parten som bär flera tokens</span>. 
                    Sundsvall vet inte om Boverkets API, Boverket vet inte om Sundsvalls inventering – 
                    kontraktet definierar vad broker får hämta, kombinera och exponera. 
                    Det är detta som gör modellen skalbar: lägg till en fjärde part (MSB värmekartering) utan att 
                    ändra hur Sundsvall eller Boverket pratar med systemet.
                  </p>
                </div>
              </div>
            </div>

            {/* Länksektion */}
            <div>
              <p className="text-white/30 text-[10px] uppercase tracking-wider mb-2">Relevanta tekniska referenser</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'utveckling.sundsvall.se', url: 'https://utveckling.sundsvall.se/digital-infrastruktur/' },
                  { label: 'diwise – öppen IoT-plattform', url: 'https://diwise.github.io/' },
                  { label: 'github.com/diwise', url: 'https://github.com/diwise' },
                  { label: 'FIWARE Orion-LD (context broker)', url: 'https://github.com/fiware/context.orion-ld' },
                  { label: 'NGSI-LD standard', url: 'https://ngsi-ld.org/' },
                ].map((ref) => (
                  <a
                    key={ref.url}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/25 transition-all"
                  >
                    <ExternalLink className="w-3 h-3 shrink-0" />
                    {ref.label}
                  </a>
                ))}
              </div>
            </div>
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
