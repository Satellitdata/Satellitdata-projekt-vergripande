# Mötesnotering – Utvecklingsmöte

**Datum:** 2026-08-17
**Typ:** Utvecklingsavstämning
**Plats/Format:** Digitalt
**Deltagare:**
- 

**Syfte:** Informationsmodeller – attribut, sökperspektiv, mätvärden, filter och åtkomst

---

## Dagordning

1. Behov av informationsmodeller
2. Attribut som behöver kunna hämtas ut
3. Användarperspektiv – "vem är jag, vad söker jag?"
4. Identifiering av mätvärden (t.ex. fastighet: temperatur, CO2)
5. Filter som behövs
6. Svarsformat och kapacitet
7. Åtkomst – vem får se vad
8. Slimad leverans – nedbrytning och isolering av förmågor
9. Inmatning och koppling av värden – regelstyrt
10. Notifieringsflöden – händelser, filtrering och interna köer
11. Föreslagen story att börja med

---

## Diskussion

### 1. Behov av informationsmodeller

**Diskuterat:**
- Informationsmodellerna behövs som grund för både API-design, sök och åtkomstkontroll
- Utan tydliga modeller går det inte att beskriva vilka attribut som kan efterfrågas eller returneras

**Beslut / slutsatser:**
- 

---

### 2. Attribut som behöver kunna hämtas ut

**Diskuterat:**
- Vilka attribut per informationsobjekt behöver vi kunna returnera?
- Måste kartläggas per objektstyp (t.ex. fastighet, yta, sensor, mätvärde)

**Beslut / slutsatser:**
- 

---

### 3. Användarperspektiv – "vem är jag, vad söker jag?"

**Diskuterat:**
- Sökningen ska utgå från användarens roll och avsikt
- "Vem är jag" – identitet/roll styr både vad som är relevant och vad som är tillåtet
- "Vad söker jag" – frågeställningen avgör vilka objekt och attribut som ska matchas

**Beslut / slutsatser:**
- 

---

### 4. Identifiering av mätvärden

**Diskuterat:**
- Alla mätvärden per objekt måste identifieras
- Exempel: "här är vi en fastighet – kan jag få både temperatur och CO2-värden?"
- En och samma fastighet kan bära flera mätserier från olika sensorer/källor
- Behöver koppling mellan objekt (fastighet) och mätvärden (typ, enhet, tidsserie)
- **Antagligen börjar vi med hur vi modellerar en temperatur** – konkret första exempel
  - Steg 1 – modellera attributet:
    - "Det här attributet är temperatur"
    - "Jag vill ha värdet temperatur"
    - "Jag vill ha det i Celsius" – men samma konsument kan även vilja ha det i **Fahrenheit**
  - Steg 2 – "jag vill ha det här tillbaka…" *(fråge-/svarsflöde: konsumenten specificerar vad som ska returneras – t.ex. attribut, enhet, tidsintervall; detaljer att fylla i)*
- Behöver alltså kunna hantera **enhet** som en del av attributet och stödja **enhetskonvertering** vid utleverans
- **Brytare** *(stavning "brytner" att verifiera)*, **datamodell** och **vanliga givare** ingår i den grundläggande uppsättning vi utgår från

**Beslut / slutsatser:**
- 

---

### 5. Filter som behövs

**Diskuterat:**
- Olika filter behövs för att avgränsa träffmängden
- Exempel på filterdimensioner: objektstyp, geografi, tidsintervall, mätvärdestyp, ägare/källa, behörighet

**Beslut / slutsatser:**
- 

---

### 6. Svarsformat och kapacitet

**Diskuterat:**
- Hur svarar vi – format, paginering, strömmande vs. batch?
- Vilken kapacitet har vi – hur stora svar klarar vi, hur många samtidiga frågor?
- Kapacitetsfrågan hänger ihop med tidigare beslut om lagring/infra (öppet)

**Beslut / slutsatser:**
- 

---

### 7. Åtkomst – vem får se vad

**Diskuterat:**
- Vilka får se vilka objekt och attribut?
- Behörighet måste kunna filtrera både på objektnivå och attributnivå
- Kopplas till användarperspektivet (punkt 3)
- Konkret frågeställning att kunna besvara: **"om jag är en sån här, vad får jag då se?"**
- Behöver kunna simulera/visa vyn för en given roll – både för utveckling och för att förklara för intressenter

**Beslut / slutsatser:**
- 

---

### 8. Slimad leverans – nedbrytning och isolering av förmågor

**Diskuterat:**
- Håll det **slimat** – leverera minsta möjliga användbara del
- Åtkomstprincipen: "du är det här och det här får du se" – tydlig koppling mellan roll och synligt urval
- **Bryt ner** helheten i mindre delar som kan levereras var för sig
- **Hur stor del får vi plats med?** – avgränsa scope efter kapacitet (infra, tid, team)
- Vara duktig på att **isolera de olika förmågorna** så att varje förmåga kan utvecklas, testas och driftas fristående

**Beslut / slutsatser:**
- 

---

### 9. Inmatning och koppling av värden – regelstyrt

**Diskuterat:**
- **Hur vi får in värdena** i systemet (inflöde/ingest) behöver beskrivas
- **Hur vi kopplar ihop** värden med objekt (t.ex. mätvärde ↔ fastighet/sensor) är mer **regelstyrt** än frågeflödet
- Reglerna avgör bl.a. matchning, validering och tillhörighet
- Bör hållas separat från själva sök-/svarslogiken (isolerad förmåga, jfr punkt 8)
- Själva **inmatningen kan vara enklare** än man tror – utgår från **MQTT** som känt inflöde
- Verktygsval: **diweise** (Sundsvalls IoT-plattform) används – den matar ut både **FIWARE-modellen** och **rå MQTT**
- Ger två spår att arbeta vidare med: strukturerad FIWARE-representation + råström för vidare bearbetning
- Vi har en **notifier** i kedjan
- Behöver **någonstans att lägga grejerna** – en landningsplats/lager för det som kommer in
- Då får vi ut **något vi faktiskt kan titta på** – konkret output att verifiera och visa upp
- **Kapacitetskontrakten** ligger på **diweise-githubben** – där finns beskrivningar att utgå från
- Vi behöver kunna **ställa fråga och berätta** (query + notify) mot dessa kontrakt
- På **MQTT**-sidan är det **attributkontrakten** som är det intressanta att fånga
- Illustration: samma **attribut A (t.ex. temperatur)** kan ha **två tenants** – vid en förfrågan avgörs per tenant "**du får se det här**"

*Grundprincip – två olika saker:*
- Håll isär **vad vi får in** (ingest/kontrakt från MQTT/diweise) och **vad vi får ut** (utleverans till konsument)
- De styrs av olika regelverk och kan utvecklas separat (jfr punkt 8 om isolerade förmågor)

*Nuvarande topologi:*
- **Dataströmmen** ligger i **IoT-plattformen**
- **Kopplingen till Orion** sker i **kontextbrokern**
- I **routerna** har du **bara det du kan hämta** (dvs. filtrerat/behörighetsstyrt vid utgången)
- **Notifieringsflöden** var det **första vi byggde** – finns redan där som utgångspunkt
- **Där borde typer ligga** *(dvs. typdefinitionerna hör hemma i denna del av topologin – exakt lager att verifiera: kontextbroker/notifieringslager)*
- Vi behöver **hitta basströmmen** – och **komma ifrån observe-flödet** (det nuvarande sättet vi vill ersätta)
- **Agenten** (IoT-agenten som spottar ut FIWARE-modell + rå MQTT) ska ligga i **IoT Core**

*Transformationspipeline – generisk mätning, kontext i API:*
- Ta in strömmen – vår **interna komponent** jobbar in i **transformatorn**
- Ge oss **rådata** – mål: en **generisk mätning** (icke-typat mätvärde)
- **API-strukturen ska inte bry sig** om vad mätvärdet är för något – hålls agnostisk
- Konvertering: **FIWARE-modell → generisk modell → intern modell** *(formuleringen "vi konverterar inte FIWARE-modellen" behöver verifieras – tolkning: vi transformerar den vidare till en generisk representation)*
- **Kontexten väljs i API-lagret**, inte tidigare i pipen
- Rollstyrd utleverans:
  - "Jag är en **intern resurs** – jag vill ha **rådata**"
  - "Jag är en **extern** – jag vill ha den i **FIWARE**"
- Enhetsval sker vid utleverans, inte i pipen:
  - "Jag vill kunna få ut **rådata**, sen väljer vi **Fahrenheit / Celsius / Kelvin** i det **externa informationskontraktet**"
  - Enhetskonvertering ligger alltså i det externa kontraktet – inte i lagringen/transformatorn

*Testbädd – separat diweise + egen kontextbroker:*
- Vi kan **tanka** (konsumera) mot **forestacken** och börja tanka data
- Sätt av en **separat diweise** för att börja lyssna på **hur paketen ser ut** – en **testbädd med egen diweise**
- Lyssna på **charstacken** *(stavning att verifiera)* och koppla på **vår kontextbroker**
- Då blir det **broker-till-diweise** (i stället för allt inuti diweise)
- Det gör att vi kan **dra isär de här två** och agera **som om vi vore en extern aktör**

**Beslut / slutsatser:**
- 

---

### 10. Notifieringsflöden – händelser, filtrering och interna köer

**Diskuterat:**

*Händelse, inte behörighet:*
- När en förändring skett är det bara den med **rätt behörighet** som får se den
- Det är **inte en behörighetsändring** – det är en **händelseändring** (event) som filtreras mot behörighet

*Filter innan dispatch:*
- Filtrera **innan** meddelandet dispatchas ut
- Är händelsen inom **nuvarande kontext (vår tenant)** – annars censurerar/håller vi tillbaka den
- När vi lyssnar producerar vi förändringar – vi publicerar **bara det du får se**

*Initial notifiering (opt-in mellan tenants):*
- Först: "är vi intresserade av det här eller inte?"
- Om jag ska se saker från t.ex. **MSVA** måste de **ge mig tillåtelse** – utan att jag finns i deras kontext
- Behöver stöd för åtkomst över tenantgränser genom uttryckligt medgivande

*Två nivåer av interna köer:*
- Nivå 1: "något har ändrats" (rå händelseström)
- Nivå 2: **separata köer beroende på vem som ska se vilken information**

*Utmaning – organisationsdomäner:*
- Exempel: temperaturgivare med **4 intressenter**
- Ska vi **inte** ha en kö per intressent som standard?
- Ingångsflöde: en **Kafka-kö från IoT-sensorn** → notifiering utifrån regelverk → ut till de 4
- Öppen fråga: har de **egna köer** eller görs **testanrop/dispatch** vidare till dem?
- Om vi vill ha **både och** (bred ström + riktade utleveranser) behövs **separering** för att hålla isär det
- **Regelverket behöver appliceras** för att avgöra vart händelsen ska sen

**Beslut / slutsatser:**
- 

---

### 11. Föreslagen story att börja med

**Diskuterat:**
- Förslag: börja arbetet från en konkret story som binder ihop upptäckt → prenumeration → presentation

**Story (utkast):**
1. *Upptäck:* "Jag vill kunna **fråga på en IoT-ström** – vilka saker kan jag se?"
2. *Svar med behörighetsfilter:* "**Dessa saker är tillgängliga för dig**" (bara det användaren får se, jfr punkt 7 och 10)
3. *Prenumerera:* "Bra – då vill jag **lyssna på dessa temperaturer**"
4. *Presentation:* "Bra – då vill jag ha det **presenterat på det här sättet**" (format/enhet, jfr punkt 4 och 6)

**Leveranskanal – agnostisk i detta stadie:**
- Slutkund kan ta emot data på flera sätt, t.ex.:
  - **Polla ett REST-API**
  - **REST-API** (push/callback)
  - **Databas-connection string**
  - **FTP**
- I detta stadie är vi **agnostiska mot URL/kanal mot slutkund** – vilken transport som används är en senare fråga
- Fokus nu: modell, behörighet, event/routing – inte specifik leveransteknik

**Varför denna story:**
- Träffar samtliga huvudpunkter i mötet: informationsmodell, attribut, användarperspektiv, mätvärden, filter, svarsformat, åtkomst och notifieringar
- Ger ett konkret end-to-end-flöde att skära ett första slimat leveransspår ur (jfr punkt 8)

**Beslut / slutsatser:**
- 

---

## Summering – rimligt scope

**Målbild för första slimade leveransen (jfr punkt 8 + storyn i punkt 11):**

*In-scope:*
- **Ett** informationsobjekt (fastighet) med **ett** mätvärde (temperatur) som pilotmodell
- **Attributkontrakt** för temperaturen (typ, enhet, källa) – utgår från MQTT-kontrakten på diweise-GitHub
- **Ingest-spår**: MQTT → agent i IoT Core → generisk mätning → lagring/landningsplats
- **Utleveransspår**: API som är agnostiskt mot internt format – **externt informationskontrakt** väljer enhet (Celsius/Fahrenheit/Kelvin) och representation (rådata vs. FIWARE)
- **Rollstyrd åtkomst**: "om jag är en sån här, vad får jag då se?" – intern får rådata, extern får FIWARE, filtrerat per tenant
- **Notifieringsflöde v1**: händelse triggar filtrering före dispatch, två könivåer (rå händelse vs. mottagarspecifik), enkelt regelverk för routing
- **Testbädd**: separat diweise + egen kontextbroker för att kunna dra isär rollerna och agera som extern aktör

*Scope-uppdelning för utleverans (v1):*
- **Scope 1 – notifiering:** "här finns en publicerad ändring" (aviserar att något hänt)
- **Scope 2 – hämtning:** "här kan du hämta den" (konsumenten hämtar värdet enligt sitt informationskontrakt)

*Explicit utanför scope nu:*
- Full katalog av objekt/mätvärden (CO2, m.fl.) – kommer efter temperatur
- Val av teknisk leveranskanal mot slutkund (REST-poll, REST-push, DB-connection, FTP) – vi är agnostiska i detta stadie
- Fullständig kapacitets-/lagringsdimensionering (öppen fråga från tidigare möten)

**Nästa steg efter första slice:**
- **Kontrakt med flera relationer** – utöka från enskilt attribut till relaterade attribut/objekt
- **Rekommendationslogik**: "vi ser att du vill ha det här – då kanske du också vill veta det här…" (t.ex. temperatur → luftfuktighet/CO2 på samma fastighet)
- Använd relationerna i informationsmodellen för att föreslå angränsande mätvärden och objekt

**Arbetssätt – backlog:**
- **Projektboarden är intern** – vi använder den **befintliga stora boarden** i GitHub Projects (ingen ny board skapas)
- Lägg upp **lappar** (issues/kort) på den befintliga boarden för scope 1, scope 2 och nästa steg
- Boarden fungerar som gemensam backlog för att spåra åtgärder och nedbrytningar

**Repo-uppsättning i GitHub:**
- Skapa **två repon**: ett **outbound-facing** (externt) och ett **inhouse-facing** (internt)
- **Forka diweise** för att skapa ett eget repo att jobba i (bas för testbädden i punkt 9)

---

## Åtgärdspunkter

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| 1 | Kartlägg informationsobjekt och attribut som ska exponeras |  |  |
| 2 | Definiera användarroller och typiska sökscenarier ("vem/vad") |  |  |
| 3 | Inventera mätvärden per objektstyp (start: fastighet – temperatur, CO2) |  |  |
| 4 | Lista nödvändiga filterdimensioner |  |  |
| 5 | Beskriv svarsformat och uppskatta kapacitetsbehov |  |  |
| 6 | Definiera åtkomstregler (objekt- och attributnivå) |  |  |
| 7 | Skissa notifieringsflöde: filtrering före dispatch + två könivåer + regelmotor för routing |  |  |
| 8 | Klargör tenant-övergripande opt-in (t.ex. MSVA ger tillstånd utan att mottagaren finns i deras kontext) |  |  |
| 9 | Lägg upp lappar på den befintliga interna GitHub Projects-boarden för scope 1, scope 2 och nästa steg |  |  |
| 10 | Skapa två repon i GitHub: ett outbound-facing (externt) och ett inhouse-facing (internt) |  |  |
| 11 | Forka diweise och sätt upp eget repo som bas för testbädden |  |  |
