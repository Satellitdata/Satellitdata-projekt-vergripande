# RECON – Lägesrapport halvår 1

**Till:** Ernesto Gutiérrez, Iris Lee Thompson – Rymdstyrelsen  
**Från:** Malin Lampa, Projektledare  
**Datum:** 2026-07-08  
**Nästa rapport:** Halvtidsrapport, senast 2026-09-01

---

## Inledning – lägesrapport inför sommaren

RECON avslutar nu ett produktivt första halvår. Projektet går in i semesterperioden med ett stärkt kunskapsunderlag, behovsprioriteringar och ett team redo att ta nästa steg när arbetet återupptas i mitten av augusti.

Under våren har vi genomfört behovsarbete tillsammans med personer inom Sundsvalls kommuns verksamheter och etablerat externa samarbeten med SLU, Movium, Digital Earth of Sweden och Geoforum. Vi har identifierat 14 konkreta use case-kandidater och fördjupat oss i de två prioriterade fallen – urbana träd och krontäckning samt urbana värmeöar – som båda svarar mot aktuella EU-krav och kommunala behov.

På den tekniska sidan har vi arbetat fram arkitekturprinciper om hur systemet ska utvecklas, och en första implementation har tagits fram och bedömts hålla hög kvalitet. Parallellt har vi skapat en interaktiv webbplats som kommunicerar projektets syfte, use cases och resultat och som kommer att användas aktivt i spridningsarbetet under kommande arbete.

Rapporten nedan ger en samlad bild av vad som genomförts, vilka samarbeten som etablerats och hur projektet förhåller sig till sina delmål inför halvtidsredovisningen september 2026.

---

## 1. Projektöversikt

| | |
|---|---|
| **Projekt** | RECON – Resilient miljö- och samhällsobservationsnod |
| **Finansiär** | Rymdstyrelsen |
| **Projektperiod** | 2026-01-01 – 2027-12-31 |
| **Projektledare** | Malin Lampa, Techseed |
| **Partners** | Sundsvalls kommun, Ånge kommun, Techseed, BruhnBruhn Innovation, Sakarta |
| **Rapportperiod** | Oktober 2025–Juli 2026 |

### Styrgrupp

| Roll | Person | Organisation |
|---|---|---|
| **Ordförande** | Markus Matteby | Sundsvalls kommun och Ånge kommun, CIO |
| Projektansvarig / Innovationsledare | Malin Lampa | Techseed |
| AI-strateg / Produktägare AI | Jari Koponen | Sundsvalls kommun |
| GIS-strateg / Produktägare GIS | Petronella Enström | Sundsvalls kommun |
| IT-arkitekt / Produktägare IoT | Jena Albonius | Sakarta AB |
| Finansiärskontakt | Ernesto Gutiérrez, Iris Lee Thompson | Rymdstyrelsen |

---

## 2. Vision

Vi har under våren arbetat fram en ambitiös vision:

> *Vi utvecklar en interoperabel civil ledningsarkitektur där satellitdata är en sensor i ett större ekosystem och där kommuner, regioner, myndigheter och privata operatörer kan dela lägesbild och samverka vid händelser, utan att ge upp äganderätten till sina egna system och data.*

RECON är det första steget i att realisera den visionen. Sundsvall och Ånge kommun bygger och testar en satellitbaserad dataarkitektur för kommunal drift, miljötillsyn och samhällsutveckling – med ambitionen att skapa en metodik och teknisk plattform som kan skalas till hundratals svenska kommuner.

---

## 3. Genomfört – Oktober 2025 till juli 2026

### Förankring, upphandling och avtal (oktober–januari)

Projektet förankras inom samtliga parters organisationer och upphandlingar samt avtal tecknas enligt LOU.

### Förberedelse och etablering (januari–april)

Projektet etablerades planenligt. Styrgrupp, team och kommunikationskanaler sattes upp. Program charter, arkitekturprinciper och governance-ramverk dokumenterades och fastställdes av styrgruppen. Rollfördelning, beslutsprocesser och rapporteringsstrukturer är på plats.

### Omvärldsanalys (februari–maj)

Vi undersöker vad som tidigare gjorts, vilken data och vilka use cases som redan utvecklats samt etablerar samverkanspartners, håller kunskapslyftande workshops med verksamhetsnära personer samt projektmedlemmar.

### Behovsanalys (april–juni)

Vi genomförde fyra workshops och behovsmöten med representanter från Sundsvalls kommuns verksamheter – miljöförvaltning, drift och underhåll, GIS-avdelning och urban grönstruktur. Arbetet resulterade i 14 identifierade och dokumenterade use case-kandidater för hur satellitdata kan stärka kommunal verksamhet.

**Identifierade use case-kandidater:**

| # | Use case | Kärnfråga |
|---|----------|-----------|
| 2.1 | Bygglov – förändringsdetektion | Var har något hänt i terrängen sedan förra kontroll? |
| 2.2 | Dagvattentaxa – hårdgjorda ytor | Hur stor hårdgjord yta har en fastighet? |
| 2.3 | Höjddata och terrängförändring | Löpande höjdmodell för skyfall och avrinning |
| 2.4 | Restaurering av natur och mark | Följa effekten av restaureringsinsatser |
| 2.5 | Urbana värmeöar (UHI) | Prioritera klimatanpassningsinsatser |
| 2.6 | Bäckar och diken – översvämningsrisk | Datadriven prioritering av rensning |
| 2.7 | Live-modeller i livekartan | Scenariokörning direkt i kartan |
| 2.8 | Solinstrålningskarta | Löpande solinstrålning med trädskugga |
| 2.9 | Integrerad lägesbild | Mark, grönska, hus och vatten i samma vy |
| 2.10 | Parkeringsinventering | Beläggning och hårdgjord yta över tid |
| 2.11 | Datakännedom och metadata | Synliggöra vilken data som finns och kan användas |
| 2.12 | Dagvattenbrunnar | Prioritera kontroll via satellitanalys |
| 2.13 | Sjö- och vattennivåer | Satellit som oberoende kontroll mot SMHI-prognoser |
| 2.14 | Sidsjön – slåtterytor | Uppföljning av naturreservatsskötsel via NDVI |

**Övergripande insikter från workshopsarbetet:**

- Förändringsdetektion är den mest efterfrågade förmågan – kommunernas verksamheter vill veta vad som har ändrats, inte ha statiska kartor.
- Vatten är ett dominerande tema – sju av fjorton behov berör dagvatten, skyfall, avrinning och översvämning.
- Förvaltning väger tyngre än engångsleverans – projektet behöver säkra förvaltningsmodellen.
- Hindret är organisation och kompetens – kompetensutveckling är ett eget nödvändigt arbetspaket.
- Juridik och taxor ställer krav på spårbarhet – satellitunderlag i tillsynsärenden måste vara kvalitetssäkrade och överklagbara.

---

### Etablering av utvecklingsteam (juni–juli)

Vi tillsätter utvecklare och förankrar arkitektur och informationsmodellens målbild, påbörjar första datakontraktet för att testa.

### Prioriterade use cases

Styrgruppen beslutade att fokusera på två use cases med tydlig verksamhetsnytta och starka externa krav:

**UC-2.15 – Urbana träd och grönyta**  
Svenska städers datamognad för urbana träd är i princip noll jämfört med skogsindustrins mer än hundra år av systematisk inventering. Kommunens trädinformation finns idag i minst tre separata system utan koppling till varandra. Satellitdata skapar möjlighet till löpande krontäckningsanalys och systematisk förändringsdetektion. Arbetet är direkt kopplat till EU:s naturrestaureringsförordning, som kräver att kommunerna inte tillåter nettoförlust av urbana grönytor jämfört med referensåret 2024. Baslinjen måste etableras nu för att kommunen ska kunna uppfylla sina rapporteringsskyldigheter.

**UC-2.5 – Urbana värmeöar**  
Kommunen behöver underlag för att prioritera var klimatanpassningsinsatser gör mest nytta. Satelliterna ECOSTRESS och Sentinel-3 möjliggör löpande termiska mätningar. En temperaturbaslinje etablerad sommaren 2026 ger möjlighet att dokumentera och mäta effekten av planerade grönskaåtgärder om fem år – vilket är avgörande för att visa att investeringarna i urban grönska faktiskt gör skillnad.

---

## 4. Etablerade samarbeten

**SLU och Movium**  
Samverkan är etablerad med SLU-forskarna Harald Klein och Hanna Fors, som bidrar med forskningsmässig förankring kring urbana träd, krontäckning och ekosystemtjänster. Sundsvalls kommun är redan Movium-partner – SLU:s tankesmedja för hållbar stadsutveckling. RECON:s utveckling kan via detta nå en nationell räckvidd. Sundsvall positioneras som pilot- och referenskommun, vilket stärker projektets överförbarhet till landets övriga kommuner.

**Digital Earth of Sweden**  
Samverkan etablerad kring openEO-infrastruktur och nationella EO-datalager, vilket ger RECON skalbar tillgång till bearbetad satellitdata nära källan – utan att projektet behöver bygga egen bearbetningsinfrastruktur.

**Geoforum**  
Vi deltar i och bidrar till [Geoforum-eventet Satellitdata för smarta samhällen](https://geoforum.se/event/geoforum-satellitdata-for-smarta-samhallen/), som samlar geodata- och samhällsbyggnadssektorn nationellt. RECON lyfts som konkret kommunalt tillämpningsexempel.

**Andra satellitdataprojekt**  
Under Almedalen närvarade projektmedlemmarna på Rymdstyrelsens seminarium, och vi kunde identifiera tre parallella satellitdataprojekt inom kommuner som vi har potential att utveckla samarbeten med.

---

## 5. Kompetensuppbyggnad

I anslutning till behovsarbetet identifierades behovet av intern kunskapsuppbyggnad för satellitdata i Sundsvalls kommun. Kunskapsworkshops har hållits och verksamheten visar stort intresse att vilja lära mer. Detta svarar mot projektets delmål om kartlagda arbetsprocesser och stärkt organisatorisk förmåga.

---

## 6. Spridning och kommunikation

För att bredda kännedomen om satellitdatas möjligheter för kommunal sektor förbereder vi under hösten deltagande i:

- **IoT-mässan i Sundsvall** – regional räckvidd
- **IoT-mässan i Jönköping** – nationell räckvidd mot kommuner och offentlig sektor
- **Webbinarium via Geoforum** – [Satellitdata för smarta samhällen](https://geoforum.se/event/geoforum-satellitdata-for-smarta-samhallen/)

Som ett konkret spridningsverktyg har vi tagit fram en **interaktiv webbsida** som presenterar projektets use cases, informationsmodell, tekniska förmågor, partners, tidsplan och team. Sidan är byggd för att fungera både som kommunikationsunderlag i möten med potentiella samarbetspartners och som fristående resurs för kommuner som vill förstå hur satellitdata kan användas i kommunal verksamhet. Den används aktivt vid spridningsaktiviteterna under hösten.

---

## 7. Status mot projektets delmål

| Delmål | Status | Kommentar |
|---|---|---|
| Genomförd behovsanalys och datainventering | ✅ Klart | 14 use cases, 4 workshops, 2 fördjupade specifikationer |
| Kartlagda arbetsprocesser och organisatoriska förutsättningar | ✅ Klart | Processkartor och kompetensanalys framtagna |
| Etablerad samverkan för nationell spridning | ✅ Klart | SLU/Movium, Geoforum, Digital Earth of Sweden |
| Teknisk infrastruktur och integration | 🟡 Påbörjad | Arkitekturbeslut fattat; implementation startar aug 2026 |
| Resultatspridning via nationella nätverk | 🟡 Pågår | Geoforum, IoT-mässor, Movium-dialog |
| Kontextdriven datamodell | ⏳ Planeras | höst 2026–vår 2027 |
| Testfall i skarp kommunal miljö | ⏳ Planeras | höst 2026 |
| Öppen källkod publicerad | ⏳ Planeras | höst 2026 |

---

## 8. Nästa period

Projektet är i semesterpaus v.29–v.32 och återupptar arbetet 18 augusti 2026, startar då med fokus på teknisk implementation av den kontextmodell och de use cases som behovsarbetet definierat.

Halvtidsrapporten lämnas september 2026. Vi hör gärna om ni önskar kompletterande underlag eller en presentation av arbetet inför hösten.

---

Med vänlig hälsning,

**Malin Lampa** · Projektledare, RECON  
[Malin.lampa@sundsvall.se](mailto:Malin.lampa@sundsvall.se) · 070-612 11 53
