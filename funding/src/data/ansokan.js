// Ansökansinnehåll – AI för satellitdatatillämpningar 2026
// Huvudsökande: SLU | Dnr: 2026-00140

export const META = {
  utlysning: 'AI för satellitdatatillämpningar 2026',
  diarienummer: '2026-00140',
  deadline: '18 september 2026',
  maxBudget: '5 000 000 kr',
  maxTid: '2 år',
  projektstart: '27 oktober 2026',
  huvudsokande: 'Sveriges lantbruksuniversitet (SLU)',
  kontaktSLU: ['Harald Klein', 'Hanna Fors'],
  partners: ['Sundsvalls kommun', 'Techseed AB', 'BruhnBruhn Innovation'],
  status: 'UTKAST',
}

export const SAMMANFATTNING = {
  svenska: `SLU ansöker om finansiering för att omsätta sin fleråriga forskning om satellitdatas samhällsnytta 
till operativa AI-modeller för kommunal grönstrukturförvaltning. Behovet är kartlagt genom SLU:s forskning 
och bekräftat i dialog med Sundsvalls kommun – städerna saknar den systematiska övervakning av 
urbana träd och grönstruktur som skogsindustrin byggt upp under 100 år. Det etablerade konsortiet 
med Sundsvalls kommun, Techseed och BruhnBruhn Innovation – som redan samarbetar inom 
RECON-projektet – identifierade SLU:s expertis som den saknade nyckeln. Projektets kärna är att 
träna och driftsätta tre AI-modeller som utnyttjar den AI-teknik som redan finns inbyggd i moderna 
jordobservationssatelliter, men anpassad för urbana förhållanden: (1) semantisk segmentering av 
trädkronor, (2) förändringsdetektion i tidsserier och (3) riskklassificering via datafusion. 
Modellerna valideras av SLU och testas i skarp kommunal miljö i Sundsvall inför permanent 
implementering.`,

  english: `SLU applies for funding to translate its long-standing research on the societal value of satellite 
data into operational AI models for municipal urban green structure management. The need has been 
mapped through SLU research and confirmed in dialogue with Sundsvall municipality – cities lack the 
systematic monitoring of urban trees and green structure that the forestry sector has built over 
100 years. The established consortium – Sundsvall municipality, Techseed and BruhnBruhn Innovation, 
already collaborating in the RECON project – identified SLU’s expertise as the missing key component. 
The project’s core is to train and deploy three AI models that leverage AI technology already embedded 
in modern earth observation satellites, adapted for urban conditions: (1) semantic segmentation of 
tree canopies, (2) change detection in time series and (3) risk classification via data fusion. 
The models are validated by SLU and tested in live municipal operations in Sundsvall prior to 
permanent implementation.`,
}

// De 7 obligatoriska stegen i utlysningen
export const STEG = [
  {
    nr: 1,
    rubrik: 'Identifiering och definition av behov',
    beskrivning: 'Identifiering och definition av behov hos behovsägaren som ska adresseras genom användning av satellitdata.',
    status: 'KOMPLETT',
    innehall: `**Steg 1 är till stor del redan genomfört** genom SLU:s befintliga forskning om satellitdatas 
samhällsnytta. Projektansökan bygger vidare på denna grund.

---

**Behovsägare:** Sundsvalls kommun (park- och naturförvaltning, stadsbyggnadskontoret)

**Grund: SLU:s forskning har identifierat behovet**

SLU har genom forskning inom fjärranalys, urban ekologi och marktäckning etablerat en dokumenterad 
kunskapsbas om vad satellitdata kan bidra med i urbana miljöer. Forskningen visar tydligt att 
kommuner saknar den systematiska, kontinuerliga datainsamling som skogsindustrin byggt upp under 
100 år – och att satellitdata erbjuder ett kostnadseffektivt sätt att fylla detta gap.

**Behovsfördjupning med Sundsvalls kommun (behovsmöte 2026-06-11)**

I dialog med Sundsvalls kommun har SLU:s forskningsresultat validerats mot verklig kommunal vardag. 
Tre konkreta behovsområden har bekräftats:

1. **Krontäckning och vegetationsförändringar** – kommunen saknar löpande uppföljning av hur krontäcket 
   förändras över tid. Uppdateringar sker idag sporadiskt via flygbilder vart 3–5 år.

2. **Urbana värmeöar** – kommunen behöver kunna prioritera åtgärder och simulera effekter av planerade 
   exploateringar och grönstrukturinsatser på 10-årshorisont.

3. **Riskbaserad trädinventering** – manuell inventering på djup nivå är ekonomiskt omöjligt; ett 
   AI-baserat screeningverktyg behövs för att identifiera träd med hög risk (ålder, artsammansättning, 
   kronbalans) för fördjupad inspektion.

**Dataproblem bekräftat:** Befintlig kommunal data om träd är fragmenterad – primärkarta (geometri), 
trädinventering (attributdata) och marktäckningsdata lagras separat utan korsreferenser. 
SLU:s forskning pekar på hur satellitdata kan komplettera och länka samman dessa källor.`,
  },
  {
    nr: 2,
    rubrik: 'Identifiering av kompetens- och samarbetsbehov',
    beskrivning: 'Identifiering av kompetens- eller samarbetsbehov som krävs för en avancerad användning av AI-tekniker vid utveckling av satellitdatabaserade lösningar.',
    status: 'UTKAST',
    innehall: `**Kompetensanalys:**

För att realisera de identifierade behoven krävs kompetens som idag inte finns samlad hos någon 
enskild aktör:

| Kompetensområde | Nuläge | Behov | Aktör |
|---|---|---|---|
| Fjärranalys och satellitdata | SLU har stark akademisk kompetens | Operationalisering för kommunal drift | SLU + BruhnBruhn |
| AI-modellering för urban vegetation | Begränsad – mest skogsmiljö | Anpassning till urbana förhållanden | SLU (lead) |
| Kommunal behovsförankring | Sundsvall har processkompetens | Att översätta forskning till verksamhetsnära verktyg | Sundsvalls kommun |
| Teknisk integration | GIS/QGIS-kompetens finns | API-integration mot kommunala system | Techseed + Sakarta |
| Termiska data / värmeöar | Satellit-termik finns | Tolkning och scenariemodellering | SLU + BruhnBruhn |

**Samarbetsbehov:**
- SLU behöver en kommunal testbädd med verklig driftmiljö → Sundsvalls kommun
- SLU saknar kompetens att bygga driftsättade tekniska system → Techseed/BruhnBruhn
- Kommunen saknar ekologisk och fjärranalytisk expertis → SLU
- Ingen aktör har ensam kapacitet att genomföra träninig av AI-modeller på urban vegetation → 
  kräver kombinationen av SLU:s referensdata + BruhnBruhns AI-infrastruktur`,
  },
  {
    nr: 3,
    rubrik: 'Aktiviteter för att adressera kompetens- och samarbetsbehov',
    beskrivning: 'Definition och genomförande av aktiviteter som bidrar till att uppfylla de kompetens- eller samarbetsbehov inom projektkonsortiet som är relaterade till avancerad användning av AI-tekniker i projektet.',
    status: 'UTKAST',
    innehall: `Eftersom samarbetsbehovet är kartlagt (steg 2) fokuserar steg 3 på ett begränsat antal 
konkreta aktiviteter för att formalisera och aktivera SLU:s roll i konsortiet. 
**Huvudresurserna läggs på steg 4 – AI-modellträning och teknikutveckling.**

---

**A1 – Projektstart och konsortieavtal** *(Okt–Nov 2026)*
Formalisering av samarbetet. Konsortieavtal, rollfördelning, kommunikationskanaler och 
gemensam projektplan fastställs. SLU integreras i det befintliga arbetsflödet från RECON.
*Ansvarig: SLU (lead) + alla partners | Output: Konsortieavtal, projektplan*

**A2 – SLU:s kunskapsöverföring till konsortiet** *(Nov 2026–Jan 2027)*
SLU presenterar relevant forskning om urban grönstruktur, satellitdatas möjligheter och 
begränsningar i urbana miljöer, samt befintliga referensdataset. Konsortiet fastställer 
gemensam metodbas inför AI-träningsfasen.
*Ansvarig: SLU | Output: Metoddokumentation, gemensam kunskapsbas*

**A3 – Datainventering och specifikation för AI-träning** *(Nov 2026–Feb 2027)*
Kartläggning av tillgängliga träningsdata: SLU:s forskningsdata, kommunens inventeringsdata 
och satellitarkiv (Sentinel-2, Planet). Specifikation av vad som behöver samlas in för att 
träna robusta AI-modeller för urban vegetation.
*Ansvarig: SLU + BruhnBruhn + Sundsvalls kommun | Output: Dataspecifikation för AI-träning*`,
  },
  {
    nr: 4,
    rubrik: 'Träna AI-modeller och utveckla satellitbaserad AI-teknik',
    beskrivning: 'Definition av möjliga koncept och utveckling av AI-tekniker och satellitdata som central del för att adressera det identifierade behovet.',
    status: 'UTKAST',
    innehall: `**Detta är projektets tyngdpunkt** – att träna och utveckla de AI-modeller som krävs för att 
göra satelliternas inbyggda AI-teknik och data operationellt användbara för urban grönstrukturanalys.

---

**Utgångspunkt: satelliterna har AI-tekniken – vi tränar den för urbana behov**

Moderna jordobservationssatelliter (Sentinel-2, Planet SuperDove, Landsat) levererar inte bara 
bildata – de är utrustade med eller stöder avancerade AI-tekniker för automatiserad bildanalys, 
förändringsdetektion och klassificering. Utmaningen är att dessa modeller är tränade på generella 
eller skogsbaserade dataset. Projektets kärna är att **träna om och anpassa dessa AI-tekniker 
specifikt för urbana förhållanden**, med SLU:s ekologiska expertis och referensdata som grund.

---

**AI-modell 1: Semantisk segmentering av urbana trädkronor**
Träning av en segmenteringsmodell (t.ex. U-Net/SAM-baserad) på urbant referensmaterial från 
SLU och kommunens fältinventering. Modellen identifierar och avgränsar enskilda trädkronor 
i högupp­lösningsbilder (Planet 3m) och aggregerar till bestånds­nivå (Sentinel-2 10m).
*Input: Planet SuperDove + SLU-referensdata | Output: Krontäckningsskikt med kronindivider*

**AI-modell 2: Tidsserieanalys och förändringsdetektion**
Modell för att detektera förändringar i krontäckning, vitalitet (NDVI-trender) och termiska 
mönster i Sentinel-2 tidsserier. Automatisk flaggning av avvikelser mot historisk baslinje.
*Input: Sentinel-2 tidsserier (2017–nu) | Output: Förändringskartor, avvikelserapporter*

**AI-modell 3: Riskklassificering via fusion av satellit- och inventariedata**
Modell som kombinerar satellitbaserade indikatorer (NDVI, kronbalans, termisk stress) med 
kommunens attributdata (ålder, art, historik) för att klassificera träd i riskklasser.
*Input: Satellitdata + kommunens trädinventering | Output: Riskranking per träd/område*

**Teknikval och infrastruktur:**
- ESA Copernicus Data Space Ecosystem – fri tillgång till Sentinel-data
- Planet Education & Research Program – hög­upplösningsdata
- BruhnBruhn:s AI-träningsinfrastruktur (GPU-kluster, MLOps-pipeline)
- SLU:s referensdatabaser och fältdata som tränings- och valideringsunderlag`,
  },
  {
    nr: 5,
    rubrik: 'Integration och driftssättning av AI-modellerna',
    beskrivning: 'Utveckling av en lösning i form av ett verktyg och/eller arbetssätt baserat på satellitdata och de tränade AI-modellerna.',
    status: 'PLANERAS',
    innehall: `Baserat på de AI-modeller som tränats i steg 4 byggs en komplett, driftsättningsbar lösning 
som gör modellerna tillgängliga i Sundsvalls kommuns vardag.

---

**Teknisk arkitektur:**

*Automatiserad datapipeline:*
Copernicus Open Access Hub → automatisk nedladdning av ny Sentinel-2-data (var 5:e dag) → 
AI-modellerna körs automatiskt → resultat lagras och jämförs med historisk baslinje.

*Gränssnitt för kommunen:*
- QGIS-plugin: GIS-handläggare ser krontäckningsskikt, flaggade förändringar och riskklassificerade träd direkt i kommunens kartverktyg
- Automatisk avvikelserapport per e-post/notifikation när modellen detekterar signifikanta förändringar
- REST API för integration mot kommunens ärendehanteringssystem

*Öppen källkod:*
All kod publiceras på GitHub under MIT-licens. Dokumentation på svenska så att andra kommuner 
kan sätta upp lösningen själva.

**SLU:s roll i detta steg:**
- Ekologisk validering: säkerställer att AI-modellernas utfall är biologiskt rimliga
- Tröskelvärden för när en förändring är signifikant definieras tillsammans med SLU och kommunen
- Vetenskaplig artikel om metodiken förbereds för publicering`,
  },
  {
    nr: 6,
    rubrik: 'Test och utvärdering i skarp miljö',
    beskrivning: 'Test och utvärdering av konceptet inom behovsägarens verksamhet.',
    status: 'PLANERAS',
    innehall: `Lösningen körs i skarp drift hos Sundsvalls kommuns park- och naturförvaltning under en full 
vegetationssäsong. SLU utför oberoende vetenskaplig validering parallellt.

---

**Testperiod:** Maj–Oktober 2027 (en full vegetationssäsong)

**Vad testas:**

*AI-modell 1 – Krontäckningsmonitor:*
Automatisk detektering av förändringar jämförs med kommunens manuella rutiner.
- Precision och recall mot fältverifierade förändringar
- Tidsåtgång per ärende: satellit vs. fältbesök
- Antal flaggade avvikelser som leder till åtgärd

*AI-modell 3 – Riskscreening:*
AI-riskklassificering av ~500 träd jämförs med manuell bedömning av certifierad arborist.
- Sensitivitet/specificitet per risknivå
- Kostnad per riskbedömt träd (satellit vs. fält)

**SLU:s vetenskapliga validering:**
- Fältinventering av 50 referenslokaler för kalibrering och modellvalidering
- Ekologisk bedömning: är AI-modellens klassificering biologiskt rimlig?
- Peer-review artikel förbereds baserat på testresultaten

**Slutrapport och rekommendationer** levereras till Rymdstyrelsen okt 2027.`,
  },
  {
    nr: 7,
    rubrik: 'Implementering i ordinarie verksamhet',
    beskrivning: 'Implementering av den utvecklade lösningen som en permanent del av behovsägarens arbetssätt.',
    status: 'PLANERAS',
    innehall: `Baserat på testresultaten från steg 6 driftsätts lösningen som en permanent del av Sundsvalls 
kommuns grönstrukturförvaltning, och SLU sprider metodiken till övriga kommuner och akademin.

---

**Teknisk driftsättning:**
- Automatiserad pipeline körs i kommunens molninfrastruktur – ny satellitdata bearbetas 
  automatiskt var 5:e dag utan manuell hantering
- Techseed ansvarar för teknisk förvaltning år 1 efter projektslut
- Öppen källkod på GitHub gör det möjligt för andra kommuner att ta över och anpassa

**Ny arbetsrutin i Sundsvalls kommun:**
- Krontäckningsuppföljning via satellitdata ersätter delvis flygbildsuppdateringar
- AI-riskscreening ingår i ordinarie trädinventeringsprocess
- Utbildning av 5 GIS-handläggare och 3 parkförvaltare genomförs

**SLU sprider metodiken:**
- Vetenskaplig artikel publicerad i peer-review-tidskrift
- Metoddokumentation på svenska publiceras öppet för andra kommuner
- SLU integrerar lärdomarna i sin rådgivning och utbildning kring satellitdata och urban ekologi
- Presentation vid SKR:s nätverk för grönstrukturplanering och SLU:s årliga samverkansdag

**Grund för fortsättning:**
Projektet lägger grunden för ett långsiktigt miljöövervakningsprogram i Sundsvall och 
öppnar för uppföljningsprojekt på högre TRL via Rymdstyrelsen, FORMAS eller Vinnova.`,
  },
]

export const TIDPLAN = [
  { fas: 'Fas 1 – Projektstart & konsortieavtal (Steg 3)', period: 'Okt–Nov 2026', ap: 'AP1', budget: '300 tkr' },
  { fas: 'Fas 2 – Kunskapsöverföring & dataspecifikation (Steg 3)', period: 'Nov 2026–Feb 2027', ap: 'AP2', budget: '500 tkr' },
  { fas: 'Fas 3 – AI-modellträning: segmentering & tidsserier (Steg 4) ★', period: 'Feb–Aug 2027', ap: 'AP3', budget: '2 200 tkr' },
  { fas: 'Fas 4 – AI-modellträning: riskklassificering (Steg 4) ★', period: 'Jun–Sep 2027', ap: 'AP4', budget: '1 000 tkr' },
  { fas: 'Fas 5 – Test & validering i Sundsvall (Steg 5–6)', period: 'Sep–Dec 2027', ap: 'AP5', budget: '600 tkr' },
  { fas: 'Fas 6 – Implementering & spridning (Steg 7)', period: 'Jan–Okt 2028', ap: 'AP6', budget: '400 tkr' },
]

export const KOSTNADSPLAN = [
  { post: 'SLU – Forskar- och lärartid (fjärranalys, ekologi)', kostnad: 1800, typ: 'Personal' },
  { post: 'BruhnBruhn Innovation – AI-modellering och infrastruktur', kostnad: 1500, typ: 'Konsult/partner' },
  { post: 'Techseed – Teknisk utveckling', kostnad: 900, typ: 'Konsult/partner' },
  { post: 'Sundsvalls kommun – Fältvalidering och behovsförankring (egeninsats)', kostnad: 500, typ: 'Egenfinansiering' },
  { post: 'Satellitdata – Planet, Sentinel-komplement', kostnad: 200, typ: 'Direktkostnad' },
  { post: 'Resor och workshops', kostnad: 150, typ: 'Direktkostnad' },
  { post: 'Overhead SLU (20% av personalkostnad)', kostnad: 360, typ: 'Overhead' },
  { post: 'Övrigt (publicering, seminarium, spridning)', kostnad: 90, typ: 'Direktkostnad' },
]

export const RISKER = [
  {
    risk: 'Otillräcklig upplösning i Sentinel-2 för urban trädnivå',
    sannolikhet: 'Medel',
    konsekvens: 'Hög',
    atgard: 'Planet SuperDove (3m) används som komplement för urban testyta. Tidig pilot avgör datatäckning.',
  },
  {
    risk: 'AI-modell tränad på skogsdata fungerar dåligt i urban miljö',
    sannolikhet: 'Hög',
    konsekvens: 'Hög',
    atgard: 'SLU samlar in urban referensdata specifikt för träning. Modellen tränas från grunden på urban vegetation.',
  },
  {
    risk: 'Kommunen har inte resurser för aktiv medverkan i testfasen',
    sannolikhet: 'Låg',
    konsekvens: 'Medel',
    atgard: 'Explicit commitment från park- och naturförvaltningens chef. Medverkan finansieras som egeninsats i budgeten.',
  },
  {
    risk: 'Datafragmentering omöjliggör integration',
    sannolikhet: 'Medel',
    konsekvens: 'Medel',
    atgard: 'Datainventering (AP3) genomförs tidigt. Lösningen designas för att fungera med enbart satellitdata om kommundata saknas.',
  },
  {
    risk: 'Nyckelkompetens lämnar projektet',
    sannolikhet: 'Låg',
    konsekvens: 'Hög',
    atgard: 'Metoddokumentation löpande. SLU:s institutionella förankring minskar personberoendet.',
  },
]
