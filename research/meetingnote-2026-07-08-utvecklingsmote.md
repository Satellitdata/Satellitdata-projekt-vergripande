# Mötesnotering – Utvecklingsmöte

**Datum:** 2026-07-08
**Typ:** Utvecklingsavstämning
**Plats/Format:** Digitalt
**Deltagare:**
- Björn Laurell
- Jens Albonius

**Syfte:** Uppföljning av Context Broker-prototyp – koordinathantering, länkstrategi och testbarhet.

---

## Dagordning

1. Koordinater och geometrisk identitet
2. Länkstrategi – statisk vs. kontextstyrd
3. HTTP-verb – POST/PUT för save och länksparning
4. Enhetstester för kodbasen

---

## Diskussion

### 1. Koordinater och geometrisk identitet

**Diskuterat:**
- Koordinater kopplas till en given identitet **geometriskt**, inte relationsmässigt.
- En entitet (t.ex. en area) bär sin geometri direkt som attribut – du kan hämta koordinaten på den arean direkt från entiteten utan att traversera relationer.
- Bekräftar beslutet från 2026-07-03: position/geometri är ett attribut på entiteten, inte en separat relation.

**Beslut / slutsatser:**
- Geometri (koordinater) lagras direkt på entiteten som GeoJSON-attribut.
- För en area: `geometry: { type: "Polygon", coordinates: [...] }` – ingen separat relationslänk till koordinater.

---

### 2. Länkstrategi – statisk vs. kontextstyrd

**Diskuterat:**
- Nuläge: länkar är **statiskt** definierade i svaret – de är alltid med oavsett kontext.
- Problem: statiska länkar ger inte tillräcklig information om vad som faktiskt är tillåtet eller relevant för en given konsument i ett givet tillstånd.
- Behov: länkar ska vara **kontextstyrda** – vilka operationer och navigationslänkar som exponeras beror på entitetens tillstånd, konsumentens roll och aktuellt kontrakt.
- Öppen fråga: hur modellerar vi kontextstyrda länkar? Kopplas till HATEOAS-designen (PRE-D6).

**Beslut / slutsatser:**
- Statiska länkar är otillräckligt – kontextstyrd länkgenerering behövs.
- Hur kontextstyrningen implementeras utreds vidare (koppling till PRE-D6 HATEOAS-design).

---

### 3. HTTP-verb – POST/PUT för save och länksparning

**Diskuterat:**
- **POST** = save/create/append – skapar nytt event eller ny entitet. Används för alla externa skrivoperationer.
- **PUT** = update för att **spara länkar** – PUT används internt för att uppdatera länkrelationer (t.ex. koppla en entitet till en area). PUT är **inte** exponerat externt för konsumenter.
- Distinktionen är viktig: PUT på länkrelationer är ett infrastrukturellt internt verb, inte en del av det externa API-kontraktet.

**Beslut / slutsatser:**
- POST för save/create externt (append-only, event sourcing).
- PUT tillåtet internt för länksparning/uppdatering av relationer.
- PUT förblir dolt för externa konsumenter – bekräftar principen från 2026-07-03.

---

### 4. Enhetstester för kodbasen

**Diskuterat:**
- Behovet av enhetstester för Context Broker-kodbasen lyftes.
- Testbarhet bör designas in från start – inte läggas till i efterhand.
- Enhetstester ger trygghet vid refaktorering och vid utökning av geometristöd och länklogik.

**Idé – AI-assisterad testgenerering:**
- Tanken att **ladda upp kodbasen till en AI-modell** och se om den kan förstå strukturen och generera tester.
- Kodbasen är **självdeklarerande via sitt API** (t.ex. OpenAPI/self-describing endpoints) – det ger AI-modellen tillräcklig kontext för att identifiera operationer.
- Fråga: kan AI:n hitta och förstå save, update och delete (EntityDeleted-event) ur kodbasen och generera relevanta enhetstester för dessa?
- Använd **befintligt testramverk** – inga nya beroenden. Bedömning: troligt att AI-modellen kan generera meningsfulla tester givet tillräcklig kodbas-kontext.

**Beslut / slutsatser:**
- Prova att mata kodbasen till AI för att generera ett första testskelet för save, update och EntityDeleted-flödet.
- Utgå från befintligt ramverk – ta inte in nytt.
- Enhetstester ingår i Sprint 3-scope.

---

### 5. Kontextstyrning, schemabeskrivning och tidsstämpelformat

**Kontextstyrning saknas i nuläget:**
- Det finns i dagsläget **ingen kontextstyrning** – systemet vet inte vem konsumenten är, vilket tillstånd entiteten befinner sig i eller vilka operationer som är relevanta.
- Kontextstyrning är en förutsättning för att länkarna ska kunna vara dynamiska (se punkt 2).
- Öppen fråga: var implementeras kontextstyrningen – i broker-lagret, i API-gatewayen, eller som del av kontraktet?

**Var ska schemabeskrivningen finnas?**
- Fråga: var lever schemabeskrivningen för en entitetstyp – inline i entiteten, i ett separat schemaregister, eller exponerad via API:et?
- Alternativ:
  - **Inline i entiteten** – schemabeskrivning som del av svaret (t.ex. `@context`-stil)
  - **Separat schema-endpoint** – t.ex. `GET /schemas/{entityType}` returnerar kontraktet
  - **Self-describing API** – OpenAPI/JSON Schema som maskinläsbar kontraktskälla
- Öppen fråga: vilket alternativ ger bäst balans mellan enkelhet och flexibilitet?

**Separata länkar:**
- Länkarna ska vara **separata från payload** – inte inbäddade i entitetens datafält.
- Inspirerat av HAL/HATEOAS: `_links`-objekt separerat från entitetens attribut.
- Ger renare separation mellan data och navigationsmetadata.

**Tidsstämpelformat:**
- Vilket format används för tidsstämplar i events och entiteter?
- Kandidater: ISO 8601 (`2026-07-08T10:30:00Z`), Unix epoch (int), RFC 3339.
- Öppen fråga: standardisera nu eller konfigurerbart?

**Beslut / slutsatser:**
- Kontextstyrning är en öppen arkitekturuppgift – tas upp i Sprint 3.
- Schemabeskrivningens placering utreds vidare – separat schema-endpoint som förstahandskandidat.
- Länkar separeras från payload (`_links`-mönster).
- Tidsstämpelformat: ISO 8601 UTC som förstahandskandidat – beslut fattas i Sprint 3-start.

---

### 6. Synkronisering av utvecklingsmiljöer

**Diskuterat:**
- Teamets utvecklingsmiljöer ska synkroniseras till gemensamt GitHub-repo: [Satellitdata/satellit-intro](https://github.com/Satellitdata/satellit-intro)
- Malin har bett Jari lägga till följande som collaborators:
  - `bjornlaurell-techseed`
  - [`Erik-codeX`](https://github.com/Erik-codeX)

**Beslut / slutsatser:**
- Jari lägger till båda som collaborators i repot.
- Alla i teamet arbetar mot samma repo från och med Sprint 3.

---

## Åtgärdspunkter

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|---------|
| 1 | Utred design för kontextstyrd länkgenerering – hur kopplas till PRE-D6 HATEOAS | Björn Laurell | Sprint 3 |
| 2 | Dokumentera intern PUT-användning för länksparning – säkerställ att det inte exponeras externt | Björn Laurell | Sprint 3 |
| 3 | Lägg till enhetstester i Sprint 3-scope – prova AI-generering från kodbasen | Björn Laurell | Sprint 3 |
| 4 | Utred var schemabeskrivning ska ligga – separat endpoint vs. inline | Björn Laurell | Sprint 3 |
| 5 | Besluta tidsstämpelformat (förslag: ISO 8601 UTC) – dokumentera som ADR | Björn Laurell | Sprint 3-start |
| 6 | Jari lägger till `bjornlaurell-techseed` och `Erik-codeX` som collaborators i [Satellitdata/satellit-intro](https://github.com/Satellitdata/satellit-intro) | Jari Koponen | Omgående |
| 7 | Björn går igenom det som är framtaget – verifierar att det fungerar och letar buggar | Björn Laurell | Fredag 2026-07-11 (före semester) |
| 8 | Sätt adminbehörigheter i GitHub-miljöerna för relevanta teammedlemmar | Jari Koponen | Omgående |
| 9 | Synkronisera alla utvecklingsmiljöer mot [Satellitdata/satellit-intro](https://github.com/Satellitdata/satellit-intro) – säkerställ att alla har rätt access och kör mot samma branch | Björn Laurell + Erik | Fredag 2026-07-11 |

---

## Nästa möte

**Datum:** Efter semestern, ca 18 aug 2026 (Sprint 3-kickoff)  
**Fokus:** Sprint 3-planering – Context Broker-implementation startar


1. 

---

## Diskussion

### 1. 

**Diskuterat:**
- 

**Beslut / slutsatser:**
- 

---

## Åtgärdspunkter

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| 1 |  |  |  |

---

## Nästa möte

**Datum:**  
**Fokus:**  
