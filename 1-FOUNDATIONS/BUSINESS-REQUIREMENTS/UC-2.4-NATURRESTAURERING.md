# UC-2.4 – Naturrestaurering och grönytauppföljning

**Status:** Prioriterad use case-kandidat  
**Prioritet:** Hög  
**Senast uppdaterad:** 2026-06-04  
**Koppling:** Naturrestaureringsförordningen (EU), Rymdstyrelsen, SLU nationellt uppdrag

---

## Behovsbeskrivning

Kommunen behöver kunna **följa upp effekten av naturrestaureringsinsatser** och uppfylla kraven i EU:s naturrestaureringsförordning – inklusive att dokumentera att ingen nettoförlust av grönytor sker jämfört med 2024-baslinjen, samt att krontäckningsgraden i urbana miljöer ökar till tillfredsställande nivåer från 2030.

### Ursprungligt behov (2026-05-20)
Följa effekt av restaureringsinsatser kopplade till Naturvårdsverket och Boverket. NDVI-baserad uppföljning av vegetation.

### Fördjupning (2026-06-04)

**Naturrestaureringsförordningen – Sundsvall omfattas:**
- EU:s naturrestaureringsförordning (Nature Restoration Law) innebär att **ingen nettoförlust av grönytor** får ske jämfört med **2024 som baslinje/referensår**.
- Förordningen ställer specifika krav på **gröna urbana miljöer** – träd, parker, vegetationsklädda ytor i tätort.
- Förordningen handlar **inte** enbart om att låta natur växa fritt – det rör sig också om **aktiv restaurering**, t.ex. återställande av tidigare åkermark till mer naturliga och artrika miljöer.
- **Krontäckningsgraden** är ett specifikt mätetal: från **2030** ska krontäckningsgraden öka till **tillfredsställande nivåer** – kräver löpande mätning från nu.

**Vad behöver kommunen göra?**
- Dokumentera och följa upp grönytaandel **kontinuerligt** med 2024 som utgångspunkt.
- Varje exploatering eller förändring måste kunna balanseras och verifieras med mätbara data.
- Identifiera mark aktuell för **aktiv restaurering** (t.ex. åkermark som ska återställas).

**Nationell dimension:**
- Boverket arbetar mot ett **nationellt system för krontäckning** – Sundsvall bör aktivt synka mot och delta i detta arbete.
- Systemet ska passa in i det **nationella miljöövervakningssystemet**.
- SLU kan komma att få ett **nationellt uppdrag** kring inventering med satellitdata kopplat till naturrestaureringsfrågor – Sundsvall bör positionera sig som pilotkommun.
- **Vi behöver avsätta tid** för att matcha upp mot Rymdstyrelsen och nationella processer – detta kan inte hanteras ad hoc.

---

## Datakällor

| Källa | Produkt | Upplösning | Anmärkning |
|---|---|---|---|
| **Sentinel-2** | NDVI, vegetation, fenologi | 10 m | Löpande tidsserier, gratis |
| **Boverket** | Trädkronornas täckning | 1,1 m GeoTIFF, 16-bit | Beställs via FTP – läs användningsvillkor. Referens: [boverket.se – Trädtäckning](https://www.boverket.se/sv/samhallsplanering/sa-planeras-sverige/planeringsfragor/ekosystemtjansetre/tradtackning/) |
| **Copernicus** | Urban Atlas, High Resolution Layers | 10–100 m | Färdiga EU-produkter – ingen egen processering krävs |
| **MSB** | Trädkartering | 1,1 m | Träd >3 m, 16-bit, 5–450 cm detaljnivå |
| **Kommunens GIS** | Primärkarta, naturreservat, zonering | Variabel | Befintlig data för overlay och baslinjeanalys |

---

## Gemensam datasats – flera avläsningar

Krontäckning, grönyta, hårdgjord yta och tak är **inte separata datainsamlingar** – det är samma marktäckeklassificering läst i olika "staplar":

| Avläsning | Krav/use case |
|---|---|
| Andel hårdgjord yta | Dagvattentaxa (UC-2.2) |
| Andel tak | Solpotential, dagvatten |
| Andel grönyta/vegetation | Naturrestaureringsförordningen, UHI (UC-2.5) |
| Krontäckningsgrad | Naturrestaureringsförordningen, 2030-krav |
| Urbana grönytor över tid | Löpande uppföljning per förordningen |

En investering i **hög kvalitets ytklassificering** betalar sig mot flera parallella krav.

---

## Koppling till andra use cases

- **UC-2.5** (UHI): Grönska som klimatanpassning – restaurering och UHI hänger ihop
- **UC-2.15** (Urban träd): Krontäckningsmätning är direkt input till restaureringsuppföljning
- **UC-2.2** (Dagvatten): Samma ytklassificering

---

## Extern samverkan

- **Movium (SLU):** Fokuserar på ekosystemtjänster och stadsgrönskas klimatroll – möjlig samverkan kring restaureringsmetodik. Höstens utlysning är en potentiell ansökningskanal.
- **Boverket:** Nationellt system för krontäckning under framtagande – kontakta för synkronisering.
- **SLU:** Potentiellt nationellt inventeringsuppdrag med satellitdata – följa upp status.

---

## Acceptanskriterier (preliminära)

- [ ] Dokumenterad grönytabaslinje för Sundsvalls tätort baserad på 2024-data
- [ ] Metodik för löpande uppföljning (årsvis) av grönytaandel
- [ ] Krontäckningsmätning för tätorten som möjliggör uppföljning mot 2030-krav
- [ ] Identifierade ytor med potential för aktiv restaurering

---

## Öppna frågor

- Vilken förvaltning är ansvarig för rapportering enligt naturrestaureringsförordningen?
- Är 2024 redan kartlagd som baslinje, eller behövs retroaktiv kartläggning?
- Vilka grönytetyper/klasser definierar förordningen – hur matchar dessa mot kommunens GIS?
- Vilken är tidplanen för kommunernas första rapporteringskrav?
- Finns åkermark i kommunen aktuell för aktiv restaurering?
