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
    sublabel: 'Externa leverantörer & sensorer · rådata, förbehandlad indata och ombordanalyserad data',
    Icon: Satellite,
    color: 'accent',
    description: 'Indata hämtas från satelliter, IoT-sensorer, myndighetsregister och externa system. Viktigt: inte alla källor levererar ren sensordata. Satelliter och IoT-sensorer ger råa observationer (L0–L2A) – men markbaserade källor och externa system levererar ofta redan processad data: en fartygslista istället för en råbild av vatten. Därtill finns en tredje klass: ombordanalyserad data – satelliter med neurala nätverk ombord och beräkningsinfrastruktur på ISS producerar analysresultat direkt i omloppsbana. Processningsnivån på indata styr hur den hanteras i inmatningslagret och vilket spårbarhetskrav som ställs.',
    components: [
      { name: 'Sentinel-1 SAR', note: 'L1 rådata · Radar · oberoende av moln/mörker · ~6 dagars återkomsttid · ren sensordata' },
      { name: 'Sentinel-2 MSI', note: 'L2A ytreflektans · Optisk · 10–20 m · NDVI, NDWI, marktäcke · ren sensordata' },
      { name: 'Landsat 8/9', note: 'L2 yttemperatur · Termisk (band 10/11) · urbana värmeöar · ren sensordata' },
      { name: 'Satelliter med ombordprocessning (Edge AI)', note: 'Neuralt nätverk körs ombord på satelliten – rådata processas i omloppsbana och resultatet (detektioner, klassificeringar) skickas ned istället för råbilden. Lägre bandbredd, snabbare leverans, men EP-klassad indata. Ex: ESA Phi-Sat-serien, kommersiella edge AI-satelliter' },
      { name: 'ISS – ombordberäkning', note: 'International Space Station har datorinfrastruktur (ex. HPE Spaceborne Computer) som möjliggör mer komplex processning i bana. Data kan analyseras och aggregeras på ISS innan nedladdning – resultat levereras som EP-klassad analytisk produkt, inte råobservation' },
      { name: 'Lantmäteriet NGP', note: 'Förbehandlad registerdata · höjdmodell, fastighetsgränser, vägkartor – inte råmätningar utan klassade produkter' },
      { name: 'SGU brunnsregister', note: 'Förbehandlad registerdata · brunnspositioner och grundvattennivåer aggregerade från historiska mätningar – inte direkta sensormätningar' },
      { name: 'Kommersiella satelliter', note: 'Ofta L2-produkter eller ortorektifierade bilder · hög upplösning (<1 m) · bygglovstillsyn · licensierade' },
      { name: 'Diwise IoT', note: 'L0 sensordata · MQTT/LoRaWAN-insamling → NGSI-LD-transformation via iot-transform-fiware → CIPEn context broker · ren sensordata efter transformering' },
      { name: 'SMHI öppna data', note: 'Modellerad / förbehandlad data · nederbördsprognoser och hydrologiska modeller är inte råobservationer utan beräknade produkter' },
      { name: 'Externa registerdata (AIS, passagedata m.fl.)', note: 'Förbehandlad indata · t.ex. fartygslista från AIS-system – inte en råbild av vatten utan identifierade enheter. Processningsnivån är okänd för RECON och måste märkas i provenance' },
    ],
    standards: ['OGC STAC', 'OGC WCS', 'COG (Cloud Optimized GeoTIFF)', 'INSPIRE-kompatibel metadata', 'FIWARE NGSI-LD (IoT)'],
    processingLevelNote: true,
    combos: [
      {
        useCase: 'Urban träd- & grönyteinventering',
        sources: ['SkySat 0.5 m', 'Sentinel-2 NDVI', 'LiDAR (Lantmäteriet)', 'Boverket krontäckning'],
        why: 'Krondiameter kräver hög upplösning – vitalitet och fenologi fås från Sentinel-2 – höjd från LiDAR',
      },
      {
        useCase: 'Urbana värmeöar',
        sources: ['Landsat LST', 'Sentinel-2 NDVI', 'MSB värmekartering'],
        why: 'Termisk data kräver Landsat – grönstrukturens kyleffekt fås från Sentinel-2 – MSB ger nationell baslinje',
      },
      {
        useCase: 'Vattenuttag & sjönivåer',
        sources: ['Sentinel-1 SAR', 'Sentinel-2 optisk', 'SMHI prognoser'],
        why: 'SAR ser vattenyta oavsett moln – optisk ger kompletterande färganalys – SMHI för hydrologisk kontext',
      },
      {
        useCase: 'Bygglov – förändringsdetektion',
        sources: ['Kommersiell satellit (<1 m)', 'Sentinel-2 (indikation)'],
        why: 'Hög upplösning krävs för enskilda förändringar – Sentinel-2 tillåter billigare breddövervakning',
      },
      {
        useCase: 'Markfuktighet & brandrisk',
        sources: ['Sentinel-1 SAR', 'SMHI väderdata', 'SGI geologiska kartor'],
        why: 'SAR mäter markfukt veckovis – SMHI ger torkklimat-kontext – SGI för jordartens förmåga att hålla vatten',
      },
      {
        useCase: 'Bäckar & diken – översvAmningsrisk',
        sources: ['Sentinel-1 SAR', 'Lantmäteriet höjddata'],
        why: 'SAR idäntifierar vattenyta – höjddata ger avrinningsmodell och lågpunkter',
      },
    ],
  },
  {
    id: 'inlamning',
    pos: 1,
    label: 'Inmatning & validering',
    sublabel: 'Ingest, provenance, processningsnivå, kvalitetsstyrning',
    Icon: GitMerge,
    color: 'violet',
    description: 'Varje inkommande datakälla valideras, källmärks och tilldelas processningsnivå (L0–L2A för satelliter; "extern processad" för register och härledda produkter) innan den passerar vidare. En fartygslista är inte samma typ av indata som en SAR-bild – det måste märkas. Inget data utan spårbarhet och deklarerad processningsnivå.',
    components: [
      { name: 'STAC Catalog', note: 'Indexering av alla spatiala dataset med metadata, processningsnivå och provenance' },
      { name: 'Processningsnivåmärkning', note: 'L0 (råsensor) / L1 (kalibrerad) / L2A (analysprodukt) / EP-känd (ombordanalys med dokumenterad modell) / EP-okänd (extern processad utan känd kedja) – märks per källa vid inmatning. EP-okänd hanteras med lägre tillit som standard; EP-känd (ex. Phi-Sat onboard-modell) ges tillit baserat på modellens dokumentation' },
      { name: 'Kvalitetsfilter', note: 'Molntäcke, datumstämpel, upplösning, bearbetningsnivå – tillämpas på L0–L2A. EP-data får kvalitetsattribut baserat på källans dokumenterade tillförlitlighet' },
      { name: 'Provenance-märkning', note: 'Källa, sensor, version, inläsningsdatum, extern processningskedja (om känd) – följer datan hela vägen' },
      { name: 'Källgodkännanderegister', note: 'Varje källtyp godkänd innan aktivering – inkluderar deklaration av processningsnivå och tillit. EP-källor kräver explicit godkännande av ansvarig informationsägare' },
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
    description: 'Geografisk grunddata och analysprodukter lagras som strukturerad data i öppna format – utan presentationslogik. Lagret vet inte om datan kommer visas på en karta, i en rapport eller i ett AI-system. Det spårar geometrier, attribut, tidsserier och provenance – inte hur de renderas.',
    components: [
      { name: 'Geografisk grunddata (PostGIS)', note: 'Kommunens geodata: fastigheter, vägar, VA, grönyta, bygglov – sparad som tabeller med koordinater, inte som kartor' },
      { name: 'Fastighets- & adresslager', note: 'Från Lantmäteriet NGP – kopplar satellitresultat till specifik fastighet eller adress' },
      { name: 'GeoTIFF / COG', note: 'Rasterdata i moln-optimerat format – streamningsvänligt, ingen inbyggd renderingslogik' },
      { name: 'PostgreSQL + PostGIS', note: 'Öppen källkod – host för kommunens geografiska grunddata och alla bearbetade analysprodukter' },
      { name: 'Tidsseriedata', note: 'NDVI, markfukt m.m. per polygon över tid – grunden för förändringsdetektion' },
      { name: 'OGC STAC-katalog', note: 'Sökning på plats, tidsintervall och datakvalitet via standardiserat API' },
    ],
    standards: ['OGC GeoPackage', 'Cloud Optimized GeoTIFF', 'PostGIS', 'GeoJSON / GeoParquet'],
  },
  {
    id: 'distribution',
    pos: 4,
    label: 'Distribution & API',
    sublabel: 'Fråge-API (GET) och Kommando-API (PUT/POST/DELETE) – åtkomststyrning i båda riktningar',
    Icon: Network,
    color: 'violet',
    description: 'API:et levererar strukturerad information – det gör inga antaganden om hur konsumenten vill presentera den. Inget färgvärde, ingen layoutlogik, ingen klient-specifik formattering. Presentationslagret beställer vad det behöver; distributionslagret levererar informationen ren. MOSA-principen: inga proprietära format som primär kanal. Policy Enforcement Point (PEP) är grindvakten – varje anrop, oavsett metod (GET/PUT/POST/DELETE), måste passera PEP och få behörighet bekräftad innan det når bakomliggande tjänst.',
    components: [
      { name: 'API Gateway · PEP (Policy Enforcement Point)', note: 'Grindvakt framför alla tjänster – validerar signerad JWT, kontrollerar scope mot begärd resurs och HTTP-metod, returnerar 401/403 INNAN bakomliggande tjänst anropas. Gäller för GET och PUT/POST/DELETE. Inget anrop passerar utan giltig policy-beslut.' },
      { name: 'OGC API Features', note: 'Levererar råa geografiska objekt som strukturerad data (GeoJSON) – distribution-lagret vet inte om de ska visas på karta, i en tabell eller i ett AI-system' },
      { name: 'OGC API Processes', note: 'Kör analysmodeller on-demand – returnerar strukturerat resultat, inte en renderbar vy' },
      { name: 'Webhook / Event-API', note: 'Notifikation vid förändring – trigger för ärendesystem och driftsystem' },
      { name: 'OGC API Tiles [→ presentationsgräns]', note: 'Förrenderade bildrutor för karttjänster. Undantag från regeln – existerar enbart på beställning från presentationslagret och bör behandlas som sådan' },
      { name: 'Audit-proxy (spårbarhetstjänst)', note: 'Mellanlager som wrappar varje API-tjänst – loggar konsumentidentitet, begärd resurs, tidpunkt, angett syfte (från OAuth scope/claim) och svarskod. Oföränderlig åtkomstlogg per informationsägare' },
    ],
    standards: ['OGC API Features 1.0', 'OGC API Tiles', 'OpenAPI 3.x', 'OAuth 2.0 / JWT', 'W3C PROV-O (provenance)', 'XACML / OPA (policy engine)'],
    accessPolicyNote: true,
  },
  {
    id: 'presentation',
    pos: 5,
    label: 'Konsumtion & beslutsstöd',
    sublabel: 'Kartor, rapporter, LLM/MCP-agenter, algoritmstyrd återstyrning',
    Icon: Monitor,
    color: 'success',
    description: 'Här och endast här bestäms hur information konsumeras och ageras på. Konsumenterna är både mänskliga (kartor, dashboards, rapporter) och maskinella (LLM-agenter, MCP-verktyg, algoritmer). En LLM som via MCP hämtar satellitdata för att fatta ett styrbeslut är en konsument i detta lager – precis som Origo Map. Byter kommunen kartverktyg eller LLM-plattform åker verktyget ut – datan i lagringslagret rörs inte.',
    components: [
      { name: 'Origo Map', note: 'Kommunens öppna karttjänst (öppen källkod) – lager serveras via OGC API · används i 22+ kommuner' },
      { name: 'Eneo AI', note: 'Kommunal AI-tjänst (öppen källkod) · analys, beslutsstöd och visualisering · nominerad till AI-pris 2025 · 20+ kommuner' },
      { name: 'MCP-verktyg / LLM-agent', note: 'LLM anropar API via MCP-verktyg – hämtar strukturerad geodata, analysresultat eller IoT-tillstånd för resonemang och styrbeslut. Token bär dubbel identitet: applikation + person (se identitetsmodellen)' },
      { name: 'Algoritmstyrd återstyrning', note: 'Automatiserade beslutsflöden som konsumerar data (GET), fattar beslut och skickar kommandon tillbaka (PUT/POST) – t.ex. uppdatera skötselprioritet, trigga larm, starta analysmodell' },
      { name: 'QGIS-integration', note: 'Tekniker och analytiker kopplar direkt mot API – ingen manuell filöverföring' },
      { name: 'Dashboard / rapporter', note: 'Aggregerade indikatorer per förvaltning – trend, avvikelse, historik' },
      { name: 'Export för ärendesystem', note: 'GeoJSON / PDF-underlag kopplas till befintliga ärendeflöden' },
    ],
    standards: ['WMS / WMTS (bakåtkompatibilitet)', 'OGC API Maps', 'GeoJSON', 'MCP (Model Context Protocol)', 'PDF/A för arkivering'],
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
    fullLabel: 'OIDC/OAuth2 – signerad token bär identitet och policy',
    Icon: Lock,
    color: 'accent',
    points: [
      'OpenID Connect (OIDC) som branschstandard – alla aktörer, fysiska personer och system autentiserar via samma etablerade protokoll',
      'Signerad JWT i Authorization-headern – API-gatewayen validerar signaturen mot betrodd IdP (Entra ID) innan något svar produceras',
      'Token bär claims om vem aktören är: fysisk person (personnummer/Entra ID-identitet), icke-fysisk person (organisationsnummer), eller system (client credentials)',
      'En betrodd aktör i ekosystemet kan attestera att token är giltig – Entra ID eller federerad IdP bekräftar att identiteten stämmer och att avtalet gäller',
      'System-till-system: OAuth 2.0 Client Credentials – organisationsnummer i claim, inget mänskligt inlogg',
      'Klassificering per datalager (öppen / intern / begränsad) – scope i token bestämmer vad aktören når',
    ],
  },
  {
    id: 'separation',
    label: 'Geo-info ≠ presentation',
    fullLabel: 'Geografisk information är ren data – inte ett presentationsobjekt',
    Icon: Database,
    color: 'violet',
    points: [
      'Geografisk information (koordinater, geometrier) hålls ren – inga antaganden om hur den ska presenteras bakas in',
      'Primärentiteten (ett träd, en fastighet, en vattenyta) kopplar till geografisk information i sammanställningslagret – ingen presentationslogik där',
      'API:et levererar strukturerad information – det bestämmer inte färg, symbol, etikett eller layout',
      'Presentationslagret är det enda lagret som får beställa hur något presenteras',
      'Brott mot detta: presentationslogik läcker ned i informations- eller distributionslagret – mellanlager förorenas och blir svåra att byta ut',
    ],
  },
  {
    id: 'accesspolicy',
    label: 'Åtkomstpolicy',
    fullLabel: 'Åtkomst valideras av informationsägaren – alltid på avsändarsidan',
    Icon: Lock,
    color: 'accent',
    points: [
      'Åtkomstpolicyn valideras i API:et innan svar returneras – inte av konsumenten efter mottagning',
      'Har data nått konsumenten innan behörigheten kontrollerats har information redan läckt – oavsett vad konsumenten sedan gör med den',
      'Det är alltid avsändaren (informationsägaren) som ansvarar för att rätt behörighet krävs – konsumenten ska aldrig agera behörighetsvakt för data den inte borde ha tagit emot',
      'Varje API-endpoint deklarerar sin policy: vem får fråga, om vad, i vilket scope – och svarar 401/403 innan payload produceras',
      'Gäller per lager: distributionslagret enforcar, lagringslagret enforcar – ingen litar på att ett högre lager redan har kontrollerat',
    ],
  },
  {
    id: 'sparbarhet',
    label: 'Spårbarhet',
    fullLabel: 'Teknisk spårbarhet: vem läste – juridisk styrning: vad de fick göra',
    Icon: GitMerge,
    color: 'violet',
    points: [
      'Teknisk spårbarhet = vem som läste vad och när – audit-proxyn loggar varje anrop mot API:et',
      'Vad konsumenten gör med datan efter leverans kan inte kontrolleras tekniskt – så fort data lämnat API:et kan den kombineras med andra system, exporteras eller vidareanvändas',
      'Metadata kopplad till informationen kan inte enforcias på teknisk nivå – du kan inte fysiskt förhindra att konsumenten ignorerar den',
      'Styrning av post-leverans användning kräver juridisk nivå: datadelningsavtal, användningsvillkor och avtalade ändamålsbegränsningar',
      'Kombinationen teknisk + juridisk ger fullständig datastyrning – tekniken bevisar vem som läste, juridiken reglerar vad de fick göra',
    ],
  },
  {
    id: 'bidir',
    label: 'Dubbelriktat API',
    fullLabel: 'Fråge-API och Kommando-API – läsning och inmatning är separata mönster',
    Icon: ArrowRight,
    color: 'success',
    points: [
      'GET = fråge-API – läser tillstånd, inga sidoeffekter, idempotent, cachebar. Används för datahämtning, analysbeslut och visualisering',
      'PUT / POST / DELETE = kommando-API – ändrar tillstånd. PUT ersätter, POST skapar, DELETE tar bort. Alla kräver starkare behörighetskrav än GET',
      'Återstyrning: ett beslut fattat på basis av data kan skickas tillbaka som ett kommando – t.ex. uppdatera prioritet, trigga ärende, korrigera attribut',
      'Fråge- och kommandoflöden bör ha separata scope i token – läsrättighet ger inte automatiskt skrivrättighet',
      'Inmatning av information (POST/PUT) valideras mot samma policy-chain som läsning – åtkomst enforcar på avsändarsidan i båda riktningarna',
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

                          {/* PEP-flöde för distribution-lagret */}
                          {layer.accessPolicyNote && (
                            <div className="mt-4 pt-3 border-t border-edge">
                              <p className="text-white/30 text-[10px] uppercase tracking-wider mb-3">Policy Enforcement Point · anropskedja</p>
                              <div className="rounded-lg border border-violet/20 bg-violet/5 p-3">
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-white/30 justify-center mb-2">
                                  <span className="px-2 py-0.5 rounded border border-white/10 text-white/40">Konsument + JWT</span>
                                  <ArrowRight size={9} className="text-white/20" />
                                  <span className="px-2 py-0.5 rounded border border-violet/30 text-violet/60 font-semibold">PEP (API Gateway)</span>
                                  <ArrowRight size={9} className="text-white/20" />
                                  <span className="px-2 py-0.5 rounded border border-white/10 text-white/40">Audit-proxy</span>
                                  <ArrowRight size={9} className="text-white/20" />
                                  <span className="px-2 py-0.5 rounded border border-white/10 text-white/40">Bakgrundstjänst</span>
                                </div>
                                <div className="grid grid-cols-3 gap-2 text-[10px]">
                                  <div className="text-center">
                                    <p className="text-rose-300/70 font-semibold mb-0.5">PEP kontrollerar</p>
                                    <p className="text-white/30 leading-snug">Token giltig? Scope matchar? Metod tillåten?</p>
                                    <p className="text-rose-300/50 mt-1">→ 401/403 om nej</p>
                                  </div>
                                  <div className="text-center">
                                    <p className="text-violet/70 font-semibold mb-0.5">Audit loggar</p>
                                    <p className="text-white/30 leading-snug">Identitet, resurs, metod, syfte, svarskod</p>
                                    <p className="text-violet/50 mt-1">→ oavsett utfall</p>
                                  </div>
                                  <div className="text-center">
                                    <p className="text-success/70 font-semibold mb-0.5">Tjänst svarar</p>
                                    <p className="text-white/30 leading-snug">Bara om PEP godkänt – aldrig direkt från konsument</p>
                                    <p className="text-success/50 mt-1">→ 200 + data</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Datakällskombinationer per use case */}
                          {layer.combos && (
                            <div className="mt-4 pt-3 border-t border-edge">
                              <p className="text-white/30 text-[10px] uppercase tracking-wider mb-3">Källkombinationer per use case – alla källor är primära för sin användning</p>
                              <div className="space-y-2">
                                {layer.combos.map((combo) => (
                                  <div key={combo.useCase} className="rounded-lg border border-edge bg-surface/40 p-3">
                                    <p className="text-white/75 text-xs font-semibold mb-1.5">{combo.useCase}</p>
                                    <div className="flex flex-wrap gap-1.5 mb-1.5">
                                      {combo.sources.map((src) => (
                                        <span key={src} className={`text-[10px] px-2 py-0.5 rounded-full border ${c.pill}`}>{src}</span>
                                      ))}
                                    </div>
                                    <p className="text-white/35 text-[11px] leading-snug">{combo.why}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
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

        {/* Ombordprocessning – förbättringar per datakälla */}
        <Reveal delay={0.088}>
          <div className="mt-8 rounded-2xl border border-accent/25 bg-accent/5 p-6 space-y-5">
            <div>
              <p className="text-accent/80 text-[10px] font-semibold uppercase tracking-widest mb-1">Förbättringsmöjligheter · ombordprocessning</p>
              <h3 className="text-white font-semibold text-base">Vad vi kan bearbeta innan data skickas till marken – idag vs möjlig förbättring</h3>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Två grundproblem driver behovet av ombordprocessning:
              satellitkontakten med en markstation varar bara några minuter per omloppsbana
              och nedlänksbandbredden är hårt begränsad –
              samtidigt är en stor del av rådata av <span className="text-white font-medium">för dålig kvalitet för att vara användbar</span>
              (moln, atmosfärsbrus, lutning, skugga).
              Varje onödig byte som skickas ned tar upp tid som kunde använts till värdefull data.
              Ju mindre varje analysenhet är, desto snabbare leverans –
              <span className="text-white font-medium"> målet är att maximera information per bit i nedlänken</span>,
              inte att maximera datamängden.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="rounded-lg border border-rose-500/15 bg-rose-500/5 p-3">
                <p className="text-rose-300/70 text-[10px] font-semibold uppercase tracking-wider mb-1">Problem: tid</p>
                <p className="text-white/40 text-[11px] leading-relaxed">
                  En satellit har kontakt med en markstation i bara några minuter per pass (~5–10 min).
                  Hela råscenen ryms ofta inte – prioritering och filtrering måste ske i bana, inte på marken.
                </p>
              </div>
              <div className="rounded-lg border border-amber-400/15 bg-amber-400/5 p-3">
                <p className="text-amber-300/70 text-[10px] font-semibold uppercase tracking-wider mb-1">Problem: kvalitet</p>
                <p className="text-white/40 text-[11px] leading-relaxed">
                  30–70 % av optiska satellitscener är täckta av moln eller atmosfärsbrus.
                  Att ladda ned dessa bytes ger ingen information – bara slöseri med den begränsade nedlänkstiden.
                </p>
              </div>
              <div className="rounded-lg border border-success/15 bg-success/5 p-3">
                <p className="text-success/70 text-[10px] font-semibold uppercase tracking-wider mb-1">Lösning: onboard-filter</p>
                <p className="text-white/40 text-[11px] leading-relaxed">
                  Filtrera bort dålig data ombord. Beräkna index och detektioner ombord.
                  Skicka ned bara det som är analyserat och användbart –
                  ett tal istället för hundratals MB råbild.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                {
                  source: 'Sentinel-1 SAR',
                  color: 'accent',
                  today: 'Full L1 GRD-scen laddas ned (~1 GB/scen) → förändringsdetektion och vattenyta beräknas på marken',
                  improve: [
                    'Onboard change detection → transmittera bara förändrade pixlar/polygoner (upp till 95 % bandbreddsminskning)',
                    'Onboard flood/vattendetektering → skicka ned utbredningspolygon, inte råscen',
                    'Onboard fartygsdetektion → lista med positioner och klassificeringar istället för råbild av havet',
                  ],
                },
                {
                  source: 'Sentinel-2 MSI',
                  color: 'violet',
                  today: 'Alla 13 band laddas ned inklusive molniga scener (30–70 % av data är oanvändbara moln) → molnfiltrering på marken',
                  improve: [
                    'Onboard molnmaskering (demonstrerat med ESA Phi-Sat-1) → bara molnfria pixlar transmitteras',
                    'Onboard index-beräkning → skicka NDVI/NDWI/EVI direkt, inte alla råband',
                    'Onboard klassificering av marktäcke → kategorikarta istället för spektralbild',
                  ],
                },
                {
                  source: 'Landsat 8/9',
                  color: 'success',
                  today: 'Full termisk och optisk scen laddas ned → LST-beräkning och hotspot-analys görs på marken',
                  improve: [
                    'Onboard LST-beräkning → transmittera temperaturkarta direkt, inte råband 10/11',
                    'Onboard hotspot-detektion → lista med koordinater och temperaturavvikelser för urbana värmeöar',
                  ],
                },
                {
                  source: 'Kommersiella satelliter (hög upplösning)',
                  color: 'accent',
                  today: 'Ortorektifierade L2-bilder levereras → objekt- och förändringsdetektion körs på marken',
                  improve: [
                    'AI-detektion ombord → leverera "lista på nya byggnader" eller "förändrade ytor" istället för HD-bild',
                    'Drastisk bandbreddsminskning och snabbare time-to-result för bygglovstillsyn',
                  ],
                },
                {
                  source: 'ISS – Spaceborne Computer',
                  color: 'violet',
                  today: 'Ej del av dagens flöde – möjlighet att utnyttja beräkningsinfrastruktur i omloppsbana',
                  improve: [
                    'Multi-temporal analys direkt i bana – rullande NDVI-komposit mot historisk baslinje, anomali-detektion i realtid',
                    'Mer komplex fusion av Sentinel-1 + Sentinel-2 i omloppsbana → nedladdning av fusionerad analysprodukt',
                  ],
                },
              ].map((row) => {
                const colorMap = {
                  accent: { border: 'border-accent/20', label: 'text-accent', bg: 'bg-accent/5' },
                  violet: { border: 'border-violet/20', label: 'text-violet', bg: 'bg-violet/5' },
                  success: { border: 'border-success/20', label: 'text-success', bg: 'bg-success/5' },
                }
                const c = colorMap[row.color]
                return (
                  <div key={row.source} className={`rounded-xl border ${c.border} ${c.bg} p-4`}>
                    <p className={`text-[10px] font-bold uppercase tracking-wider ${c.label} mb-2`}>{row.source}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <p className="text-white/30 text-[10px] uppercase tracking-wider mb-1">Idag</p>
                        <p className="text-white/45 text-[11px] leading-relaxed">{row.today}</p>
                      </div>
                      <div>
                        <p className={`text-[10px] uppercase tracking-wider mb-1 ${c.label}`}>Förbättring med ombordprocessning</p>
                        <ul className="space-y-1">
                          {row.improve.map((item) => (
                            <li key={item} className="text-white/55 text-[11px] leading-snug flex items-start gap-1.5">
                              <span className={`${c.label} shrink-0 mt-0.5`}>→</span>{item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Träna på marken – kör ombord */}
            <div className="rounded-xl border border-white/10 bg-white/3 p-4 space-y-3">
              <p className="text-white/50 text-[10px] font-semibold uppercase tracking-wider">Arbetsflöde · träna på marken, kör analysen ombord</p>
              <p className="text-white/45 text-[11px] leading-relaxed">
                Träning av modellen <span className="text-white/70 font-medium">kan inte ske ombord</span> –
                CPU-begränsningar, power budget och minnestak gör det tekniskt omöjligt med de moduler vi arbetat med.
                Träning sker alltid på marken mot historisk satellitdata och valideras mot fältdata
                innan modellen laddas upp. Satelliten kör enbart <span className="text-white/70 font-medium">inferens</span> –
                det beräknade resultatet skickas ned, inte råbilden.
              </p>
              <div className="flex flex-wrap items-start gap-2 text-[11px] text-white/30 justify-center">
                {[
                  { step: '1', label: 'Definiera parametrar', note: 'Vad? Lövtäckning %, för vilka AOI-polygoner, vilken noggrannhet' },
                  { step: '2', label: 'Träna på marken', note: 'Historisk satellitdata + fältdata. Träning ombord är ej möjlig – CPU/power budget räcker inte' },
                  { step: '3', label: 'Validera & godkänn', note: 'Modellen testas mot hållen valideringsdata på marken. Godkänd precision krävs INNAN uppladdning' },
                  { step: '4', label: 'Komprimera till rimlig storlek', note: 'Kvantisering INT8/INT4, pruning – modellen måste rymmas inom hårdvarans minnesgräns. Precision mot storlek är den primära design-avvägningen' },
                  { step: '5', label: 'Ladda upp via uplink', note: 'OTA-uppladdning – begränsad bandbredd, schemaläggs' },
                  { step: '6', label: 'Ned: parametervärden', note: 'Lövtäckning 73 % för polygon X – inte råbild. Modellversion + AOI ingår i provenance' },
                ].map((s, i, arr) => (
                  <div key={s.step} className="flex items-start gap-1.5">
                    <div className="flex flex-col items-center">
                      <div className={`rounded-full border text-[10px] font-bold w-5 h-5 flex items-center justify-center shrink-0 ${
                        s.step === '3' ? 'border-amber-400/40 bg-amber-400/10 text-amber-300' :
                        s.step === '4' ? 'border-rose-400/40 bg-rose-400/10 text-rose-300' :
                        'border-accent/30 bg-accent/10 text-accent'
                      }`}>{s.step}</div>
                      <div className="text-center mt-1 w-24">
                        <p className="text-white/50 text-[10px] font-medium leading-tight">{s.label}</p>
                        <p className="text-white/25 text-[10px] leading-tight mt-0.5">{s.note}</p>
                      </div>
                    </div>
                    {i < arr.length - 1 && <ArrowRight size={10} className="text-white/15 mt-2 shrink-0" />}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-white/5">
                <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-2.5">
                  <p className="text-rose-300/80 text-[10px] font-semibold uppercase tracking-wider mb-1">Hårt krav: minnesgräns</p>
                  <p className="text-white/40 text-[11px] leading-relaxed">Modulens minnesbudget är begränsad – modellen måste kvantiseras (INT8/INT4) och prunas kraftigt för att rymmas. Precision mot storlek är den primära design-avvägningen</p>
                </div>
                <div className="rounded-lg border border-amber-400/15 bg-amber-400/5 p-2.5">
                  <p className="text-amber-300/70 text-[10px] font-semibold uppercase tracking-wider mb-1">Hårt krav: power budget</p>
                  <p className="text-white/40 text-[11px] leading-relaxed">Satellit-AI-chips (ex. Intel Movidius på Phi-Sat) körs inom en strikt energibudget. Träning drar för mycket ström – inferens är ok. Energiförbrukning per inferens måste mätas och godkännas</p>
                </div>
                <div className="rounded-lg border border-success/15 bg-success/5 p-2.5">
                  <p className="text-success/70 text-[10px] font-semibold uppercase tracking-wider mb-1">Vinst: tid och bandbredd</p>
                  <p className="text-white/40 text-[11px] leading-relaxed">Nedlänk med ett tal (lövtäckning 73 %) istället för hundratals MB rådata. Resultatet är tillgängligt sekunder efter passage, inte timmar</p>
                </div>
              </div>
            </div>

            <p className="text-white/30 text-xs leading-relaxed border-t border-white/5 pt-4">
              <span className="text-white/50">Konsekvens för inmatningslagret:</span> ombordanalyserad data (EP-känd) märks med
              vilken onboard-modell som användes, dess version och de AOI-parametrar som styrde analysen –
              det är en del av provenance-kedjan och styr hur resultatet värderas i analyslagret.
              Modellversionen är kritisk: byter man modell ombord utan att uppdatera provenance bryter spårbarhetskedjan.
            </p>

            {/* Use case-lämplighet för ombordprocessning */}
            <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 space-y-3">
              <p className="text-amber-300/80 text-[10px] font-semibold uppercase tracking-wider">Vilka use case lämpar sig för ombordprocessning?</p>
              <p className="text-white/45 text-[11px] leading-relaxed">
                Eftersom vi inte kan träna ombord och bara kan ta emot resultatet (inte råbild) måste
                valideringen på marken vara klar <span className="text-white/70 font-medium">innan</span> vi vet att vi får rätt svar.
                Use case måste vara väldefinierade nog att vi kan sätta acceptanskrav och verifiera dem mot fältdata.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="rounded-lg border border-success/20 bg-success/5 p-3">
                  <p className="text-success text-[10px] font-semibold uppercase tracking-wider mb-2">✓ Lämpliga use case</p>
                  <ul className="space-y-1">
                    {[
                      'Lövtäckning / kronslutningsgrad – väldefinierat mätvärde, jämförbart mot fältmätningar',
                      'Vattenytedetektion – binär, Sentinel-1 SAR ger tydlig signal',
                      'Molndetektion – demonstrerat med Phi-Sat-1, välkänt problem',
                      'Förändringsdetektion (binär) – "förändrat / ej förändrat" mot baslinjeepok',
                      'Vegetation stress-index – kan valideras mot historisk NDVI',
                    ].map((item) => (
                      <li key={item} className="text-white/40 text-[11px] flex items-start gap-1.5 leading-snug">
                        <span className="text-success/50 shrink-0">·</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-3">
                  <p className="text-rose-300 text-[10px] font-semibold uppercase tracking-wider mb-2">✗ Olämpliga use case</p>
                  <ul className="space-y-1">
                    {[
                      'Bygglovstillsyn – rättsliga konsekvenser kräver råbild som bevis, inte bara ett AI-beslut',
                      'Komplexa klassificeringar med många klasser – modell överstiger hårdvarans minnesgräns',
                      'Use case som saknar tillräcklig fältdata för att validera modellen på marken',
                      'Uppgifter med hög felkostnad där vi inte kan verifiera resultatet i efterhand',
                    ].map((item) => (
                      <li key={item} className="text-white/40 text-[11px] flex items-start gap-1.5 leading-snug">
                        <span className="text-rose-400/50 shrink-0">·</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-white/30 text-[11px] leading-relaxed border-t border-white/5 pt-2">
                <span className="text-white/45">Princip:</span> om vi inte kan verifiera modellens svar mot oberoende fältdata
                på marken <span className="text-white/60 font-medium">innan</span> driftsättning –
                ska use caset inte köras ombord. Vi måste veta att vi får rätt svar
                innan vi avsäger oss möjligheten att se råbilden.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Öppna frågor – ombordprocessning */}
        <Reveal delay={0.089}>
          <div className="mt-8 rounded-2xl border border-white/10 bg-surface/40 p-5">
            <p className="text-white/30 text-[10px] uppercase tracking-wider mb-3">Öppna frågor · ombordprocessning</p>
            <ul className="space-y-2">
              {[
                'Är kapabiliteten (onboard AI-compute) tillgänglig att köpa/hyra från befintliga operatörer – eller kräver det en egen uppsändning?',
                'Kommersiella aktörer vill tjäna pengar på sina satelliter – befintliga äldre satelliter saknar ofta kapaciteten. Vilka operatörer erbjuder faktiskt compute-as-a-service?',
                'Kan Rymdstyrelsen (SNSA) vara villiga att sponsra/samfinansiera egna satelliter inom ramen för smarta samhällen och datasoveränitet? Samarbetsavtal att utreda.',
                'Är det enbart ekonomiska aspekter – eller finns det politiska, suveränitets- och forskningsmotiv som gör eget ägarskap motiverat oberoende av kostnad?',
              ].map((q) => (
                <li key={q} className="flex items-start gap-2 text-white/45 text-[11px] leading-snug">
                  <span className="text-white/20 shrink-0 mt-0.5">?</span>{q}
                </li>
              ))}
            </ul>
            <p className="text-white/20 text-[10px] mt-3 leading-relaxed">Se mötesanteckning 2026-06-26 · ombordprocessning och rymdsouveränitet för fullständig hypotesdiskussion.</p>
          </div>
        </Reveal>

        {/* Åtkomstpolicy – avsändarens ansvar */}
        <Reveal delay={0.09}>
          <div className="mt-8 rounded-2xl border border-rose-500/25 bg-rose-500/5 p-6 space-y-5">
            <div>
              <p className="text-rose-300 text-[10px] font-semibold uppercase tracking-widest mb-1">Säkerhetsprincip att följa</p>
              <h3 className="text-white font-semibold text-base">Åtkomstpolicy valideras på informationsägarens sida – inte konsumentens</h3>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Det är alltid <span className="text-white font-medium">avsändaren</span> – informationsägaren, API:t –
              som ansvarar för att validera att konsumenten har rätt att ta emot data.
              Om kontrollen delegeras till konsumenten har data redan lämnat systemet när behörigheten prövas.
              Det kallas informationsläckage och är ett strukturellt arkitekturfel, inte bara ett konfigurationsproblem.
            </p>
            <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 px-4 py-3">
              <p className="text-rose-300/80 text-xs font-semibold mb-1">Grundregel</p>
              <p className="text-white/65 text-sm leading-relaxed">
                API:et svarar <span className="text-white font-medium">401 eller 403</span> innan det
                producerar något svar alls. Inte efter. Inte i ett mellansteg hos konsumenten.
                Avsändaren kontrollerar – konsumenten tar emot eller nekas.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-4">
                <p className="text-rose-300 text-[10px] font-semibold uppercase tracking-wider mb-2">⚠️ Fel – konsumentsidevalidering</p>
                <p className="text-white/50 text-xs leading-relaxed">
                  Konsumenten anropar API:et, tar emot data, och kontrollerar sedan om den
                  hade rätt att se den. Data har redan lämnat avsändaren.
                  Alla mellansteg – cache, logg, nätverksdump – kan ha fångat den.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/3 p-4 flex flex-col justify-center items-center gap-2">
                <div className="text-xs text-white/30 text-center leading-relaxed space-y-1">
                  <div className="px-3 py-1 rounded border border-success/30 text-success/70">Konsument skickar token</div>
                  <div className="text-white/20">↓ når API-gateway</div>
                  <div className="px-3 py-1 rounded border border-success/30 text-success/70">API validerar policy</div>
                  <div className="text-white/20">↓ 401/403 om ej behörig</div>
                  <div className="px-3 py-1 rounded border border-success/30 text-success/70">Data produceras & levereras</div>
                </div>
              </div>
              <div className="rounded-xl border border-success/25 bg-success/5 p-4">
                <p className="text-success text-[10px] font-semibold uppercase tracking-wider mb-2">✓ Rätt – API enforcar policy</p>
                <p className="text-white/50 text-xs leading-relaxed">
                  API:et validerar token, scope och dataklasskrav <span className="text-white/70 font-medium">innan</span> något
                  data produceras. Nekas konsumenten ser de noll bytes – inte nedskalad data,
                  inte redigerad data, utan ingenting.
                </p>
              </div>
            </div>
            <p className="text-white/35 text-xs leading-relaxed border-t border-white/5 pt-4">
              <span className="text-white/55">Konsekvens av korrekt policystyrning:</span> varje lager
              (lagring, distribution, analys) enforcar sin egen policy oberoende –
              ingen antar att ett högre eller lägre lager redan har gjort kontrollen.
              Defense in depth: behörighetsgränsen hålls vid källan, inte i slutledet.
            </p>
          </div>
        </Reveal>

        {/* Identitets- och tillitsmodell */}
        <Reveal delay={0.092}>
          <div className="mt-8 rounded-2xl border border-accent/25 bg-accent/5 p-6 space-y-5">
            <div>
              <p className="text-accent/80 text-[10px] font-semibold uppercase tracking-widest mb-1">Identitet & tillit · OpenID Connect</p>
              <h3 className="text-white font-semibold text-base">Signerad token bär vem du är och vad du har rätt till</h3>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Varje anrop till API:et bär en <span className="text-white font-medium">signerad JWT</span> i Authorization-headern.
              Tokenen är utfärdad av en betrodd identitetstjänst – Entra ID eller federerad IdP –
              som attesterar att identiteten är verifierad och att avtalet gäller.
              API-gatewayen validerar signaturen och claims <span className="text-white font-medium">innan</span> anropet
              når bakomliggande tjänst. Alla aktörer – personer, organisationer och system – använder
              samma standard: <span className="text-white font-medium">OpenID Connect</span> som branschstandard för autentisering
              och <span className="text-white font-medium">OAuth 2.0</span> för auktorisering.
            </p>

            {/* Token anatomy */}
            <div className="rounded-lg border border-accent/20 bg-deep/60 px-4 py-3 font-mono">
              <p className="text-accent/60 text-[10px] uppercase tracking-wider mb-2">JWT claims · exempel</p>
              <div className="space-y-0.5 text-[11px]">
                <div><span className="text-white/35">sub</span><span className="text-white/20">: </span><span className="text-success/70">"19801231-1234"</span><span className="text-white/20">  // personnummer eller system-id</span></div>
                <div><span className="text-white/35">actor_type</span><span className="text-white/20">: </span><span className="text-accent/70">"physical_person"</span><span className="text-white/20">  // physical_person | legal_entity | system</span></div>
                <div><span className="text-white/35">org_number</span><span className="text-white/20">: </span><span className="text-accent/70">"556123-4567"</span><span className="text-white/20">  // krävs för legal_entity & system</span></div>
                <div><span className="text-white/35">purpose</span><span className="text-white/20">: </span><span className="text-violet/70">"building_permit_review"</span><span className="text-white/20">  // deklarerat syfte</span></div>
                <div><span className="text-white/35">scope</span><span className="text-white/20">: </span><span className="text-violet/70">"geodata:read features:read"</span><span className="text-white/20">  // vad aktören når</span></div>
                <div><span className="text-white/35">iss</span><span className="text-white/20">: </span><span className="text-white/40">"https://login.microsoftonline.com/..."</span><span className="text-white/20">  // betrodd IdP</span></div>
              </div>
            </div>

            {/* Two flows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-4">
                <p className="text-accent text-[10px] font-semibold uppercase tracking-wider mb-2">Fysisk person</p>
                <p className="text-white/50 text-[11px] leading-relaxed mb-3">
                  Handläggare, analytiker, konsult – en människa loggar in.
                </p>
                <div className="space-y-1 text-[11px] text-white/35">
                  <div className="flex items-center gap-2">
                    <span className="text-accent/50 shrink-0">1.</span>
                    <span>OIDC Authorization Code + PKCE</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-accent/50 shrink-0">2.</span>
                    <span>Entra ID autentiserar – BankID eller lösenord</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-accent/50 shrink-0">3.</span>
                    <span>Token innehåller personnummer + org</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-accent/50 shrink-0">4.</span>
                    <span>Entra ID attesterar: rätt person, rätt avtal</span>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-violet/20 bg-violet/5 p-4">
                <p className="text-violet text-[10px] font-semibold uppercase tracking-wider mb-2">System / organisation (icke-fysisk)</p>
                <p className="text-white/50 text-[11px] leading-relaxed mb-3">
                  Ärendesystem, analysmotor, annan kommuns plattform – maskin till maskin.
                </p>
                <div className="space-y-1 text-[11px] text-white/35">
                  <div className="flex items-center gap-2">
                    <span className="text-violet/50 shrink-0">1.</span>
                    <span>OAuth 2.0 Client Credentials</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-violet/50 shrink-0">2.</span>
                    <span>Systemet autentiserar med client_id + secret</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-violet/50 shrink-0">3.</span>
                    <span>Token innehåller organisationsnummer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-violet/50 shrink-0">4.</span>
                    <span>Org.nr kopplas mot avtalsdatabas – rätt aktör bekräftas</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust model */}
            <div className="rounded-xl border border-white/10 bg-white/3 p-4">
              <p className="text-white/50 text-[10px] font-semibold uppercase tracking-wider mb-3">Tillitskedja · Entra ID som ekosystemankare</p>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-white/30 justify-center">
                <span className="px-2 py-1 rounded border border-accent/25 text-accent/60">Aktör begär token</span>
                <span>→</span>
                <span className="px-2 py-1 rounded border border-white/10 text-white/40">Entra ID / fed. IdP</span>
                <span className="text-white/20">(attesterar)</span>
                <span>→</span>
                <span className="px-2 py-1 rounded border border-white/10 text-white/40">Signerad JWT</span>
                <span>→</span>
                <span className="px-2 py-1 rounded border border-success/25 text-success/60">API-gateway validerar</span>
                <span>→</span>
                <span className="px-2 py-1 rounded border border-white/10 text-white/40">Policy enforcar</span>
                <span>→</span>
                <span className="px-2 py-1 rounded border border-white/10 text-white/40">Data levereras</span>
              </div>
              <p className="text-white/30 text-[11px] leading-relaxed mt-3">
                En betrodd aktör inom ekosystemet – t.ex. Sundsvalls Entra ID-tenant eller
                en federerad kommunal IdP – kan attestera att token är giltig och att aktören
                har rätt avtal. API:et behöver inte känna till varje enskild konsument –
                det litar på attestationen från den betrodda källan.
              </p>
            </div>

            {/* MCP / LLM agent identity */}
            <div className="rounded-xl border border-violet/20 bg-violet/5 p-4 space-y-3">
              <div>
                <p className="text-violet text-[10px] font-semibold uppercase tracking-wider mb-0.5">MCP · AI-agent som API-konsument</p>
                <p className="text-white/70 text-xs font-medium">Dubbel identitet: verktyget och personen</p>
              </div>
              <p className="text-white/50 text-[11px] leading-relaxed">
                När ett LLM (t.ex. Eneo AI) anropar ett API via ett{' '}
                <span className="text-white/70 font-medium">MCP-verktyg</span> finns det två separata identiteter
                i interaktionen – den AI-applikation som gör anropet och den mänskliga användare som
                styr LLM:en. API:et behöver validera <span className="text-white/70 font-medium">båda</span>.
                Policyn är skärningspunkten: vad AI-appen är godkänd att göra{' '}
                <span className="text-white/50">∩</span> vad personen har rätt till.
              </p>
              <div className="rounded-lg border border-violet/15 bg-deep/60 px-3 py-2.5 font-mono">
                <p className="text-violet/50 text-[10px] uppercase tracking-wider mb-1.5">JWT · MCP-scenario (Token Exchange RFC 8693)</p>
                <div className="space-y-0.5 text-[11px]">
                  <div><span className="text-white/35">sub</span><span className="text-white/20">: </span><span className="text-success/70">"19801231-1234"</span><span className="text-white/20">  // personen som styr LLM:en</span></div>
                  <div><span className="text-white/35">azp</span><span className="text-white/20">: </span><span className="text-accent/70">"eneo-ai-prod"</span><span className="text-white/20">  // AI-applikationen (MCP-klienten)</span></div>
                  <div><span className="text-white/35">act.sub</span><span className="text-white/20">: </span><span className="text-violet/70">"mcp-geodata-tool-v1"</span><span className="text-white/20">  // det specifika MCP-verktyget</span></div>
                  <div><span className="text-white/35">scope</span><span className="text-white/20">: </span><span className="text-violet/70">"geodata:read"</span><span className="text-white/20">  // intersection: app ∩ person</span></div>
                  <div><span className="text-white/35">purpose</span><span className="text-white/20">: </span><span className="text-violet/70">"urban_heat_analysis"</span></div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="rounded-lg border border-white/10 bg-white/3 p-3">
                  <p className="text-white/45 text-[10px] font-semibold uppercase tracking-wider mb-1.5">API kontrollerar</p>
                  <ul className="space-y-1">
                    {[
                      'Är AI-applikationen godkänd? (azp i allowlist)',
                      'Har personen rätt behörighet? (sub + org)',
                      'Är MCP-verktyget känt? (act.sub)',
                      'Är scope = intersection av båda?',
                    ].map((item) => (
                      <li key={item} className="text-white/35 text-[11px] flex items-start gap-1.5">
                        <span className="text-violet/40 shrink-0 mt-0.5">·</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-rose-500/15 bg-rose-500/5 p-3">
                  <p className="text-rose-300/70 text-[10px] font-semibold uppercase tracking-wider mb-1.5">Nekas om</p>
                  <ul className="space-y-1">
                    {[
                      'AI-appen inte finns i godkänd lista',
                      'Personen saknar avtal för datasetet',
                      'MCP-verktyget är okänt eller ej godkänt',
                      'Scope-intersection är tom',
                    ].map((item) => (
                      <li key={item} className="text-white/35 text-[11px] flex items-start gap-1.5">
                        <span className="text-rose-400/40 shrink-0 mt-0.5">·</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-success/15 bg-success/5 p-3">
                  <p className="text-success/70 text-[10px] font-semibold uppercase tracking-wider mb-1.5">Token Exchange-flöde</p>
                  <div className="space-y-0.5 text-[11px] text-white/30">
                    <div>Person loggar in → Entra ID</div>
                    <div className="text-white/15">↓ user token</div>
                    <div>AI-app + user token → IdP</div>
                    <div className="text-white/15">↓ OBO / Token Exchange</div>
                    <div>Ny token med sub + azp + act</div>
                    <div className="text-white/15">↓</div>
                    <div className="text-success/50">API validerar alla tre</div>
                  </div>
                </div>
              </div>
              <p className="text-white/25 text-[11px] leading-relaxed">
                Samma token-modell gäller oavsett om det är Eneo AI, ett externt analysverktyg
                eller en anpassad MCP-klient. Entra ID attesterar interaktionen –
                API:et ser vem som utfärdat token, vilken applikation och för vilken person.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Spårbarhet – gräns mellan teknisk och juridisk styrning */}
        <Reveal delay={0.095}>
          <div className="mt-8 rounded-2xl border border-violet/25 bg-violet/5 p-6 space-y-5">
            <div>
              <p className="text-violet text-[10px] font-semibold uppercase tracking-widest mb-1">Spårbarhet & datastyrning</p>
              <h3 className="text-white font-semibold text-base">Teknisk spårbarhet slutar vid leveranspunkten</h3>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Audit-proxyn loggar <span className="text-white font-medium">vem som läste</span> vad och när.
              Det är allt tekniken kan garantera.
              Så fort data har lämnat API:et kan konsumenten kombinera den med andra system,
              bearbeta den lokalt eller vidarebefordra den – det går inte att fysiskt förhindra på teknisk nivå.
              Metadata kopplad till informationen kan inte enforcias av avsändaren efter leverans.
              Styrning av vad konsumenten <span className="text-white font-medium">får göra</span> med datan
              kräver juridisk nivå: datadelningsavtal och avtalade ändamålsbegränsningar.
            </p>
            <div className="rounded-lg border border-violet/20 bg-violet/5 px-4 py-3">
              <p className="text-violet/80 text-xs font-semibold mb-1">Mönster: tjänst av en tjänst</p>
              <p className="text-white/65 text-sm leading-relaxed">
                Varje API-tjänst exponeras via en{' '}
                <span className="text-white font-medium">audit-proxy</span> som wrappar den.
                Proxyn loggar varje anrop och svar. Det ger informationsägaren
                ett bevis på att konsument X läste dataset Y vid tidpunkt Z –
                men inte ett tekniskt hinder mot vad X gör med Y efteråt.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-success/20 bg-success/5 p-4">
                <p className="text-success text-[10px] font-semibold uppercase tracking-wider mb-2">✓ Tekniken kan</p>
                <ul className="space-y-1">
                  {[
                    'Logga vem som läste, vad och när',
                    'Neka åtkomst innan data levereras',
                    'Registrera deklarerat syfte i anropet',
                    'Skapa oföränderlig åtkomstlogg',
                    'Detektera ovanliga åtkomstmönster',
                  ].map((item) => (
                    <li key={item} className="text-white/45 text-[11px] flex items-start gap-1.5">
                      <span className="text-success/60 shrink-0">·</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
                <p className="text-rose-300 text-[10px] font-semibold uppercase tracking-wider mb-2">✗ Tekniken kan inte</p>
                <ul className="space-y-1">
                  {[
                    'Kontrollera vad konsumenten gör med datan efter leverans',
                    'Förhindra att ren data kombineras med andra system',
                    'Enforca metadata-villkor hos konsumenten',
                    'Stoppa vidareanvändning eller export lokalt',
                    'Fysiskt förhindra att datan kopieras',
                  ].map((item) => (
                    <li key={item} className="text-white/45 text-[11px] flex items-start gap-1.5">
                      <span className="text-rose-400/60 shrink-0">·</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
              <p className="text-amber-300 text-[10px] font-semibold uppercase tracking-wider mb-2">Juridisk nivå kompletterar</p>
              <p className="text-white/55 text-[11px] leading-relaxed">
                Datadelningsavtalet definierar vad konsumenten <span className="text-white/75">avtalsenligt</span> får
                göra med levererad data. Audit-loggen ger bevismaterial om avtalet bryts –
                men avtalet är förutsättningen. Teknisk spårbarhet utan juridisk ram är ett halvt styrmedel.
                Tekniken bevisar att det skedde. Juridiken avgör om det fick ske.
              </p>
            </div>
            <p className="text-white/35 text-xs leading-relaxed border-t border-white/5 pt-4">
              <span className="text-white/55">Flöde:</span>{' '}
              Konsument → Audit-proxy (loggar in) → API-gateway (policy) → data levereras →
              Audit-proxy (loggar ut) → <span className="text-white/40">[ teknisk kontroll slutar här ]</span> →
              Konsument processar lokalt → Juridiken styr vad som är tillåtet
            </p>
          </div>
        </Reveal>

        {/* Dubbelriktat API – fråge vs kommando */}
        <Reveal delay={0.098}>
          <div className="mt-8 rounded-2xl border border-success/25 bg-success/5 p-6 space-y-5">
            <div>
              <p className="text-success text-[10px] font-semibold uppercase tracking-widest mb-1">Dubbelriktat API · interaktiva element</p>
              <h3 className="text-white font-semibold text-base">Fråge-API och Kommando-API – arkitekturen flödar åt båda håll</h3>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Arkitekturen är inte enbart läsande. Data och beslut rör sig i båda riktningarna –
              ut som observationer och analyser, in som kommandon och återstyrning.
              Fråge-API och Kommando-API är separata mönster med separata behörighetskrav.
              Läsrättighet ger inte automatiskt skrivrättighet.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded font-mono text-[11px] border border-accent/30 text-accent/80 bg-accent/10">GET</span>
                  <p className="text-accent text-[10px] font-semibold uppercase tracking-wider">Fråge-API · läsning</p>
                </div>
                <p className="text-white/45 text-[11px] leading-relaxed mb-3">
                  Läser tillstånd utan sidoeffekter. Idempotent och cachebar.
                  Används för datahämtning, analysbeslut och visualisering.
                </p>
                <ul className="space-y-1">
                  {[
                    'Hämta satellitanalys för en polygon',
                    'Fråga efter tillstånd för ett GIS-objekt',
                    'Läs tidsseriedata för NDVI-index',
                    'Sök i STAC-katalogen',
                    'Hämta IoT-sensorvärden från context broker',
                  ].map((item) => (
                    <li key={item} className="text-white/35 text-[11px] flex items-start gap-1.5">
                      <span className="text-accent/50 shrink-0">·</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-success/20 bg-success/5 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded font-mono text-[11px] border border-success/30 text-success/80 bg-success/10">PUT</span>
                  <span className="px-2 py-0.5 rounded font-mono text-[11px] border border-success/30 text-success/80 bg-success/10">POST</span>
                  <span className="px-2 py-0.5 rounded font-mono text-[11px] border border-rose-400/30 text-rose-400/80 bg-rose-400/10">DELETE</span>
                  <p className="text-success text-[10px] font-semibold uppercase tracking-wider">Kommando-API · inmatning</p>
                </div>
                <p className="text-white/45 text-[11px] leading-relaxed mb-3">
                  Ändrar tillstånd. PUT ersätter, POST skapar, DELETE tar bort.
                  Kräver starkare behörighetskrav och lämnar spår i audit-loggen.
                </p>
                <ul className="space-y-1">
                  {[
                    'Mata in beslut från handläggare (återstyrning)',
                    'Uppdatera prioritet på en grönyteskötselyta',
                    'Skapa nytt ärende från analysresultat',
                    'Korrigera attribut på ett GIS-objekt',
                    'Trigga analysmodell via OGC API Processes',
                  ].map((item) => (
                    <li key={item} className="text-white/35 text-[11px] flex items-start gap-1.5">
                      <span className="text-success/50 shrink-0">·</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Återstyrning / feedback loop */}
            <div className="rounded-xl border border-white/10 bg-white/3 p-4">
              <p className="text-white/50 text-[10px] font-semibold uppercase tracking-wider mb-3">Återstyrning · beslut som flödar tillbaka in i systemet</p>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-white/30 justify-center">
                <span className="px-2 py-1 rounded border border-accent/25 text-accent/60">Data in (sensorer, satelliter)</span>
                <ArrowRight size={10} className="text-white/20" />
                <span className="px-2 py-1 rounded border border-white/10 text-white/40">Analys & beslut</span>
                <ArrowRight size={10} className="text-white/20" />
                <span className="px-2 py-1 rounded border border-success/25 text-success/60">Kommando ut (PUT/POST)</span>
                <ArrowRight size={10} className="text-white/20" />
                <span className="px-2 py-1 rounded border border-white/10 text-white/40">Tillståndsuppdatering</span>
              </div>
              <p className="text-white/30 text-[11px] leading-relaxed mt-3 text-center">
                Ett beslut fattat på basis av data kan skickas tillbaka som ett kommando –
                systemet är aktivt, inte bara observerande.
                Scope i token separerar: <code className="text-accent/50">geodata:read</code> ≠ <code className="text-success/50">geodata:write</code>.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Geo-info separation – förorening vs rent lager */}
        <Reveal delay={0.1}>
          <div className="mt-8 rounded-2xl border border-violet/25 bg-violet/5 p-6 space-y-5">
            <div>
              <p className="text-violet text-[10px] font-semibold uppercase tracking-widest mb-1">Arkitekturproblem att undvika</p>
              <h3 className="text-white font-semibold text-base">Presentationslogik som läcker ned i informationslagret</h3>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Geografisk information (koordinater, geometrier) är ren data –
              den ska inte bära antaganden om hur den presenteras.
              När primärentiteten (ett träd, en fastighet, en vattenyta) kopplas till geografisk information
              i sammanställningslagret sker det utan presentationslogik.
              Det är två saker som lätt blandas ihop men måste hållas isär.
            </p>
            <div className="rounded-lg border border-violet/20 bg-violet/5 px-4 py-3">
              <p className="text-violet/80 text-xs font-semibold mb-1">Grundregel</p>
              <p className="text-white/65 text-sm leading-relaxed">
                Att något ska visas på en karta är en <span className="text-white font-medium">presentationsdetalj</span> –
                inte något som lagrings- eller distributionslagret ska känna till.
                Lagring och distribution levererar strukturerad information.
                Det är presentationslagret som bestämmer att den informationen ska renderas på en karta,
                i en tabell, som ett diagram eller i ett PDF.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-4">
                <p className="text-rose-300 text-[10px] font-semibold uppercase tracking-wider mb-2">⚠️ Förorenat mellanlager</p>
                <p className="text-white/50 text-xs leading-relaxed">
                  Informations- eller distributionslagret börjar svara med färgkoder,
                  symbolvarianter eller klient-specifikt formaterade objekt.
                  Lagret är nu kopplat till en specifik konsument och kan inte bytas ut utan att bråka.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/3 p-4 flex flex-col justify-center items-center gap-2">
                <div className="text-xs text-white/30 text-center leading-relaxed space-y-1">
                  <div className="px-3 py-1 rounded border border-white/10 text-white/50">Geo-info (ren)</div>
                  <div className="text-white/20">↓ sammankoppling</div>
                  <div className="px-3 py-1 rounded border border-violet/30 text-violet/70">Informationslager (ren)</div>
                  <div className="text-white/20">↓ strukturerad leverans</div>
                  <div className="px-3 py-1 rounded border border-white/10 text-white/50">API (d.v.s. dum rör)</div>
                  <div className="text-white/20">↓ beställning</div>
                  <div className="px-3 py-1 rounded border border-success/30 text-success/70">Presentation (bestämmer hur)</div>
                </div>
              </div>
              <div className="rounded-xl border border-success/25 bg-success/5 p-4">
                <p className="text-success text-[10px] font-semibold uppercase tracking-wider mb-2">✓ Rent lager</p>
                <p className="text-white/50 text-xs leading-relaxed">
                  Informationslagret levererar strukturerade fakta.
                  API:et är en dum rör – det vet inte om svaret ska bli en karta, en tabell eller ett PDF.
                  Presentationslagret är det enda som bestämmer hur något ser ut.
                </p>
              </div>
            </div>
            <p className="text-white/35 text-xs leading-relaxed border-t border-white/5 pt-4">
              <span className="text-white/55">Konsekvens av ren separation:</span> samma informationsobjekt kan
              konsumeras av Origo Map, QGIS, ett ärendesystem och en AI-modell parallellt –
              utan att något av dem äger eller låser in datan.
            </p>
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
            <div className="mb-5 rounded-xl border border-accent/20 bg-accent/5 px-4 py-4 space-y-3">
              <p className="text-accent/80 text-[11px] font-semibold uppercase tracking-wider">Arkitekturmål: geokartan som visualiseringslager</p>
              <p className="text-white/65 text-[11px] leading-relaxed">
                Målet är att geokartan primärt ska vara <span className="text-white/85 font-medium">visualiseringslagret</span>,
                inte datalagret. Data lever i PostGIS, STAC-katalogen och context brokern – kartan
                strömmar det via öppna OGC-gränssnitt och renderar resultatet utan att äga en kopia.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-3">
                  <p className="text-rose-300 text-[10px] font-semibold uppercase tracking-wider mb-1">Undvika</p>
                  <p className="text-white/50 text-[11px] leading-relaxed">
                    Exportera analysfiler till kartverktyget – datan låses in, dupliceras och hamnar ur synk.
                    Kartverktyget blir datakopian, inte fönstret mot källan.
                  </p>
                </div>
                <div className="rounded-lg border border-success/20 bg-success/5 p-3">
                  <p className="text-success text-[10px] font-semibold uppercase tracking-wider mb-1">Målbild</p>
                  <p className="text-white/50 text-[11px] leading-relaxed">
                    Kartan prenumererar på lager via OGC API – datan strömmas live. Byter kommunen kartverktyg
                    åker verktyget ut, datan stannar kvar hos sin ägare och är omedelbart tillgänglig i nästa verktyg.
                  </p>
                </div>
              </div>
              <p className="text-white/35 text-[11px] leading-relaxed">
                Det innebär också att samma underlag kan visas i Origo Map, QGIS och ett ärendesystem
                parallellt utan att kopieras – och att en analytiker som kopplar upp sig mot API:et
                alltid ser den senaste versionen av datan, inte en snapshot från förra veckan.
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
