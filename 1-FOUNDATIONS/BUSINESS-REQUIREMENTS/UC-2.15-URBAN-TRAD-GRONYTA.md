# UC-2.15 – Urban träd- och grönyteinventering

**Status:** ✅ Beslutad av styrgruppen 2026-06-15 – primärt use case för Spiral 1  
**Prioritet:** Hög  
**Senast uppdaterad:** 2026-06-15  
**Koppling:** Naturrestaureringsförordningen, UC-2.4, UC-2.5, i-Tree, arborist-workshop planerad, SLU-samverkan

---

## Behovsbeskrivning

Kommunen behöver kunna **fylla på och hålla sin trädinventering aktuell** med hjälp av algoritmer och satellitdata, så att den kan användas direkt i verksamheten – både i **operativt fältarbete** och i **långsiktig planering**. Idag är trädinventeringen ett statiskt dokument. Målet är att göra den till ett **levande planeringsverktyg**.

### Tänkta användare
- **Marksektorn** – operativ skötsel, riskträd, prioritering av fältinsatser
- **Översiktsplanerare** – grönstrukturplanering, klimatanpassning, naturrestaureringsförordningen
- **Arborister** – trädhälsa, inventeringsunderlag, riskbedömning

---

## Nuläge

### Datamognadsgap – urban grönstruktur vs. skogsindustrin

Skogsindustrin har arbetat systematiskt med skogsdata i **över 100 år** med etablerade metoder och kontinuerliga dataserier. Urbana miljöer saknar helt motsvarande historiska data och systematisk datainsamling – städerna ligger **långt efter skogsindustrin i datamognad**.

Detta skapar ett gap i möjligheten att följa trädens utveckling, förändring och förlust över tid i stadsmiljö. Satellitdata kan fylla delar av detta gap och möjliggöra mer systematisk uppföljning – men det kräver att en **baslinje etableras nu**.

---

### Befintliga datakällor
Kommunen har **tre separata träd- och grönytedatakällor** som inte är sammankopplade:

| Källa | Innehåll | Status |
|---|---|---|
| **Primärkartan** | Träd och grönyta i kommunens baskartverk (geometri/läge) | Löpande uppdaterad, men inte individnivå |
| **Intern trädinventering** | Manuellt inventerade träd med attribut, besiktningsanteckningar, prioritet och anmärkningar per träd | Statisk, uppdateras manuellt |
| **Marktäckningsdata** | Klassificerad yta – hårdgjord, gräs, träd, vatten | Lagrat separat, ej länkat till trädinventeringen |
| **Drönarmätningar** | Lokala insatser, punktdata | Inte heltäckande |
| **stadsträd.se** | Marktäckedata, beräknad trädtäckning | Begränsat underlag |

**Datafragmentering är ett strukturellt hinder:** Träd i primärkartan (geometri), trädinventering (attributdata) och marktäckningsdata är lagrade separat och saknar länkningar sinsemellan. Det finns ingen möjlighet att hämta sammanhållen information om ett träd eller ett område från ett och samma ställe – analyser kräver manuell sammanställning från flera källor.

Kommunens publika trädinventeringskarta: [karta.sundsvall.se/tradinventering](http://karta.sundsvall.se/tradinventering/)

**Inventeringen sker idag i tre steg** – [specificeras efter arborist-workshop, planerad höst 2026].

### Befintliga beräkningar
- Kommunen har genomfört **i-Tree-beräkningar** med befintlig trädinventering – ekosystemvärden inklusive **dagvattenfördröjningspotential** per träd är redan beräknade.
- Referens: [tradforeningen.org/publikationer/i-tree](https://www.tradforeningen.org/publikationer/i-tree)
- Det finns en **digital provyta** kopplad till inventeringen – finns i PDF-format, behöver digitaliseras.

### Prioritet och besiktningsanteckningar per träd

Varje träd i kommunens system har:
- **Besiktningsanteckningar** – fältdokumentation av skador (art, omfattning, status)
- **Prioritet** – styr vilka åtgärder som ska vidtas och i vilken ordning
- **Anmärkningar** från inventering/besiktning

Prioritetsflödet är kritiskt: satellitdata kan potentiellt bidra till att **uppdatera eller eskalera prioritet** när fjärranalys detekterar försämrad vitalitet eller ny skada mellan fältbesöken. Idag sker detta bara vid manuella fältbesök.

**Riskträd är ett prioriterat område** – felaktiga bedömningar får direkta konsekvenser för säkerhet och kostnader. Det förekommer **många felavläsningar** (t.ex. på äppelträd) där bedömningarna är svåra att göra konsekvent. Öppen fråga: kan fjärranalys minska antalet felavläsningar, eller är problemet primärt i fältmetodik och tolkningsstöd?

---

### Skog och naturmark
- Kommunen har **inventerat skog och naturmark** med beståndsdata (block/rutor, målklass, produktiv skogsmark, kalmark).
- Inventeringen planeras för **friluftsliv och biologisk mångfald**, inte bara produktion.
- Satellitdata används redan i kombination med marktäckedata för skogsövervakning – med **en person på plats för fältverifiering** (hybridarbetsflöde).
- Analogt med **PC Skog** för skogsbruksplanen: beståndsnivå + selektiv fältinsats.

---

## Nivåbaserad inventering – riskbaserad fördjupning

Inventeringen är **tvånivåbaserad**:

| Nivå | Täckning | Innehåll |
|------|----------|----------|
| **Grundinventering (nivå 1)** | Alla träd | Yttre egenskaper – läge, art, höjd, krondiameter, grovt hälsotillstånd |
| **Fördjupad inventering (nivå 2)** | Prioriterade träd | Strukturell hälsa, riskbedömning, detaljparametrar |

Träd med **högt värde** (ålder, ekologiskt värde, kulturhistorisk betydelse) eller **hög risk** (trafikpåverkan, fallrisk) inventeras på djupare nivå. Riskbedömningens parametrar inkluderar:

- **Ålder** – äldre träd har generellt högre risk men också högre ekologiskt värde
- **Artsammansättning** – vissa arter är mer känsliga för sjukdomar, torka eller skadeinsekter
- **Panorering** (kronans utbredning och balans) – indikator på strukturell stabilitet

> Det finns en **etablerad standard för trädinventeringsparametrar** – parametrarna är inte godtyckliga utan definierade enligt praxis. Standarden ska identifieras och refereras i specifikationen (ansvar: Cecilia/Sundsvall, status: öppen).

---

## Förvaltning och strukturmål – det gröna stadslandskapet

Grundfrågan för kommunal förvaltning: **hur ska man prioritera när man förvaltar fler träd än man har resurser att inspektera?** Och: **hur ska det gröna i staden se ut** för att leverera många värden – biologisk mångfald, klimatreglering, rekreation?

Nyckelfaktorer identifierade av SLU:

- **Inhemska trädarter** prioriteras för biologisk mångfald
- **Åldersvariation** – ett bestånd med träd i olika åldrar ger fler ekologiska nischer
- **Trädsammansättning** – artblandning minskar sårbarhet mot sjukdomar och klimatstress

Behovet av **långsiktiga miljöövervakningsprogram** är tydligt – kontinuerlig uppföljning av hur det gröna stadslandskapet förändras över tid, med definierade mål och mätbara indikatorer. SLU kan bidra med kunskapsunderlag och en **litteraturstudie** för att definiera vad forskningen säger om optimal trädstruktur för biologisk mångfald i urbana miljöer.

---

## Vad kan satellitdata bidra med?

### Berika befintlig trädinventering

| Fråga | Satellitmetod | Bedömning |
|---|---|---|
| Växer trädet? | Krondiameter över tid (hög-res optisk) | Möjligt ≥0,5 m upplösning |
| Välmående/lövverk? | NDVI, klorofyllindex | Möjligt per trädkluster; individ kräver hög res |
| Är det ett riskträd? | Onormal tidig lövfällning (fenologi-avvikelse) | Kräver tidsserie + artinformation |
| Höjd | LiDAR, GEDI, fotogrammetri | Möjligt; drönare för individnivå |
| Krondiameter | Hög-res optisk, drönare | Möjligt vid ≥0,5 m |

**Förutsättning:** Artinformation (sort) krävs för att tolka lövfällningsavvikelse som stress-indikator.

### Attribut som kräver fältmätning
- Stamdiameter
- Kronbas (höjd där kronan börjar)

### GIS-beräkning (ej satellitfråga)
- Avstånd till närmaste byggnad – automatiserbar om trädet är inmätt och byggnadsdata finns

---

## Nationella datakällor

| Källa | Produkt | Upplösning | Anmärkning |
|---|---|---|---|
| **Boverket** | Trädkronornas täckning | 1,1 m GeoTIFF, 16-bit | Träd >3 m, 5–450 cm detaljnivå. Beställs via FTP. Läs användningsvillkor. [boverket.se – Trädtäckning](https://www.boverket.se/sv/samhallsplanering/sa-planeras-sverige/planeringsfragor/ekosystemtjansetre/tradtackning/) |
| **MSB** | Trädkartering | 1,1 m | Källansvarig för nationell trädkartering |
| **Copernicus** | Tree Cover Density, Urban Atlas | 10–100 m | Färdiga EU-produkter utan egen processering |
| **stadsträd.se** | Marktäckedata | Variabel | Befintligt försök i Sundsvall |

**OBS:** Boverket arbetar mot ett **nationellt system för krontäckning** (två metoder utredda). Sundsvall bör delta aktivt i framtagandet – inte bara anpassa sig efteråt.

---

## i-Tree och ekosystemvärden

- i-Tree är en **inventeringsmodell för att beräkna ekosystemvärden** – med krondiameter och artinformation kan modellen beräkna dagvattenfördröjning, luftrening, kollagring m.m.
- Med satellitbaserade krondiameteruppdateringar kan **i-Tree-beräkningarna hållas aktuella utan fullständig återinventering**.
- Nya träd kan adderas till modellen när de detekteras.

---

## Satellitdata som signalsystem

Utöver kartläggning kan satellitdata fungera som **tidig varning**:
- Onormal lövfällning → riskträdsinspektering prioriteras
- Lupiner blommar längs vägkanter → bekämpningsfönster öppet
- Vegetationstillväxt i gångvägar → skötselinsats behövs

---

## Fjärranalys vs. fältinventering – gränsdragning

### Vad kan övervakas via fjärranalys (satellit/flygbild)?

| Parameter | Metod | Noggrannhet |
|-----------|-------|-------------|
| Krontäckning och förändringar över tid | Hög-res optisk | God vid ≥0,5 m |
| Vegetationsindex (NDVI/EVI) – vitalitet och stress | Sentinel-2, Landsat | Per trädkluster; individ kräver hög res |
| Marktäckningsklassificering (hårdgjord, gräs, träd, vatten) | Optisk satellit | God på beståndsnivå |
| Temperaturmönster och värmeöar | Termiska sensorer | 30–100 m |
| Strukturella förändringar på beståndsnivå (avverkning, storm) | Multitemporal satellit | God |
| Fenologiavvikelse – tidig lövfällning som risksignal | Tidsserie + artinfo | Kräver artinformation |

### Vad kräver fältinventering?

| Parameter | Motivering |
|-----------|------------|
| Artbestämning | I de flesta fall ej möjlig från satellit |
| Ålder och stamdiameter (DBH) | Kräver mätning i fält |
| Strukturell hälsa och risknivå på individnivå | Kräver besiktning |
| Marknära flora och biologisk mångfald under kronskiktet | Ej synlig från ovan |
| Detaljerade skade- och sjukdomsbedömningar | Kräver närkontakt |

**Hybridmodellen** är den mest resurseffektiva ansatsen: fjärranalys fungerar bäst som **screeningverktyg på bestånds- och områdesnivå** – identifierar var fördjupning behövs och triggar fältbesök. Fältinventering förblir nödvändig för individnivå och kvalitativa parametrar.

> **Upplösningsbegränsning:** Copernicus/Sentinel-2 erbjuder 10 m pixelstorlek – tillräckligt för kvarters- och beståndsnivå men **för grovt för individnivå**. Enskilda träd och mindre grönstrukturer försvinner i bruset. Kompletterande datakällor med högre upplösning krävs (flygbild, LiDAR, PlanetScope ~3 m, Pléiades ~0,5 m).

---

## Analystyper – vad kan göras

| Analys | Beskrivning | Möjlig datakälla |
|--------|-------------|------------------|
| **Krontäckningsanalys** | Andel trädkrona per yta, förändring över tid | Optisk satellit, LiDAR |
| **Vegetationsindex (NDVI/EVI)** | Vitalitet och stressnivå i vegetation | Sentinel-2, Landsat |
| **Marktäckningsklassificering** | Hårdgjord yta, gräs, träd, vatten | Optisk satellit |
| **Förändringsdetektion** | Avverkning, storm, nyplantering, förtätning | Multitemporal satellit |
| **Riskzonering** | Kombination av trädhälsa, ålder och exponeringsfaktorer | Satellitdata + inventeringsdata |
| **Konnektivitetsanalys** | Sammankoppling av grönytor och spridningskorridorer | GIS + satellitdata |
| **Skugganalys** | Trädens skuggning av byggnader och ytor | 3D-modell + soldata |
| **Scenariosimulering** | Effekt av plantering, exploatering eller klimatförändring | Modellering + satellitbaseline |

**Öppen fråga (SLU kunskapssammanställning, klar september 2026):** Vilka av dessa är operationellt mogna för kommunal användning idag, och vilka kräver ytterligare metodutveckling?

---

## Dialog med nationella inventeringsprogram

Etablerade program som är relevanta för kalibrering och samverkan:

- **Riksskogstaxeringen** (SLU) – systematiska provytor, mäter skogsutveckling i Sverige
- **NILS** (Nationell Inventering av Landskapet i Sverige, SLU) – landskapsövervakning inklusive urbana miljöer
- **SCB** – statistikunderlag med koppling till markanvändning och miljöindikatorer

De genomför exakta fältplottar på kända koordinater, men plottarnas exakta lägen är **inte officiellt tillgängliga** (metodskäl: undvika att platserna påverkas av att de är kända). SLU är naturlig ingång och kan facilitera kontakt. Fråga att utreda: finns aggregerade/anonymiserade dataset som kan användas som kalibreringsdata för satellitanalys i urbana miljöer?

---

## Koppling till andra use cases

- **UC-2.4** (Naturrestaurering): Krontäckningsmätning är input till förordningskrav
- **UC-2.5** (UHI): Trädkronornas kylande effekt är central för UHI-analys
- **UC-2.2** (Dagvatten): i-Tree-beräkningar ger dagvattenfördröjning per träd

---

## Planerad fördjupning

- **Arborist-workshop** (planerad höst 2026): Kartlägga de tre inventeringsstegen, databehov i fält, riskträdshantering
- **SLU-workshop** (planerad höst 2026): Linjera mot nationella metodbehov och krontäckningssystemet
- **SLU kunskapssammanställning** (klar september 2026): Inventering av befintlig forskning – vilka fjärranalysmetoder är operationellt mogna idag?
- **Uppföljningsmöte SLU** (september 2026): Genomgång av SLU:s pågående forskningsresultat + fördjupad use case-specificering
- **Litteraturstudie** (möjligt SLU-deluppdrag): Optimal trädstruktur för biologisk mångfald i urbana miljöer

---

## Acceptanskriterier (preliminära)

- [ ] Algoritm som berikar befintlig trädinventering med uppdaterade krondiametrar från satellitdata
- [ ] Fenologi-avvikelseanalys som flaggar potentiella riskträd för fältinspektion
- [ ] Uppdaterade i-Tree-beräkningar utan fullständig återinventering
- [ ] Synkad primärkarta och intern trädinventering

---

## Öppna frågor

| Fråga | Ansvarig | Status |
|-------|----------|--------|
| Vilka är de tre stegen i kommunens trädinventering idag? | Cecilia/Arborist-workshop höst 2026 | Öppen |
| Vilken standard används för trädinventeringsparametrar? | Cecilia/Sundsvall | Öppen |
| Finns artinformation kopplad till befintlig trädinventering, och i vilken täckning? | Cecilia | Öppen |
| Kan Sentinel-2 (10 m) detektera onormal lövfällning på individnivå, eller krävs högre upplösning? | SLU/kunskapssammanställning | Öppen |
| Vem driver det nationella krontäckningssystemet och hur etablerar Sundsvall kontakt? | Projektledning | Öppen |
| Hur synkas primärkartan och trädinventeringen tekniskt? | Cecilia/IT | Öppen |
| Kan fjärranalys minska antalet felavläsningar vid riskträdsbedömning? | Gemensamt | Öppen |
| Vilka myndigheter har förädlat Copernicus-data och vilka dataset finns? | SLU/Rymdstyrelsen | Öppen |
| Finns aggregerade/anonymiserade dataset från NILS/Riksskogstaxeringen för kalibrering? | Harald/SLU | Öppen |
| Finns SLU-forskare eller pågående projekt som kan kopplas in i RECON? | Harald/Hanna | Öppen |
