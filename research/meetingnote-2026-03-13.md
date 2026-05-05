# Mötesnotering – Rymdarkitektur, interoperabilitet och satellitvärde

**Datum:** 2026-03-13  
**Typ:** Strategiskt samtal  
**Plats/Format:** [Fysiskt / Digitalt / Hybrid]  
**Deltagare:**  
- [Namn, roll]  
- [Namn, roll]  

**Tema:** Europas rymdarkitektur, interoperabilitet och kommersiellt värde av satellitdata  
**Målbild:** Förstå gap och möjligheter för Sverige och Europa att komma ikapp USA inom rymdbaserad datainfrastruktur och interoperabilitet

---

## Diskussion

### 1. Europa vs USA – 15 års eftersläpning

- Europa ligger ca **15 år efter USA** i rymdarkitektur och satellitvärdekedjan – inom ett område där Europa tror sig vara världsledande.
- USA har etablerat nätverkslager i rymden med **Ethernet-standard** – samma protokoll som på skrivbordet – vilket möjliggör sömlös integration.
- Europa saknar motsvarande infrastruktur och interoperabilitetslösningar.

---

### 2. Aktörer och initiativ

- **AAC Clyde Space** – relevant aktör inom rymdsegmentet.
- **Trafikverket** – arbetar med datainhämtning från satellit.
- **Svenska Rymddatalabb** – tar emot satellitdata men lyckas inte omvandla den till digitalt värde i praktiken.

---

### 3. Satellitvärde och realtidsdata

- Data äldre än **3 minuter har lågt operativt värde** – nära noll kommersiellt utnyttjande.
- Sverige får idag **inte realtidsdata** från kommersiella satelliter → ingen kommersiell nytta → ingen vilja att investera → ond spiral.
- Realtidsdata (<3 min) är kritisk för: jordbruksprecision, skogsbrand/storm, infrastrukturövervakning, **missilförsvar** (avgöra om objekt är på väg mot dig).
- Kommersiell rymdmarknad: Europa har **~18%** – kräver bättre infrastruktur för att växa.

---

### 4. Rymdarkitektur – "Space Kubernetes"

- Koncept: **Nya noder kan ansluta till ett rymdnätverk** och konfigurera sig med varandra automatiskt – likt Kubernetes-kluster på marken.
- USA har detta; Europa har **inte kommit så långt**.
- Satelliter med **optiska länkar** sinsemellan kan prenumerera på varandras data direkt – hela arkitekturen är annorlunda än vad Sverige arbetar med idag.
- Mål: Tryck ned satellitdata direkt till användare med bibehållet värde.

---

### 5. Interoperabilitet – strukturproblem i Sverige

- Sverige hittar på **egna API:er** för t.ex. blåljusfrågor – lösningar som redan finns definierade i **NATO-standarder**.
- FMN-arbete: Sverige har gjort viss kompatibilitet men på ett sätt som gör det **svårt att ta in NATO-lösningar** utan anpassning.
- Sverige saknar infrastruktur för att lösa interoperabilitet – behövs en "rymdingenjör"-kompetens på systemnivå.
- **Japan** som referens: ställer om arkitektur så att samarbete kan avbrytas med **krypteringsnycklar** istället för att låsa in lösningar tekniskt.

---

### 6. Inlåsningsrisker – MOSA och öppna API:er

- **MOSA (Modular Open Systems Approach)** måste tillämpas: använd öppna API:er, undvik proprietära gränssnitt.
- Motexempel: **SAAB äger gränssnittet på Gripen** – äger ytan mot omvärlden → total inlåsning.
- Aktörer som **CGI, SAP m.fl.** vill låsa in kunder i proprietära lösningar – måste motverkas med öppna standarder.
- Tesen: Satellitdata ska levereras via **öppna standarder** – inte pakethållas av stora systemintegratörer.

---

### 7. BIS-system

- [Notering behöver fyllas på – BIS nämndes i sammanhanget av interoperabilitet/standarder]

---

### 8. Regelverksfrågan – vad får vi använda?

- Öppna standarder är **inte hemliga** – inga juridiska hinder mot att använda NATO/FMN-standarder civilt.
- Kontakt: **Johan Jakobsson, F16 i Uppsala** – kan svara på vad som är tillåtet att använda i civila sammanhang.
- Utmaningen är **narrativ, inte juridisk**: Sverige uppfattas som framstående inom rymd → svårt att ifrågasätta status quo → "kejsaren är naken"-problematiken.
- Det finns styrningar och lösningar som fungerar som **rena hinder** – viljan att inse problemen saknas.

---

### 9. Symboliska misslyckanden – prestige och gamla komponenter

- **Tromsø-incidenten**: En satellit på ~1 ton måste flyvas runt Tromsø för att tas ned – logistikproblem drivet av prestige snarare än teknik.
- **Satelliten MATS**: Sköts upp för 3 år sedan, fungerade i **4 månader**, kostade **250 miljoner SEK** – misslyckandet kopplat till användning av gamla/opålitliga komponenter.
- Symptom på ett större mönster: masstig, prestige och konservativa val hindrar modernisering.

---

### 10. Connectad satellit och digitaliseringsstrategin som saknas

- En **connected satellit** med realtidsdata måste kunna ta ned data via markbaserade antenner – idag förlorar Sverige **120 minuter i transporttid** per omlopp.
- Sverige saknar en **digitaliseringsstrategi för rymd** – ingen sammanhållen plan för hur satellitdata ska skapa värde i digitala system.
- Uppsala-initiativ: **Digitala tvillingar** byggs med data från amerikanska superdatorsystem – tillämpningar inkluderar skogsbränder och svavelhaltsövervakning.
- Hybridmodell föreslås: **Drönare för kortdistans/tät täckning**, satellit för det som drönare inte klarar – kompletterande, inte konkurrerande.

---

### 11. Digital rymd – federerade satellittjänster och flerkällsanalys

- Scenario: En satellit har **fri datakraft men trasig sensor** → kan den "hyra" sensor från en annan satellit och kombinera med markdata?
- Modell: Satelliter prenumererar på varandras data → **flerkällsanalys** (t.ex. kombinera IR-bild med markbaserad data).
- **Ny blåljusstandard (Sven)** är på gång i Sverige – utan standardisering → ytterligare ett proprietärt system som hindrar interoperabilitet.
- Mönstret upprepas: varje nytt system byggs utan att anta befintliga standarder.

---

### 12. SAFE-ramverket – tidssättning och datavolym

- Fråga: Hur får vi in **SAFE-ramverket** i ett realistiskt tidsutrymme för svenska aktörer?
- Förutsättning för SAFE: Förstå **vilka datamängder vi har** – vad ser vi ovanifrån och vad kan vi faktiskt förädla?
- Mål: Kunna **byta ut komponenter och datalager** successivt – en modulär migrationsväg snarare än big bang.
- Viktig princip: **Om vi kommunicerar vår egen data** externt måste vi säkerställa rätt hantering (säkerhet, suveränitet, klassning).

---

### 13. Nebula-standarder – frekvensband, optik och mikrotjänster i rymden

- **Nebula** som standard/ramverk: definierar vilka **RF-band och optiska länkar** som används för kommunikation mellan satelliter och mark.
- Applikationsmodell: En aktör ska kunna **skjuta upp sin applikation** till en satellit som en mikrotjänst – tryck på en knapp → tjänsten körs i rymden.
- Detta är ett steg mot **Software-Defined Space** – samma paradigm som cloud/containerisering fast för rymdnoder.
- Koppling till Space Kubernetes: Nebula-modellen möjliggör att applikationer distribueras dynamiskt till lediga beräkningsresurser i rymden.

---

### 14. Nyckelkontakter

| Person | Roll / Organisation | Expertis / Relevans |
|--------|---------------------|---------------------|
| **Johan Jakobsson** | UndSäkC, Flygvapnet, Ärnabasen Uppsala | NATO FMN-expert – enorm källa till kunskap om interoperabilitet, regelverket kring standardanvändning |
| **Daniel Kullgard** | MCF – Innovationsansvarig | Ny strategi för innovationsarbete inom försvaret/rymdområdet |

---

### 15. Sven – det nya blåljussystemet

- **Sven** är ett nytt nationellt blåljussystem under uppbyggnad.
- Problemet: byggs utan att anta befintliga standarder (NATO, FMN, CCSDS) – risk för ytterligare proprietär inlåsning.
- Sven bör analyseras från ett interoperabilitetsperspektiv innan systemet färdigt specificeras.

---

### 16. Scenariobygge – Skogsbränden i Ljusdal som testskarv

- Konkret krisscenario: **Skogsbränden i Ljusdal** – används som modell för att testa hela informationsarkitekturen.
- Nyckelfråga: **Hur får vi ut krändinformationen snabbt** – vilka informationssilos behöver sättas upp nästan direkt?
- Lösningsmodell: **Scort services** – snabba, kortlivade applikationer med livslängd 0–7 dagar.
  - En **LLM-agent** som aktiveras för en specifik stabssituation och stängs av när det är över ("fimpas").
  - Ersätter statiska lösningar med situationsänpassade, tillfälliga informationstjänster.
- Latensproblemet: Vi har **60–120 minuters latens** i nuvarande satellitlösning – detta är oacceptabelt i ett akut krisförlopp.
- Fråga: **Har vi mikrosatelliter** som kan sänka latensen? Decentraliserad infrastruktur som räddar situationen när fiberledningarna är de första som sluts („osvetsas”/förstörs).
- Scenariot inkluderar också: **Partikelmätare** – hur får vi in hela det paketet i en sammanhängande informationsmodell?

---

### 17. Förmågekartor och skalbarhet

- Sverige är bra på att göra **en sak åt gången** – utmaning när behoven är parallella och skalbara.
- Förslag: Bygg **förmågekartor** – kartlägg exakt vad som finns på marken (befintliga enheter/sensorer) och **verifiera i fält** att det faktiskt fungerar.
- Använd **befintliga markenheter** som bas – skjut sedan upp förmågan (applikationer, analys) till rymden framför att bygga nytt från grunden.
- Ram för olika **mikroskalbarhet**: lösningar som fungerar från lokal nivå (en sensor) upp till nationell nivå (federat nätverk).

---

### 18. Kravspec för 2 satelliter – det lösta och det olösta

- Scenario: Vi skriver en **kravspecifikation** som möjliggör köp av 2 satelliter – "dunkar upp dem".
- **Det som redan är löst:** Anslutning till **KSAT (Kongsberg Satellite Services) i Svalbard** – nedladdning av data fungerar rent tekniskt.
- **Det som är olöst:** Hur ska satelliterna **prata** – kommunikationsprotokoll, informationsmodell, API-standarder mot mottagande system.
- Kärnutmaningen är inte hårdvaran utan **interoperabilitetsskiktet** – kravspecen måste innehålla detta, annars är satelliterna värdelösa i ett större system.

---

## Nyckelinsikter

| Insikt | Konsekvens |
|--------|------------|
| Europa 15 år efter USA i rymdarkitektur | Kräver strategiska satsningar och standardisering nu |
| Realtidsdata (<3 min) är kritisk tröskel | Sverige måste säkra tillgång för att skapa kommersiellt värde |
| Sverige uppfinner egna API:er i onödan | Adoptera NATO/FMN-standarder direkt |
| MOSA måste vara krav i upphandling | Förhindra inlåsning (SAAB/CGI/SAP-mönster) |
| "Space Kubernetes" – självkonfigurerande rymdsystem | Europa behöver bygga denna infrastruktur |
| Öppna standarder är inte hemliga | Johan Jakobsson (F16/UndSäkC) kan bekräfta – juridiken är inte hindret |
| MATS – 250 MSEK borta på 4 månader | Gamla komponenter + prestige = dyra misslyckanden |
| 120 min transporttidsförlust per omlopp | Digital rymdstrategi och markinfrastruktur saknas |
| Nye blåljussystem "Sven" utan standarder | Upprepat mönster – måste brytas med krav på öppna standarder |
| Nebula: appar som mikrotjänster i rymden | Software-Defined Space möjliggör modulär, utbytbar arkitektur |
| SAFE-ramverk kräver datakartläggning först | Förstå volym och förädlingsbarhet innan migrationsplan |

---

## Åtgärdspunkter

| Åtgärd | Ansvarig | Deadline |
|--------|----------|----------|
| Kartlägg vilka NATO/FMN-standarder som löser blåljus-API:er | [Person] | [Datum] |
| Undersök AAC Clyde Space och Trafikverkets satellitdataarbete | [Person] | [Datum] |
| Analysera MOSA-krav i svensk upphandling av rymdsystem | [Person] | [Datum] |
| Specificera Svenska Rymddatalabb – vad saknas för realtidsvärde | [Person] | [Datum] |
| Kontakta Johan Jakobsson, UndSäkC/F16 Uppsala – regelverket + FMN-standarder | [Person] | [Datum] |
| Kontakta Daniel Kullgard, MCF – ny innovationsstrategi och samarbetsmöjligheter | [Person] | [Datum] |
| Granska MATS-projektet – vad gick fel, lärdomar för framtida upphandling | [Person] | [Datum] |
| Utred federerad satellit-prenumerationsmodell – teknisk och juridisk feasibility | [Person] | [Datum] |
| Bevaka "Sven" blåljussystem – kräv standardisering i remissvar | [Person] | [Datum] |
| Kartlägg befintliga datamängder inför SAFE-ramverket (volym, förädlingsbarhet, klassning) | [Person] | [Datum] |
| Analysera Nebula-standarder (RF-band, optik, mikrotjänstmodell) – applicerbarhet för Sverige | [Person] | [Datum] |
| Bygga scenariot Ljusdal-skogsbrand som informationsarkitekturtest – scort services + LLM-agent | [Person] | [Datum] |
| Ta fram förmågekarta – befintliga markenheter/sensorer, verifiera i fält | [Person] | [Datum] |
| Skriv kravspec för 2-satellitupphandling med interoperabilitetsskikt (KSAT-anslutning är löst – fokus på kommunikationsprotokoll) | [Person] | [Datum] |
| Analysera Sven (blåljussystem) – standardisering innan kravspec låses | [Person] | [Datum] |
| Utred mikrosatellitalternativ för att sänka latens under 3 min vid kris | [Person] | [Datum] |
| Kartlägg befintliga lyckade scenarion – skogsindustri, grönyta Östersund, brand/översvämning | [Person] | [Datum] |
| Analysera Frankrike-modellen – köpa satellittid vid passage (t.ex. Sundsvall) | [Person] | [Datum] |
| Inventera vad befintlig (äldre) satellitdata kan användas till idag – stadsplanering, analys | [Person] | [Datum] |
| Undersök 2/4-medel för civilt försvar – samarbetsmöjligheter, ansökan | [Person] | [Datum] |
| Bygg vidare på kris- och beredskapskartan (MFS, kommunhus, röda band) | [Person] | [Datum] |
| **Kalla till arkitekturmöte** – Jens, Fredrik, Björn och Erik | [Person] | [Datum] |

---

### 19. Kravställning och nationell förmåga – vad Sverige faktiskt kan göra nu

- Sverige **skapar inte** satellitsystem i dag – men vi kan **kravställa** vad vi vill upphandla.
- Basstationer: Det finns ~15 markbaserade basstationer tillgängliga – att köpa en är **inte svårare än annan IT-infrastruktur**.
- Rätt ordning: Definiera **vilka förmågor vi vill uppnå** → skriv spec → upphandla → skjut upp 2 mikrosatelliter.
- Referens: Det finns **arkitekturbeskrivningar på vad USA redan gör** – Sverige har bara inte skrivit upp sig på dessa. Om vi förstår varifrån de kommer och **vad de löser för behov** kan vi adoptera dem direkt.
- Sverige saknar inte en IT-industriell bas – vi saknar en **nationell applikationsplattform**: vem kan bygga en app och starta den mot satellitdata?

---

### 20. Grundbehovet – att beskriva samhället på många nivåer

- Kärnutmaningen: Vi pratar mycket om GIS, kartor och data – men vi pratar **inte om förmågan**: vad ska systemet faktiskt kunna göra?
- Grundbehovet är att **beskriva samhället på många nivåer** – kommunalt, regionalt, nationellt – och göra det sammanhängande.
- Interoperabilitet är **startpunkten** för att förädla data: nätverksredigering, vattenanalys, kriskartläggning mm.
- Nyckel: **Låsa upp datamängderna** – sensorer i rymden som används på ett enhetligt sätt, på relevanta satelliter, när de behövs.
- Tidsperspektiv: Drönare kan ta tid att mobilisera, satelliter tar tid att nå rätt position – **förebygg med förkonfigurerade satelliter** som pratar med varandra.
- Om en lösning **löser ett kommunalt behov** → löser den per definition ett nationellt behov.

---

### 21. 1%-problemet – data lagras utan att användas

- Sverige laddar ned satellitdata men använder bara **~1% av det som laddas ned** – resten lagras utan att det skapar värde.
- När vi "sparar undan" data utan plan skapar vi ett **svart hål** – data ackumuleras men bidrar inte.
- Slutsats: Det är inte brist på data som är problemet – det är brist på **behovsstyrd användning**.
- Skattebetalares pengar finansierar insamling av data som inte används. Fri, gammal data är rolig att titta på – men **samhällsnyttan och värdet ligger i de snabba realtidsdata**.
- Stadsplanerare och räddningstjänst behöver realtid, inte arkiv.
- Rätt fråga att besvara: *"Vi har nu använt den data ni har – vi behöver öka användningen."* → Hur gör vi befintlig data relevant?

---

### 22. Befintlig data – vad kan den användas till redan idag?

- Eftersom Sverige i praktiken **inte har använt satellitdata** fullt ut – vad kan den befintliga (äldre) datan faktiskt användas till?
- Grunden för hela projektets samhällsnytta: **hjälpa samhället med hjälp av satellitdata** – det är i riskzonen att tappas bort.
- Man ska göra **bådeoch**: realtidsdata för operativa beslut + historisk data för planering och AI-träning.
- Frankrike-modellen som affärsmöjlighet: **köpa satellittid** när franska satelliter passerar Sverige (t.ex. Sundsvall) → flexibilitet utan att äga satellit, affärsmodell för datadelning, t.ex. handel med svavelmätningar.

---

### 23. Lyckade scenarion och politisk relevans

- **Var finns de lyckade scenarion?** – Framför allt inom **skogsindustrin** (de som kommit längst med satellitdata i Sverige).
- **Grönytaplanering i Östersund** – konkret kommunalt tillämpningsexempel.
- **Politisk relevans**: Kommunalt uppdrag och försvar/beredskap **går ihop** – vad kan bli politiskt intressant och driva finansiering?
- Bygga vidare på **kris- och beredskapskartan**: röda band i kommunhuset, vem gör vad, koppla MFS.
- Pågående samarbete kring att ta del av **2/4-medel för civilt försvar**.
- Tillämpningar som finns redan: **brand, översvämning** – lägg på satellitdatalagret och visa värdet konkret.

---

### 24. Förmåga framför funktion – kommunikationsprincip

- Viktigt budskap: **Prata förmåga, inte funktion** – vad kan aktören göra med stöd av systemet, inte hur systemet tekniskt fungerar.
- I presentationer och PP: Undvik "so what"-känslan – varje bild måste tydligt svara på **"vilken förmåga ger detta?"**
- Risk om vi missar detta: Det blir aldrig något på riktigt. Tillämpning uteblir. Skattepengar skapar inget värde.
- Mål för all kommunikation: **Vi kan** – konkret, bevisbart, nyttostyrt. Inte teknik för teknikens skull.

---

### 25. AI-verkstaden – 200 miljoner och tillämpning

- **AI-verkstaden** med 200 miljoner i anslag – kan vi göra en **applikation på vad vi konkret kan göra**?
- Fråga: Hur skapar vi, bearbetar och förädlar data med AI inom ramen för detta?
- Potential för **bred spridning** om vi paketerar det rätt.
- Koppling: AI-modeller i fält, ny **bildigenkänning**, **computer vision/adressigenkänning** – nya förmågor som kan lyftas in.
- Målet: Få upp en **rundarkitektur** (cirkulär, självförstärkande) som förändras och anpassas – inte en statisk lösning.
- Konkreta scenarier att tillämpa AI på: **brand i hus**, **stridsscenarion**, **scort live** (realtidsagent i fält).

---

### 26. Mikrotjänstarkitektur – kontakter och State of the Art

- **Rise** – kontaktperson **Karl** och **Tobias** – state of the art inom mikrotjänstarkitektur och AI-tillämpningar.
- Planerat besök: **Uppsala** – åka dit för att se system och faciliteter (datacenterliknande miljö på marken).
- Praktisk åtgärd: Ring **Försvarsmaktens växel** för att få tag i **Johan (Jakobsson)** – inte via mail.
- Lyfta in frågorna i en **forskarfråga/forskningsprogram** – formalisera samarbetet med akademin.

---

### 27. Almedalen – programförslag

- Förslag: Ta fram ett **programförslag för Almedalen** kring digital rymd och samhällsnytta med satellitdata.
- Frågor att ta upp: Vad menar vi med **digital rymd**? Hur pratar vi förmåga inför en politisk publik?
- Koppling: Kommunalt + nationellt försvar + skattepengarnas värde = politiskt intressant paket.
- Undvik: Tekniktungt innehåll utan tydlig nyttoberättelse – Almedalen kräver **förmågespråk**, inte systemarkitektur.

---

## Nästa möte

**Datum:** [Datum]  
**Agenda:** [Förslag]
