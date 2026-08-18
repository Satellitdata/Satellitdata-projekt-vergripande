# Mötesnotering – Utvecklingsmöte

**Datum:** 2026-08-12
**Typ:** Utvecklingsavstämning
**Plats/Format:** Digitalt
**Deltagare:**
- 

**Syfte:** Uppstart utvecklingsmöte – gemensamma rutiner och miljöer

---

## Dagordning

1. Gemensamma utvecklingsmiljöer
2. Auto-deploy / CI-flöde
3. Namespace för broker – övergripande förmågor och meddelandekö
4. Genomgång av nuvarande prototyp

---

## Diskussion

### 1. Gemensamma utvecklingsmiljöer

**Diskuterat:**
- Behov av att sätta upp gemensamma utvecklingsmiljöer så alla jobbar i samma setup
- Alternativen diskuterades: VS Code Dev Container, Docker Compose, lokal Node.js

**Beslut / slutsatser:**
- 

---

### 2. Auto-deploy / CI-flöde

**Diskuterat:**
- Auto-deploy av mockup via GitHub Actions (`.github/workflows`)
- Målmiljö: **satellitdata.sundsvall.dev**
- Hosting via **Docker container**
- Mockupen bygger med Vite och deployas automatiskt vid push till `main`

**Beslut / slutsatser:**
- Deploymål är satellitdata.sundsvall.dev
- Docker-baserad deploy via **Dokploy** (self-hosted deployment platform)
- Dokploy hanterar container-livscykel på servern

---

### 3. Namespace för broker – övergripande förmågor och meddelandekö

**Diskuterat:**
- Behov av ett dedikerat namespace för brokern
- Brokern ska ha övergripande förmågor (capabilities) samlade i namnrymden
- Meddelandekö ingår som del av brokerans förmågor
- Om några månader tillkommer **S3-lagring** – teknologivalet är fortfarande öppet
- Tills vidare mockas lagring och kö – ingen riktig infra behövs nu
- **Infrastruktur löses under hösten** – objektlagring saknas i nuvarande infra
- Kan behöva falla tillbaka på **vanlig databasmotor** istället för objektlagring

**Beslut / slutsatser:**
- Mocka allt i nuläget; S3 och meddelandekö implementeras när behovet är aktuellt
- Infrastrukturfrågan (objektlagring vs. databas) är öppen – beslutas under hösten

---

### 4. Genomgång av nuvarande prototyp

**Nuläge – frontend (React/Vite):**
- Tre sidor: `home`, `prototype`, `project-info`
- **Hemsida:** Hero, Introduction, ScopeVisualization, Ecosystem, UseCases, DatasetCatalog
- **Context Broker Prototype:** Interaktiv Leaflet-karta där man kan rita och spara entiteter (Area, Tree, Path) med GeoJSON-geometri, spatial containment-logik och en lokal event store
- **ProjectInfo:** Projektinformation, roadmap, team m.m.
- Data mockas lokalt via `eventStore.js` och `datasets.json`

**Diskuterat:**
- Träd-entiteten finns i prototypen idag – detta är ett konkret exempel att visa upp
- Prototypen ska användas för att **onboarda Mark** – ge honom en bild av vad vi bygger
- Träden är ett bra ingångsexempel för att förklara konceptet med entiteter och geometri
- **Ytidentitet** – en yta (area) har en egen identitet
- **Spatial fråga:** fråga efter träd baserat på en fyrkant (bounding box-query)
- **Länkstyrt:** vi pratade om länkdriven design – vilka länkar behöver vi för att veta hur objekt relaterar till varandra?
- Behov av att veta vad som länkar till vad, utan direkta relationer
- **Parent-sibling-mönster:** ett objekt i varje ände av en länk – man vet vilka som relaterar till vad men relationen är indirekt (inte hårdkopplad)
- **Graftraversering via länkkedjor:** frågeexempel:
  - *"Denna yta → kopplad till en lagfart → kopplad till en tomt → alla träd på den tomten"*
  - *"Alla träd som finns i den här kommunen"*
- **Kontextberoende tillhörighet:** ett träd finns på en fysisk plats men kan *tillhöra* olika objekt beroende på kontext (ägande, förvaltning, administrativ indelning etc.)
- Samma objekt kan alltså vara länkat till flera olika sammanhang samtidigt – tillhörigheten är inte fix
- **Geografisk frågningsförmåga:** central förmåga – kunna ställa frågor baserat på geografisk plats
- **Dynamicitetsdilemma:** hur dynamiska är ytorna?
  - Statiska ytor → relationer kan förberäknas
  - Dynamiska ytor → kräver ad hoc/on-the-fly spatial beräkning vid frågetillfället
  - Ju mer dynamiska ytorna är, desto mer beräkningsintensiv blir frågehanteringen
- **Extern kommunikation:** kan plattformen prata utåt?
  - Fråga: kan externa konsumenter ställa spatial fråga direkt mot plattformen – t.ex. *"ge mig allt som finns på den här ytan"*?
  - Kräver ett exponerat API för geografiska frågor (inbound spatial queries)

**Beslut / slutsatser:**
- Prototypen (med träden) visas för Mark som introduktion till projektet
- Länkmodellen bygger på parent-sibling: ett objekt i varje ände, relationer är implicita via länkarna

---

## Nästa steg

- [ ] 
- [ ] 
- [ ] 

---

## Anteckningar

