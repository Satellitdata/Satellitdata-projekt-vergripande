# UC-2.5 – Urbana värmeöar (UHI)

**Status:** Prioriterad use case-kandidat  
**Prioritet:** Hög  
**Senast uppdaterad:** 2026-06-11  
**Koppling:** Naturrestaureringsförordningen, Movium/SLU, MSB värmekartering, SLU-samverkan

---

## Behovsbeskrivning

Kommunen behöver kunna **mäta, följa upp och visualisera urbana värmeöar (UHI)** i tätorten – inte bara som ett statiskt genomsnitt, utan som en **löpande lägesbild** som kan kopplas till planering, klimatanpassning och effektmätning av grönskaåtgärder.

### Ursprungligt behov (2026-05-20)
Kunskapsunderlag för klimatanpassning – identifiera var det är onormalt varmt i relation till omgivningen. Relativa mått snarare än absoluta temperaturer. Lägre hängande frukt med termisk satellit.

### Fördjupning (2026-06-04)

**Statisk kartering räcker inte:**
- MSB tillhandahåller en **nationell värmekartering som ett heltäckande 30 m-raster** – ett snitt av hur varmt det är på en yta under en period. Det är ett bra utgångsläge men fångar inte dynamiken under en faktisk värmebölja.
- Behov: under en **värmebölja** vill kommunen kontinuerligt och mer frekvent följa hur varmt det blir på torg och hårdgjorda ytor – inte bara ett årsmedel.

**5-årseffekt – mätbar nytta av planering:**
- Om kommunen planterar träd och tillför grönska idag, ska det vid en **likvärdig värmebölja om 5 år** vara möjligt att mäta om temperaturen faktiskt sjunkit på de åtgärdade ytorna.
- Det kräver att en **baslinje etableras nu** (2026), att åtgärder dokumenteras, och att nästa jämförbara väderscenario kan isolera planerings­effekten från slumpmässig vädervariaton.
- **Detta är ett starkt investeringsargument:** utan baslinje nu, ingen möjlighet att bevisa nytta senare.

**Centrala torget – känt problemområde:**
- Mycket lite urban grönyta i de centrala delarna → högt värmeöstryck.
- Behov av **platssensitiv analys**: identifiera underpresterade zoner där grönska saknas och värmebelastningen är hög.
- Kombination av MSB-värmekartering + Boverkets krontäckningsdata + kommunens trädinventering ger en kraftfull trippelanalys.

---

## Datakällor

| Källa | Produkt | Upplösning | Anmärkning |
|---|---|---|---|
| **MSB** | Värmekartering | 30 m raster | Nationell täckning, tillgänglig nu |
| **Copernicus / Landsat** | Termisk band (LST) | 30–100 m | Löpande tidsserier, gratis |
| **ECOSTRESS** | Termisk (hög tidsuplösning) | ~70 m | Mer frekvent än Landsat – lämplig under värmeblöjor |
| **Sentinel-2** | NDVI, vegetationsindex | 10 m | Proxy för kylande effekt av grönska; **ej tillräcklig för individträd** |
| **Boverket** | Trädkronornas täckning | 1,1 m GeoTIFF | Beställs via Boverkets FTP – läs användningsvillkor |
| **Kommunal flygbild** | Ortofoto med NIR | ≤0,5 m | NDVI-beräkning möjlig om NIR-kanal finns |

> **Upplösningsnot:** Copernicus/Sentinel-2 ger 10 m pixelstorlek – bra för stadsdelsnivå och värmeö-översikt, men **inte tillräckligt för att följa enskilda träds kylande effekt**. För den kopplingen behövs Boverkets krontäckningsdata eller kommunal flygbild.

---

## Koppling till andra use cases

- **UC-2.2** (Dagvattentaxa/hårdgjorda ytor): Samma ytklassificering – hårdgjord yta driver både värme och dagvattenavrinning
- **UC-2.4** (Naturrestaurering): Grönska som naturrestaureringsåtgärd bidrar till temperatursänkning
- **UC-2.15** (Urban träd- och grönyteinventering): Krontäckning och trädinventering är direkt input till UHI-analysen

---

## Extern samverkan

- **Movium (SLU):** Kommunen är samverkanspartner. Movium har utlysningar vår och höst – use case 2.5 är en stark kandidat för Movium-finansiering. Krav: generaliserbar metodik som kan spridas nationellt, Sundsvall som pilotkommun.
- **Rymdstyrelsen:** Nationell koordinering – säkerställ att metodik är kompatibel med nationella initiativ.

---

## Acceptanskriterier (preliminära)

- [ ] Karta som visar relativ temperaturskillnad (UHI-index) i Sundsvalls tätort, med MSB-karteringen som baslinje
- [ ] Identifierade "hot spots" (t.ex. centrala torget) rankade efter värmeöintensitet och grönsaksbrist
- [ ] Tidsserie-analys under minst en sommar som visar dygnsvariationer
- [ ] Dokumenterad baslinje (2026) som möjliggör 5-årsuppföljning
- [ ] Spridningskartering – visualisering av hur värmeeffekter sprids och var de kan bromsas
- [ ] Scenarioverktyg med minst **10-årstidshorisont** för konsekvensbedömning av planering/exploatering
---

## Öppna frågor

- Vilken termisk satellitprodukt ger bäst precision för kommunal skala – Landsat vs. ECOSTRESS vs. kommersiell?
- Hur definierar Movium "tillfredsställande" UHI-reduktion och vilka mätmetoder godkänner de?
- Vem inom kommunen är processägare för klimatanpassningsarbetet kopplat till UHI?
- Hur modelleras spridningsvägar för värme i urban miljö med tillgänglig satellitdata?
- Vilken modell eller metod ska användas för scenariosimuleringarna (10-årstidshorisont)?
- Hur säkerställs att scenariojämförelser isolerar planeringseffekten från naturlig vädervariaton?