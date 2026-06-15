import { useState } from 'react'
import {
  Satellite,
  Database,
  Layers,
  Network,
  BarChart3,
  Monitor,
  GitMerge,
  Lock,
  Globe,
  Cpu,
  ArrowRight,
  Info,
} from 'lucide-react'
import Reveal from './Reveal'

/**
 * Teknisk arkitektur – RECON
 * Lagerbild av RECON:s arkitektur: från rådata till beslutsunderlag.
 * Grundad i MOSA-principen och federerad informationsarkitektur.
 */

// ── Arkitekturskikt ──────────────────────────────────────────────────────────

const LAYERS = [
  {
    id: 'kallor',
    pos: 0,
    label: 'Datakällor',
    sublabel: 'Externa leverantörer & sensorer',
    Icon: Satellite,
    color: 'accent',
    description: 'Rådata hämtas från satelliter, Lantmäteriet, SGU och andra myndigheter. Ingen källa är primär – RECON kombinerar dem baserat på use case.',
    components: [
      { name: 'Sentinel-1 SAR', note: 'Radar · oberoende av moln/mörker · ~6 dagars återkomsttid' },
      { name: 'Sentinel-2 MSI', note: 'Optisk · 10–20 m upplösning · NDVI, NDWI, marktäcke' },
      { name: 'Landsat 8/9', note: 'Termisk (band 10/11) · urbana värmeöar · 30 m' },
      { name: 'Lantmäteriet NGP', note: 'Höjddata, fastighetsgränser, vägkartor · öppen data' },
      { name: 'SGU brunnsregister', note: 'Grundvattendata · enskilda brunnar · REST API' },
      { name: 'Kommersiella satelliter', note: 'Hög upplösning (<1 m) · bygglovstillsyn · licensierade' },
      { name: 'Diwise IoT', note: 'Öppen IoT-plattform · iot-agent, iot-core, iot-device-mgmt · MQTT/LoRaWAN-insamling → NGSI-LD-transformation via iot-transform-fiware → CIPEn context broker' },
      { name: 'SMHI öppna data', note: 'Nederbörds- och hydrologiska prognoser · REST API · komplement till satellitobservationer' },
    ],
    standards: ['OGC STAC', 'OGC WCS', 'COG (Cloud Optimized GeoTIFF)', 'INSPIRE-kompatibel metadata', 'FIWARE NGSI-LD (IoT)'],
  },
  {
    id: 'inlamning',
    pos: 1,
    label: 'Inmatning & validering',
    sublabel: 'Ingest, provenance, kvalitetsstyrning',
    Icon: GitMerge,
    color: 'violet',
    description: 'Varje inkommande observation valideras, källmärks och tilldelas kvalitetsattribut innan den passerar vidare. Inget data utan spårbarhet.',
    components: [
      { name: 'STAC Catalog', note: 'Indexering av alla spatiala dataset med metadata och provenance' },
      { name: 'Kvalitetsfilter', note: 'Molntäcke, datumstämpel, upplösning, bearbetningsnivå (L1–L2A)' },
      { name: 'Provenance-märkning', note: 'Källa, sensor, version, inläsningsdatum – följer datan hela vägen' },
      { name: 'Källgodkännanderegister', note: 'Varje källtyp godkänd innan aktivering – kopplar till governance' },
    ],
    standards: ['OGC STAC 1.0', 'ISO 19115 Metadata', 'PROV-O (W3C provenance ontologi)'],
  },
  {
    id: 'behandling',
    pos: 2,
    label: 'Behandling & analys',
    sublabel: 'Rasterprocessing, index, modeller',
    Icon: Cpu,
    color: 'accent',
    description: 'Rådata omvandlas till analytiska produkter: index, klassificeringar och förändringskartor. Alla modeller versionshanteras i ett modellregister.',
    components: [
      { name: 'Vegetationsindex (NDVI/EVI)', note: 'Grönytor, skogssammansättning, restaureringsuppföljning' },
      { name: 'Vattenindex (NDWI/MNDWI)', note: 'Vattenyteutbredning, bäckmonitorering, dräneringsstatus' },
      { name: 'Termisk analys', note: 'Urbana värmeöar, relativa yttemperaturer, säsongsvariation' },
      { name: 'SAR-markfukt', note: 'Sentinel-1 backscatter → markfuktskattning per pixel' },
      { name: 'Marktäckeklassificering', note: 'Hårdyta / vegetation / vatten / skog – ML-stödd, konfidensvärde per klass' },
      { name: 'Förändringsdetektion', note: 'Diff mellan tidpunkter – underlag för tillsyn och uppföljning' },
    ],
    standards: ['OGC API Processes', 'openEO API', 'GDAL/PROJ öppna bibliotek', 'versionshantering via DVC'],
  },
  {
    id: 'lagring',
    pos: 3,
    label: 'Lagring & katalog',
    sublabel: 'Spatiala databaser, tidsserie, metadata',
    Icon: Database,
    color: 'success',
    description: 'Bearbetade produkter och tidsserier lagras i öppna, standardiserade format. Sundsvalls befintliga GIS-lager är primär ankardata – satellitanalys kopplas alltid mot kommunens egna geodata. Katalogen gör data sökbar per yta, tidpunkt och datakvalitet.',
    components: [
      { name: 'Sundsvalls geokartor (PostGIS)', note: 'Kommunens befintliga GIS-lager: fastigheter, vägar, VA, grönyta, bygglov – primärt ankarlager för all satellitanalys' },
      { name: 'Fastighets- & adresslager', note: 'Från Lantmäteriet NGP – kopplar satellitresultat till specifik fastighet eller adress' },
      { name: 'GeoTIFF / COG', note: 'Rasterdata i moln-optimerat format – streamningsvänligt' },
      { name: 'PostgreSQL + PostGIS', note: 'Öppen källkod – host för kommunens GIS-lager och alla bearbetade analysprodukter' },
      { name: 'Tidsseriedata', note: 'NDVI, markfukt m.m. per polygon över tid – grunden för förändringsdetektion' },
      { name: 'OGC STAC-katalog', note: 'Sökning på plats, tidsintervall och datakvalitet via standardiserat API' },
    ],
    standards: ['OGC GeoPackage', 'Cloud Optimized GeoTIFF', 'PostGIS', 'GeoJSON / GeoParquet'],
  },
  {
    id: 'distribution',
    pos: 4,
    label: 'Distribution & API',
    sublabel: 'Öppna gränssnitt, rättighets- och åtkomststyrning',
    Icon: Network,
    color: 'violet',
    description: 'Data och analysprodukter exponeras via öppna API:er. MOSA-principen: inga proprietära format som primär kanal. Åtkomst styrs per aktör och datalager.',
    components: [
      { name: 'OGC API Features', note: 'Vektordata som GeoJSON via standard REST – kompatibelt med QGIS, ArcGIS, webbkartor' },
      { name: 'OGC API Maps / Tiles', note: 'Kartbrickor för visualisering – integreras i Origo Map och liknande' },
      { name: 'OGC API Processes', note: 'Kör analysmodeller on-demand via standardiserat gränssnitt' },
      { name: 'Webhook / Event-API', note: 'Notifikation vid förändring – trigger för ärendesystem och driftsystem' },
    ],
    standards: ['OGC API Features 1.0', 'OGC API Tiles', 'OpenAPI 3.x', 'OAuth 2.0 / JWT'],
  },
  {
    id: 'presentation',
    pos: 5,
    label: 'Presentation & beslutsunderlag',
    sublabel: 'Kartor, rapporter, lägesbilder',
    Icon: Monitor,
    color: 'success',
    description: 'GIS-kartor och dashboards ses primärt som visualiseringslager – de renderar satellitanalysens resultat, äger inte data. Underlag serveras via OGC API till de verktyg kommunen redan använder: Origo Map, QGIS och ärendesystem. Samma analys kan presenteras på olika nivåer utan att kopieras eller låsas in i ett specifikt kartverktyg.',
    components: [
      { name: 'Origo Map', note: 'Kommunens öppna karttjänst (öppen källkod) – lager serveras via OGC API · används i 22+ kommuner' },
      { name: 'Eneo AI', note: 'Kommunal AI-tjänst (öppen källkod) · analys, beslutsstöd och visualisering · nominerad till AI-pris 2025 · 20+ kommuner' },
      { name: 'QGIS-integration', note: 'Tekniker och analytiker kopplar direkt mot API – ingen manuell filöverföring' },
      { name: 'Dashboard / rapporter', note: 'Aggregerade indikatorer per förvaltning – trend, avvikelse, historik' },
      { name: 'Export för ärendesystem', note: 'GeoJSON / PDF-underlag kopplas till befintliga ärendeflöden' },
    ],
    standards: ['WMS / WMTS (bakåtkompatibilitet)', 'OGC API Maps', 'GeoJSON', 'PDF/A för arkivering'],
  },
]

// ── Sundsvalls GIS-lager · satellitpotential ────────────────────────────────
// Baserat på behovsworkshops 2026-05-20 och 2026-05-29.
// potential: 'primär' = satellit är primärkälla, 'komplement' = satellit förstärker befintlig data,
//            'uppdatering' = satellit höjer ajourhållningsfrekvens

const GIS_LAYERS_SUNDSVALL = [
  {
    layer: 'Fastighetsregister & byggnadspolygoner',
    source: 'Lantmäteriet NGP',
    status: 'Etablerat',
    potential: 'primär',
    satellite: 'Förändringsdetektion mot fastigheter – Sentinel-2 för indikation, kommersiell satellit (<1 m) för bygglovstillsyn',
    useCases: ['2.1 Bygglov', '2.2 Hårdgjorda ytor'],
  },
  {
    layer: 'Grönytelager',
    source: 'Sundsvalls kommun',
    status: 'Etablerat',
    potential: 'primär',
    satellite: 'NDVI-tidsserier (Sentinel-2) ger återkommande, jämförbara vegetationsmått per polygon – satellit är primärkälla, inte komplement',
    useCases: ['2.4 Restaurering', '2.5 Urbana värmeöar', '2.14 Sidsjön / slåtter'],
  },
  {
    layer: 'Skötselytor (markskötsel)',
    source: 'Kommunens driftförvaltning – fragmenterat',
    status: 'Ofullständigt · saknar samlat register',
    potential: 'komplement',
    satellite: 'Sentinel-2 NDVI bekräftar faktisk växtlighetsstatus jämfört med planerad skötsel – avvikelsedetektion utan manuell kontroll',
    useCases: ['2.14 Sidsjön', '2.4 Restaurering', '2.18 Gemensamma skötselytor'],
  },
  {
    layer: 'Dikeslager (bäckar & diken)',
    source: 'Oklart ursprung – troligen flygfoto + Lantmäteriet',
    status: 'Svårhittat · aktualitet oklar',
    potential: 'primär',
    satellite: 'Sentinel-1 SAR ser genom vegetation och levererar flödeskartläggning oavsett molntäcke – kan uppdatera och validera dikeslagret',
    useCases: ['2.6 Bäckar/diken', '2.3+2.7 Avrinningsmodellering'],
  },
  {
    layer: 'Markfuktighetslager (×2)',
    source: 'Okänt – troligen SGU/SMHI-härlett',
    status: 'Finns i GIS-kartan · kvalitet att utreda',
    potential: 'primär',
    satellite: 'Sentinel-1 SAR (~veckovis) ger faktisk markfukt med hög tidsupplösning – komplement i naturmiljö, primärkälla i stadsmiljö där statiska lager brister',
    useCases: ['2.15 Markfuktighet', '2.6 Bäckar/diken'],
  },
  {
    layer: 'Höjddata & skyfallskartering 2018',
    source: 'Lantmäteriet + konsultframtagen kartering',
    status: 'Etablerat men åldrande',
    potential: 'uppdatering',
    satellite: 'Satellit som förändringssignal mellan Lantmäteri-kampanjer – indikerar var terrängen förändrats och ny modellering behövs',
    useCases: ['2.3+2.7 Höjddata & modellering'],
  },
  {
    layer: 'Parkeringsmark / NVDB-parkering',
    source: 'NVDB (formell) · kommunen (informell saknas)',
    status: 'Formell registrerad · informell saknas',
    potential: 'primär',
    satellite: 'Hög upplösning + AI-detektion av fordon och hårdgjorda ytor – primär metod för att inventera informell parkering',
    useCases: ['2.10 Parkeringsinventering'],
  },
  {
    layer: 'Sjöar & vattenytor (Södra Berget-sjön m.fl.)',
    source: 'Lantmäteriet NGP',
    status: 'Statiskt – ej ajourhållet',
    potential: 'primär',
    satellite: 'Sentinel-1 SAR kartlägger dynamisk vattenyteutbredning oberoende av moln – oberoende tidsserie för vattenuttag och nivåföljning',
    useCases: ['2.13 Vattenuttag / sjönivå', '2.16 Enskilda brunnar'],
  },
  {
    layer: 'Skogliga grunddata',
    source: 'Skogsstyrelsen',
    status: 'Etablerat',
    potential: 'komplement',
    satellite: 'Sentinel-2 fenologi (barr/löv-klassificering) + Sentinel-1 SAR under trädkronor – kompletterar med löpande uppdateringar',
    useCases: ['Skog: barr/löv-blandning', '2.5 Urbana värmeöar'],
  },
  {
    layer: 'Planerad markanvändning (ÖP/DP)',
    source: 'Sundsvalls kommun – plan',
    status: 'Etablerat',
    potential: 'komplement',
    satellite: 'Referenslager för att koppla satellitanalys till specifikt planerat ändamål – stöd för tillsyn av avvikelser',
    useCases: ['2.1 Bygglov', '2.2 Hårdgjorda ytor'],
  },
]

const POTENTIAL_META = {
  primär:      { label: 'Primärkälla',  color: 'success', desc: 'Satellit ersätter eller skapar lager' },
  komplement:  { label: 'Komplement',   color: 'accent',  desc: 'Satellit förstärker befintlig data' },
  uppdatering: { label: 'Ajourhållning', color: 'violet',  desc: 'Satellit höjer uppdateringsfrekvens' },
}

// ── Arkitekturprinciper ─────────────────────────────────────────────────────

const PRINCIPLES = [
  {
    id: 'mosa',
    label: 'MOSA',
    fullLabel: 'Modulär öppen systemarkitektur',
    Icon: Layers,
    color: 'accent',
    points: [
      'Varje komponent kan bytas ut utan att andra påverkas',
      'Öppna standardgränssnitt (OGC, OpenAPI) – ingen proprietär inlåsning',
      'Leverantörsoberoende: samma data kan serveras från annan tjänst eller komponent',
    ],
  },
  {
    id: 'oppendata',
    label: 'Öppna standarder',
    fullLabel: 'OGC / W3C / ISO first',
    Icon: Globe,
    color: 'violet',
    points: [
      'OGC-familjen för geodata – Features, Processes, STAC, Maps',
      'ISO 19115 för metadata – INSPIRE-kompatibilitet',
      'Öppen källkod som default (GDAL, PostGIS, PROJ, Python-ekosystemet)',
    ],
  },
  {
    id: 'federation',
    label: 'Federerat ägarskap',
    fullLabel: 'Varje aktör äger sin data',
    Icon: Network,
    color: 'success',
    points: [
      'Data kopieras inte in centralt – delning sker via avtalade API:er',
      'Kommunen kontrollerar vilka lager som exponeras och för vem',
      'Ny aktör kan ansluta utan att befintliga aktörer påverkas',
    ],
  },
  {
    id: 'sakerhet',
    label: 'Säkerhet & behörighet',
    fullLabel: 'Datanivå, inte enbart appnivå',
    Icon: Lock,
    color: 'accent',
    points: [
      'Klassificering per datalager (öppen / intern / begränsad)',
      'Rollbaserad åtkomst – ingen aktör ser mer än vad avtalet tillåter',
      'Revisionsspårbarhet: alla läs-/skrivoperationer på federerade data loggas',
    ],
  },
]

// ── Spiral-realisering ───────────────────────────────────────────────────────

const SPIRAL_ARCH = [
  {
    spiral: 'S2',
    label: 'Spiral 2 · aug–dec 2026',
    color: 'violet',
    focus: 'Grundarkitektur',
    items: [
      'STAC-katalog och inmatningspipeline för Sentinel-1/2 och Lantmäteriet',
      'PostGIS-databas med fastighetsgränser och kommunens GIS-lager',
      'OGC API Features – första lager tillgängligt i Origo Map',
      'Förändringsdetektion (NDVI, SAR-markfukt) för prioriterade use cases',
      'Grundläggande rollbaserad åtkomst och källgodkännanderegister',
    ],
  },
  {
    spiral: 'S3',
    label: 'Spiral 3 · jan–jun 2027',
    color: 'success',
    focus: 'Automatisering & modeller',
    items: [
      'OGC API Processes – on-demand analysmodeller via öppet gränssnitt',
      'Modellregister med versionshantering och godkännandeflöde',
      'Tidsseriedatabas med historisk data från 2015 (Sentinel-2)',
      'Webhook-API för trigger mot ärendesystem och driftsystem',
      'Utökad federation: region och myndighet kan ansluta',
    ],
  },
  {
    spiral: 'S4',
    label: 'Spiral 4 · jul–dec 2027',
    color: 'accent',
    focus: 'Federerad intelligens',
    items: [
      'Tvärsektoriell lägesbild – kommunen, MSB, räddningstjänst i samma vy',
      'Civil ledningsarkitektur: RECON som sensor i ett större samverkansekosystem',
      'Fullt MOSA-kompatibel: alla komponenter upphandlingsbara separat',
      'Federerad modellkörning – aktörer kör egna modeller mot gemensam data',
    ],
  },
]

// ── CIPEn – City Information Platform ───────────────────────────────────────
// CIPEn bygger på FIWARE Orion-LD (NGSI-LD context broker, github.com/FIWARE/context.Orion-LD).
// Diwise IoT är stödjande bas: iot-agent → iot-core → iot-transform-fiware → CIPEn.
// Domänerna definieras av FIWARE Smart Data Models + Diwise cip-functions.

const CIPEN_CAPABILITIES = [
  {
    id: 'context-mgmt',
    label: 'Kontexthantering (NGSI-LD)',
    note: 'Orion-LD implementerar ETSI NGSI-LD API – standardiserad hantering av entiteter, attribut och relationer med JSON-LD semantik. Entiteter skapas, uppdateras och mergeas via REST.',
  },
  {
    id: 'subscriptions',
    label: 'Prenumerationer & notifieringar',
    note: 'Aktörer prenumererar på förändringar i kontextdata. Vid uppdatering triggas webhooks till ärendesystem, driftsystem eller RECON-analyslagret.',
  },
  {
    id: 'temporal',
    label: 'Temporala frågor',
    note: 'Historik för varje entitet lagras och kan frågas per tidsintervall – grunden för trendanalys och förändringsdetektion mot IoT-mätpunkter.',
  },
  {
    id: 'federation',
    label: 'Federerade kontextkällor',
    note: 'CIPEn kan federera mot flera context brokers (Diwise egen broker + Orion-LD). Varje aktör äger sin kontextdata – ingen central kopia.',
  },
  {
    id: 'linked-data',
    label: 'Länkad data & semantik',
    note: 'JSON-LD @context gör att entiteter länkas till väldefinierade ontologier (Smart Data Models, RealEstateCore, INSPIRE). Möjliggör maskintolkbar tvärsektoriell lägesbild.',
  },
]

const CIPEN_DOMAINS = [
  {
    domain: 'Miljö',
    color: 'success',
    models: [
      { name: 'AirQualityObserved', note: 'Luftkvalitetsmätningar – NOx, PM2.5, CO₂ etc. per plats och tidpunkt' },
      { name: 'IndoorEnvironmentObserved', note: 'Inomhusklimat – temperatur, fukt, CO₂ – stöder energioptimering i fastigheter' },
      { name: 'WeatherObserved', note: 'Vädermätningar – temperatur, nederbörd, vindhastighet – komplement till SMHI' },
    ],
  },
  {
    domain: 'Vatten',
    color: 'accent',
    models: [
      { name: 'WaterQualityObserved', note: 'Vattenkvalitet i sjöar, bäckar och VA-nät – pH, turbiditet, flöde' },
      { name: 'WaterConsumptionObserved', note: 'Smart vattenmätning – förbrukningsdata per fastighet, läckageindikation' },
    ],
  },
  {
    domain: 'Stadsservice (VA & avfall)',
    color: 'violet',
    models: [
      { name: 'WasteContainer', note: 'Avfallsbehållare – fyllnadsgrad, tömningshistorik, position (cip-functions)' },
      { name: 'Sewer', note: 'Ledningsnät – status och larm per sektion (cip-functions)' },
      { name: 'SewagePumpingStation', note: 'Pumpstationer – driftstatus, larmnivåer, körtider (cip-functions)' },
      { name: 'CombinedSewageOverflow', note: 'Bräddning av kombinerade ledningar – händelselogg och volym (cip-functions)' },
    ],
  },
  {
    domain: 'Grönyta & parker',
    color: 'success',
    models: [
      { name: 'GreenspaceRecord', note: 'Grönyteobservationer per polygon – fukt, NDVI-jämförelse, skötselstatus' },
    ],
  },
  {
    domain: 'Enheter & infrastruktur',
    color: 'accent',
    models: [
      { name: 'Device', note: 'FIWARE Smart Data Model för IoT-enheter – typ, läge, senast aktiv, ägare' },
      { name: 'Lifebuoy', note: 'Livbojestatus – anpassad Smart Data Model för Sundsvall (custom cip-functions)' },
    ],
  },
]

// ── Component ───────────────────────────────────────────────────────────────

const COLOR = {
  accent:  { ring: 'border-accent/30',  bg: 'bg-accent/5',  text: 'text-accent',  icon: 'bg-accent/10 border-accent/30',  pill: 'bg-accent/10 text-accent border-accent/20' },
  violet:  { ring: 'border-violet/30',  bg: 'bg-violet/5',  text: 'text-violet',  icon: 'bg-violet/10 border-violet/30',  pill: 'bg-violet/10 text-violet border-violet/20' },
  success: { ring: 'border-success/30', bg: 'bg-success/5', text: 'text-success', icon: 'bg-success/10 border-success/30', pill: 'bg-success/10 text-success border-success/20' },
}

const SPIRAL_COLOR = {
  accent:  'bg-accent/15 text-accent border-accent/30',
  violet:  'bg-violet/15 text-violet border-violet/30',
  success: 'bg-success/15 text-success border-success/30',
}

export default function TechnicalArchitecture() {
  const [openLayer, setOpenLayer] = useState(null)

  return (
    <section className="py-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <Reveal>
          <div className="mb-4">
            <p className="text-accent/80 text-xs tracking-[0.25em] uppercase font-body mb-3">
              RECON · Teknisk arkitektur
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
              Arkitekturöversikt
            </h2>
            <p className="text-white/80 text-base max-w-2xl leading-relaxed mb-3">
              Vi utvecklar en interoperabel civil ledningsarkitektur där satellitdata är en sensor i ett större ekosystem – och där kommuner, regioner och myndigheter kan dela lägesbild och samverka, utan att ge upp äganderätten till sina egna system och data.
            </p>
            <p className="text-white/45 text-sm max-w-2xl leading-relaxed">
              Arkitekturen är uppbyggd i sex skikt – från rådata till beslutsunderlag.
              Grundad i <span className="text-white/70">MOSA</span>,{' '}
              <span className="text-white/70">öppna OGC-standarder</span> och{' '}
              <span className="text-white/70">federerat dataägarskap</span>.
              Klicka på ett skikt för detaljer.
            </p>
          </div>
        </Reveal>

        {/* Lagerbild – pipeline */}
        <Reveal delay={0.06}>
          <div className="mt-8 rounded-2xl border border-edge bg-surface/40 p-6">
            <p className="text-white/35 text-[10px] uppercase tracking-wider mb-5">
              Arkitekturskikt · data flow
            </p>
            <div className="flex flex-col gap-2">
              {LAYERS.map((layer, i) => {
                const c = COLOR[layer.color]
                const { Icon } = layer
                const isOpen = openLayer === layer.id
                return (
                  <div key={layer.id}>
                    <button
                      onClick={() => setOpenLayer(isOpen ? null : layer.id)}
                      className={`w-full text-left rounded-xl border transition-all duration-200 ${
                        isOpen ? `${c.ring} ${c.bg}` : 'border-edge bg-white/[0.02] hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 p-3.5">
                        {/* Layer number */}
                        <span className={`shrink-0 w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center border ${
                          isOpen ? `${c.icon} ${c.text}` : 'border-edge bg-white/5 text-white/30'
                        }`}>
                          {i + 1}
                        </span>
                        {/* Icon */}
                        <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                          isOpen ? c.icon : 'border-edge bg-white/5'
                        }`}>
                          <Icon size={14} className={isOpen ? c.text : 'text-white/40'} />
                        </div>
                        {/* Labels */}
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${isOpen ? 'text-white' : 'text-white/70'}`}>
                            {layer.label}
                          </p>
                          <p className="text-white/35 text-[11px]">{layer.sublabel}</p>
                        </div>
                        {/* Chevron */}
                        <span className={`text-white/30 text-xs transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>
                          ▶
                        </span>
                      </div>

                      {/* Expanded content */}
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1" onClick={(e) => e.stopPropagation()}>
                          <p className="text-white/60 text-xs leading-relaxed mb-4 max-w-2xl">
                            {layer.description}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-4">
                            {layer.components.map((comp) => (
                              <div key={comp.name} className="rounded-lg border border-edge bg-surface/50 p-2.5">
                                <p className="text-white/85 text-xs font-medium">{comp.name}</p>
                                <p className="text-white/40 text-[11px] leading-snug mt-0.5">{comp.note}</p>
                              </div>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-edge">
                            <span className="text-white/30 text-[10px] uppercase tracking-wider mr-1 self-center">Standarder:</span>
                            {layer.standards.map((s) => (
                              <span key={s} className={`text-[10px] px-2 py-0.5 rounded-full border ${c.pill}`}>
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </button>

                    {/* Arrow between layers */}
                    {i < LAYERS.length - 1 && (
                      <div className="flex justify-center py-0.5">
                        <ArrowRight size={12} className="text-white/15 rotate-90" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Arkitekturprinciper */}
        <Reveal delay={0.12}>
          <div className="mt-8">
            <p className="text-white/35 text-[10px] uppercase tracking-wider mb-4">
              Vägledande principer
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRINCIPLES.map((p, pi) => {
                const c = COLOR[p.color]
                const { Icon } = p
                return (
                  <Reveal key={p.id} delay={0.14 + pi * 0.03}>
                    <div className={`rounded-2xl border ${c.ring} ${c.bg} p-5`}>
                      <div className="flex items-start gap-3 mb-3">
                        <div className={`w-8 h-8 rounded-lg border ${c.icon} flex items-center justify-center shrink-0`}>
                          <Icon size={14} className={c.text} />
                        </div>
                        <div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${c.text}`}>{p.label}</span>
                          <p className="text-white/75 text-sm font-medium leading-tight">{p.fullLabel}</p>
                        </div>
                      </div>
                      <ul className="space-y-1.5">
                        {p.points.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2 text-[11px] text-white/55 leading-snug">
                            <span className={`${c.text} shrink-0 mt-0.5`}>→</span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Spiral-realisering av arkitekturen */}
        <Reveal delay={0.2}>
          <div className="mt-10">
            <p className="text-white/35 text-[10px] uppercase tracking-wider mb-4">
              Spiral-realisering · arkitekturens byggstenar per fas
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {SPIRAL_ARCH.map((s, si) => (
                <Reveal key={s.spiral} delay={0.22 + si * 0.04}>
                  <div className="rounded-2xl border border-edge bg-surface/40 p-5 h-full flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${SPIRAL_COLOR[s.color]}`}>
                        {s.spiral}
                      </span>
                      <span className={`text-[10px] font-medium ${
                        s.color === 'violet' ? 'text-violet/70' : s.color === 'success' ? 'text-success/70' : 'text-accent/70'
                      }`}>{s.focus}</span>
                    </div>
                    <p className="text-white/40 text-[11px] mb-3">{s.label}</p>
                    <ul className="space-y-2 mt-auto">
                      {s.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-[11px] text-white/60 leading-snug">
                          <span className="text-white/20 shrink-0 mt-0.5">·</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Sundsvalls GIS-lager & satellitpotential */}
        <Reveal delay={0.22}>
          <div className="mt-10">
            <p className="text-white/35 text-[10px] uppercase tracking-wider mb-1">
              Sundsvalls befintliga GIS-lager · satellitpotential per use case
            </p>
            <p className="text-white/30 text-[11px] mb-3">
              Baserat på behovsworkshops maj 2026. Satellit är aldrig en isolerad källa – värdet skapas när satellitanalys kopplas mot kommunens egna lager.
            </p>
            <div className="mb-5 rounded-xl border border-accent/20 bg-accent/5 px-4 py-3">
              <p className="text-accent/80 text-[11px] font-semibold uppercase tracking-wider mb-1">Arkitekturinriktning: GIS-kartor som visualiseringslager</p>
              <p className="text-white/55 text-[11px] leading-relaxed">
                Vi ser GIS-kartor (Origo Map, QGIS m.fl.) primärt som <span className="text-white/80">visualiseringslager</span>, inte som datakällor eller kopior av data. Satellitanalysen producerar resultat som serveras via öppna OGC-gränssnitt – karttjänsterna renderar dessa lager utan att äga dem. Det innebär att samma underlag kan visas i flera verktyg parallellt, att data förblir hos den aktör som äger den, och att ett byte av kartverktyg inte påverkar analys- eller lagringslagret.
              </p>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-3 mb-5">
              {Object.entries(POTENTIAL_META).map(([key, m]) => {
                const c = COLOR[m.color]
                return (
                  <span key={key} className={`inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full border ${c.pill}`}>
                    <span className="font-semibold">{m.label}</span>
                    <span className="opacity-60">– {m.desc}</span>
                  </span>
                )
              })}
            </div>

            <div className="space-y-2">
              {GIS_LAYERS_SUNDSVALL.map((gl, i) => {
                const m = POTENTIAL_META[gl.potential]
                const c = COLOR[m.color]
                return (
                  <Reveal key={i} delay={0.24 + i * 0.02}>
                    <div className={`rounded-xl border ${c.ring} ${c.bg} p-4`}>
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-white/85 text-[13px] font-medium">{gl.layer}</span>
                          <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${c.pill}`}>{m.label}</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {gl.useCases.map((uc, j) => (
                            <span key={j} className="text-[9px] px-1.5 py-0.5 rounded border border-white/10 text-white/40 bg-white/[0.03]">{uc}</span>
                          ))}
                        </div>
                      </div>
                      <p className="text-white/45 text-[11px] leading-snug mb-1">{gl.satellite}</p>
                      <p className="text-white/25 text-[10px]">Källa: {gl.source} · <span className="italic">{gl.status}</span></p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* CIPEn – City Information Platform */}
        <Reveal delay={0.28}>
          <div className="mt-10">
            <p className="text-white/35 text-[10px] uppercase tracking-wider mb-1">
              CIPEn · City Information Platform
            </p>
            <p className="text-white/30 text-[11px] mb-4">
              CIPEn är ett NGSI-LD-kontextlager baserat på{' '}
              <span className="text-white/50 font-medium">FIWARE Orion-LD</span>{' '}
              (github.com/FIWARE/context.Orion-LD). Diwise IoT är stödjande bas –
              sensormätningar flödar via iot-agent → iot-core → iot-transform-fiware och
              skrivs som FIWARE Smart Data Models till CIPEns context broker. RECON
              konsumerar sedan kontextdata via NGSI-LD API för att berika satellitanalys
              med realtidsobservationer.
            </p>

            {/* Diwise → CIPEn flöde */}
            <div className="mb-6 rounded-xl border border-violet/25 bg-violet/5 px-4 py-3">
              <p className="text-violet/70 text-[10px] uppercase tracking-wider font-semibold mb-2">Diwise IoT som stödjande bas – dataflöde till CIPEn</p>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                {[
                  { label: 'iot-agent', note: 'MQTT/LoRaWAN/CoAP-insamling, sensoravkodning' },
                  { label: 'iot-core', note: 'Berikning med positionsdata och metadata' },
                  { label: 'iot-device-mgmt', note: 'Enhetsregister, konfiguration, larm' },
                  { label: 'iot-transform-fiware', note: 'Transformation till FIWARE Smart Data Models' },
                  { label: 'CIPEn / Orion-LD', note: 'NGSI-LD context broker – entiteter, prenumerationer, temporala frågor', highlight: true },
                ].map((step, i, arr) => (
                  <span key={step.label} className="flex items-center gap-1.5">
                    <span
                      title={step.note}
                      className={`px-2 py-0.5 rounded border text-[10px] font-medium cursor-default ${
                        step.highlight
                          ? 'border-violet/50 bg-violet/15 text-violet'
                          : 'border-edge bg-white/[0.04] text-white/55'
                      }`}
                    >
                      {step.label}
                    </span>
                    {i < arr.length - 1 && <span className="text-white/20">→</span>}
                  </span>
                ))}
              </div>
            </div>

            {/* Grundförmågor */}
            <p className="text-white/30 text-[10px] uppercase tracking-wider mb-3">Grundförmågor (Orion-LD)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
              {CIPEN_CAPABILITIES.map((cap) => (
                <Reveal key={cap.id} delay={0.30}>
                  <div className="rounded-xl border border-violet/25 bg-violet/5 p-3.5">
                    <p className="text-violet/90 text-[12px] font-semibold mb-1">{cap.label}</p>
                    <p className="text-white/45 text-[11px] leading-snug">{cap.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Domäner */}
            <p className="text-white/30 text-[10px] uppercase tracking-wider mb-3">Smart Data Model-domäner i CIPEn</p>
            <div className="space-y-3">
              {CIPEN_DOMAINS.map((d, di) => {
                const c = COLOR[d.color]
                return (
                  <Reveal key={d.domain} delay={0.32 + di * 0.03}>
                    <div className={`rounded-xl border ${c.ring} ${c.bg} p-4`}>
                      <p className={`text-[11px] font-semibold uppercase tracking-wider mb-2 ${c.text}`}>{d.domain}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {d.models.map((m) => (
                          <div key={m.name} className="rounded-lg border border-edge bg-surface/50 p-2.5">
                            <p className="text-white/80 text-[11px] font-medium font-mono">{m.name}</p>
                            <p className="text-white/40 text-[10px] leading-snug mt-0.5">{m.note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}
