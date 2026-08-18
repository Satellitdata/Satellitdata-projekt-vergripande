# Mötesnotering – Utvecklingsmöte

**Datum:** 2026-06-29
**Typ:** Utvecklingsmöte
**Plats/Format:** [Fysiskt / Digitalt / Hybrid]
**Deltagare:**
- Björn Laurell
- Jens Albonuis

**Syfte:** Orion Context Broker – tillväxt och fragmentering; standardisering av mätbara storheter.

---

## Dagordning

1. Nuläge – Orion Context Broker och EU-finansierad tillväxt
2. Fragmentering av format (fireward-varianter)
3. Intern standardisering av mätbara storheter

---

## Diskussion

### 1. Nuläge – Orion Context Broker och EU-finansierad tillväxt

**Bakgrund:**
- Nuvarande broker är Orion (FIWARE NGSI). Plattformen har vuxit organiskt, till stor del finansierad av EU-medel.

**Diskuterat:**
- Orion spottar ut kontextdata i ett format som inkluderar mätningar, t.ex. rumstemperatur och väderdata.
- Systemet försöker täcka nästan allt – en "gör-allt"-ansats som skapar komplexitet.
- Det finns nu **4 varianter av "fireward"-formatet** i omlopp – dessa behöver brytas isär i ett renare, mer modulärt format.
- Datan kan (och bör) kunna översättas till olika representationsformer beroende på konsument.

**Beslut / slutsatser:**
- Bekräftat att Orions nuvarande bredd är ett problem som behöver adresseras strukturellt.
- Formats-fragmenteringen (4 fireward-varianter) är en teknisk skuld att hantera i nästa spiral.

---

### 2. Fragmentering av format – fireward-varianter

**Diskuterat:**
- Det finns idag minst 4 varianter av fireward-formatet som produceras av Orion.
- Målet är att bryta isär dessa i ett renare format med tydlig separation av ansvar.
- Samma underliggande data ska kunna översättas/transformeras till olika former beroende på mottagare.

**Beslut / slutsatser:**
- Intern normalisering till ett kanoniskt format bör ske innan data exponeras mot konsumenter.
- Transformationslagret ska hållas separat från grundlagret (samma princip som IO-modellen).

---

### 3. Intern standardisering av mätbara storheter

**Bakgrund:**
- Mätbara storheter (temperatur, fukt, nivå etc.) levereras idag i olika enheter beroende på källa.
- Orion svarar inte nödvändigtvis i den enhet som efterfrågas – t.ex. returneras temperatur i **Kelvin** eller **Fahrenheit** trots att Celsius är förväntat internt.

**Diskuterat:**
- Vi behöver en **intern standardisering** av enheter för varje mätbar storhet.
- Förslag: representera ett värde som en sammansatt typ med **två komponenter**:
  - `magnitude` – det numeriska värdet
  - `unit` – enheten (t.ex. `°C`, `K`, `m`, `%`)
- På så vis vet systemet alltid vad värdet faktiskt representerar och kan konvertera korrekt.
- Celsius föreslås som intern standardenhet för temperatur (i linje med kommunal och meteorologisk praxis).

**Exempel på intern representation:**
```json
{
  "temperature": {
    "magnitude": 22.5,
    "unit": "°C"
  }
}
```

**Beslut / slutsatser:**
- Intern representation av mätbara storheter ska alltid inkludera enhet explicit – aldrig bara ett råvärde.
- Celsius väljs som kanonisk enhet för temperatur i RECON-kontexten.
- Konvertering från externa källor (Kelvin, Fahrenheit) sker i ingångslagret, innan data skrivs till intern representation.
- Mönstret `{ magnitude, unit }` utvärderas som generell standard för alla dimensionerade storheter.

---

### 4. Öppna frågor och nästa steg

**Öppna frågor:**
- Vilka storheter (utöver temperatur) behöver explicit enhetsrepresentation? (fuktighet, höjd, area, vattenflöde?)
- Ska enhetsstandarden formaliseras som ett ADR?
- Hur hanteras storheter utan SI-enhet (t.ex. NDVI, konfidensgrad)?

**Åtgärdspunkter:**

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| 1 | Lista alla dimensionerade storheter i IO-modellen och deras nuvarande enhetsvariation | Björn | 2026-07-07 |
| 2 | Skissa ADR för intern enhetsstandard (`magnitude` + `unit`) | Jens | 2026-07-07 |
| 3 | Inventera fireward-varianterna och ta fram normaliseringsplan | Björn | 2026-07-14 |

---

### 5. Additivitet – applikationslager, självfrågning och AI-redo data

**Diskuterat:**

**Additivt applikationslager – inga null-värden ut:**
- Vi bygger ett applikationslager vars uppgift är att aldrig skicka ut `null`-värden till konsumenter.
- Om ett värde saknas ska lagret antingen vägra svara, returnera ett explicit "ej tillgänglig"-objekt, eller fylla med ett känt defaultvärde – aldrig tyst null.
- Detta är *additivitetsprincipen*: varje lager lägger till information, det tar inte bort eller tystnar.

**Självfrågning – "vad har vi?":**
- Systemet ska kunna svara på frågan: *vad har vi för data just nu?* – en form av inbyggd katalog/introspektionsförmåga.
- När vi frågar "vad har vi?" ska svaret vara maskinläsbart: vilka informationsobjekt finns, vilka tidsperioder täcks, vilka geografiska områden, vilken upplösning.
- Konsekvens: när det är klart kan vi *släppa på AI* mot en väldefinierad, självbeskrivande datayta – inte mot en svart låda.
- AI-konsumenter behöver samma garantier som mänskliga konsumenter: inga nulls, explicit enhet, känd provenance.

**Lokalitet som underliggande faktiskt värde:**
- Varje datapunkt har en *lokalitet* – en position i världen (koordinat + höjd över havet).
- Lokaliteten är det underliggande faktiska värdet och ska aldrig beräknas eller interpoleras i grundlagret.
- Höjd (`höjd_m`) är ett primärvärde, inte ett derivat – det mäts eller registreras, det gissas inte.
- Principen: *råvärdet rör sig inte uppåt i stacken förrän presentationslagret*. Allt däremellan är transformation, aldrig tolkning.

**Presentationslagret som enda tolkningspunkt:**
- Tolkning (vad betyder det här för en användare?) sker *enbart* i presentationslagret.
- Grundlagret och applikationslagret hanterar faktiska värden och enheter – de vet ingenting om hur ett värde ska visas, avrundas eller färgsättas.
- Detta separerar datakontrakt från UX-beslut och gör det möjligt att byta presentationslager utan att röra grunddatan.

**Beslut / slutsatser:**
- Applikationslagret ska ha ett explicit "no-null"-kontrakt: alla fält som exponeras externt måste alltid ha ett värde eller ett väldefinierat frånvarotillstånd.
- Självfrågnings-API (datakatalog/introspektionsendpoint) identifieras som en nödvändig komponent för att möjliggöra AI-integration.
- Lokalitet (koordinat + höjd) är ett primärvärde som aldrig deriveras i grundlagret.
- Presentationslagret är den enda platsen där råvärden tolkas och formateras för mänsklig konsumtion.

---

### 6. Objektsgraf – bidirektionella frågor, entitetshistorik och rörliga entiteter

**Diskuterat:**

**Objektsgraf – punkter och polygoner:**
- Systemet innehåller inte bara punkter – det innehåller *polygoner* (fastigheter/lagfarter, byggnader, kommunytor) och relationer mellan dem.
- Grafen ska kunna frågas *från två håll*:
  - "Vad finns inom denna yta?" (spatial containment – ge mig alla träd, byggnader, lagfarter inom en kommungräns)
  - "Var befinner sig denna entitet?" (entity location – ge mig polygonen/punkten för träd X)
- Kommunen fungerar som den yttersta behållaren – alla entiteter existerar *inom* en eller flera kommunytor.

**Entiteter är inte hårdknutna till plats – trädet som blir papper:**
- Konkret exempel: ett träd i Sundsvalls skog är en entitet med en koordinat.
- När trädet avverkas och transporteras till SCA:s fabrik *har entiteten förflyttat sig* – den är inte längre i skogen, den är på fabriken.
- När trädet förädlas till papper *byter entiteten form* – det är inte längre ett träd, det är papper/massa.
- Konsekvens: **en entitet kan inte vara hårdknuten till sin ursprungsplats**. En FIWARE-modell (Orion) som bara lagrar nulägeskoordinaten tappar provenance-kedjan helt.

**Entitetstillståndsförändringar och livscykelhistorik:**
- Lösningen är att separera *entitetsidentitet* från *entitetstillstånd*.
- Entiteten (trädet, ID: X) skapas vid ett givet tillfälle – det är dess *ursprungshändelse*.
- Varje förändring (avverkning, transport, förädling) är en *tillståndsförändring* som sparas som en händelse i historiken.
- Vi sparar alltid *alla* tillstånd – inte bara nuläget. Historiken raderas inte.
- Principen: `"Jag skapades vid det här tillfället"` – och allt som hänt sedan dess är spårbart.

**Konsekvenser för informationsarkitekturen:**
- Entiteter behöver ett *globalt unikt ID* som inte är platsberoende (inte en koordinat).
- Varje entitet behöver ett *created_at*-fält (skapelsetidpunkt) och en *tillståndskedja* (state history).
- Rumsliga frågor (var är X nu?) löser sig mot *aktuellt tillstånd*, inte mot ursprungsposition.
- Historiska frågor (var var X den 1 juni 2026?) löser sig mot tillståndskedjan vid det datumet.
- Detta är kärnan i *event sourcing* – vi lagrar *vad som hände*, inte bara *vad som är nu*.

**Relation till FIWARE/Orion:**
- Orions nuvarande modell sparar *nuläge* per entitet – ingen inbyggd tillståndshistorik.
- Om vi vill ha rörliga entiteter med fullständig provenance behöver vi antingen:
  - Ett historiklager ovanpå Orion (temporal extension), eller
  - En annan graf-baserad representation som hanterar tillståndsförändringar nativt.

**Beslut / slutsatser:**
- Entiteter ska ha ett globalt unikt ID oberoende av plats.
- Varje entitet ska ha ett `created_at` och en sparad tillståndskedja – historiken raderas aldrig.
- Spatial position är ett *tillstånd*, inte en *identitet* – entiteten kan flytta utan att byta ID.
- Orions nulägesmodell är otillräcklig för rörliga entiteter med livscykel; behov av temporal extension identifierat.
- Träd-exemplet (skog → SCA fabrik → papper) är referensfallet för hur entitetslivscykler ska modelleras.

---

### 7. Entitetsmodellen i detalj – ID, giltighetstider och bitemporalitet

**Diskuterat:**

**GUID som primär identitet:**
- Varje entitet tilldelas ett globalt unikt ID (GUID/UUID) vid skapelsen.
- ID:t är *platsoberoende* – det ändras inte när entiteten förflyttar sig eller byter tillstånd.
- ID:t är *tidsoberoende* – det lever kvar även om entiteten är raderad, avverkad eller förädlad.

**Giltighetstider – valid time:**
- Varje tillstånd (state) för en entitet har en *giltighetstid*: `valid_from` och `valid_to`.
- `valid_from` = när detta tillstånd blev sant i verkligheten (trädet planterades, byggnaden uppfördes).
- `valid_to` = när detta tillstånd upphörde i verkligheten (trädet avverkades, byggnaden revs). `null` = fortfarande giltigt.
- Giltighetstiden är en egenskap hos *verkligheten*, inte hos databasen.

**Transaktions­tid – när skrevs dataraden:**
- Utöver giltighetstiden finns en *transaktions­tid*: `created_at` på dataraden.
- `created_at` = det exakta ögonblick då denna rad *skapades i systemet* – oföränderlig, sätts en gång.
- `updated_at` / `recorded_at` = när senaste förändring registrerades i systemet.
- Transaktions­tid är en egenskap hos *databasen*, inte verkligheten.

**Två tidsdimensioner – bitemporalitet:**
- Kombinationen av valid time + transaction time ger en *bitemporal modell*:
  - "Vad var sant i verkligheten den 1 juni 2026?" → fråga via `valid_from`/`valid_to`
  - "Vad *visste systemet* den 1 juni 2026?" → fråga via `created_at`/`recorded_at`
- Dessa kan skilja sig: ett träd kan ha avverkats i mars men registreras i systemet i maj.
- Utan bitemporalitet kan man inte svara på "vad visste vi, när?" – vilket är avgörande för revision och AI-träning.

**Livscykelhändelser har dubbla tidstämplar:**
- Varje händelse (event) i tillståndskedjan bär *båda* tidsdimensionerna:
  - `event_time` – när händelsen inträffade i verkligheten
  - `recorded_at` – när händelsen skrevs in i systemet
- "Nu är den inte kvar på den här platsen" är en *händelse* med `event_time` = avverkningstidpunkten och `recorded_at` = när systemet fick reda på det.

**Konkret attributstruktur per entitet:**
```
entity_id        UUID       – globalt unikt, oföränderligt
entity_type      string     – träd, byggnad, fastighet, vattenyta…
state            string     – aktuellt tillstånd (levande, avverkat, förädlat…)
valid_from       timestamp  – när detta tillstånd blev sant i verkligheten
valid_to         timestamp  – när det upphörde (null = fortfarande giltigt)
created_at       timestamp  – när dataraden skapades i systemet (oföränderlig)
recorded_at      timestamp  – när senaste ändring registrerades
geometry         geometry   – aktuell position/polygon (del av state, inte identity)
```

**Beslut / slutsatser:**
- Entitetsmodellen ska vara bitemporal: valid time + transaction time är obligatoriska på alla entitetstillstånd.
- `created_at` på dataraden är oföränderlig och knyts till det ögonblick raden skapades – aldrig skriven om.
- Geometri (position) är ett *tillstånd*, inte en *identitet* – lagras som del av state-raden, inte som primärnyckel.
- Livscykelhändelser bär `event_time` (verklighet) och `recorded_at` (system) separat.

---

### 8. Frågemönster mot entitetsgrafen – giltighetstid, tillståndshistorik och event sourcing

**Diskuterat:**

**Tre obligatoriska frågedimensioner per entitet:**

Vi vill kunna ställa exakt tre typer av frågor mot en entitet:

1. **Per entitet + aktuellt tillstånd** – "Vad är träd X just nu?"
   - Returnerar senaste giltiga state: position, typ, storhet, enhet
   - Filtrar på `valid_to IS NULL` (fortfarande giltigt)

2. **Per entitet + giltighetstid** – "Vad var träd X giltigt under?"
   - Returnerar `valid_from` / `valid_to` för alla tillstånd
   - Visar hela livscykelns tidslinje

3. **Per entitet + alla tillståndsförändringar** – "Vad har hänt med träd X?"
   - Returnerar hela händelseloggen i kronologisk ordning
   - Varje rad: `event_type`, `event_time`, `recorded_at`, vad som förändrades

**Event sourcing – principen:**

Event sourcing innebär att vi aldrig uppdaterar en rad – vi *appendar* en ny händelse. Systemet är en append-only logg.

```
Händelselogg för entity_id: TRÄD-1234
─────────────────────────────────────────────────────────────────
event_seq  event_type        event_time          recorded_at         payload
1          CREATED           2018-05-12           2018-05-14          { geometry: [17.3, 62.4], höjd: 8m, typ: gran }
2          MEASURED          2022-06-01           2022-06-03          { höjd: 14m, ndvi: 0.82 }
3          HARVESTED         2026-03-15           2026-03-20          { geometry: null, ny_plats: SCA-FABRIK }
4          PROCESSED         2026-04-02           2026-04-05          { entity_type: massa, valid_to: 2026-03-15 }
─────────────────────────────────────────────────────────────────
```

**Nuläge** = replay av alla händelser t.o.m. idag → state = massa, ej längre i skogen  
**Historik 2022-06-01** = replay t.o.m. det datumet → state = levande gran, höjd 14m, koordinat [17.3, 62.4]

**Projektion – aktuell vy utan att läsa hela loggen:**
- För prestanda materialiseras en *projektion*: en tabell med senaste kända tillstånd per entitet.
- Projektionen är *härledd* – den kan alltid rekonstrueras från händelseloggen.
- Grundsanningen är loggen. Projektionen är en cache.

**Konsekvenser för API-design:**

| Fråga | Endpoint-mönster | Returnerar |
|---|---|---|
| Vad är X nu? | `GET /entity/{id}/state` | Senaste materialiserade state |
| Vad var X vid tidpunkt T? | `GET /entity/{id}/state?at={T}` | Replay t.o.m. T |
| Visa alla förändringar | `GET /entity/{id}/events` | Komplett händelselogg |
| Vad gäller inom polygon P nu? | `GET /entities?within={P}&at=now` | Alla aktiva entiteter i P |
| Vad gällde inom P den 1 mars? | `GET /entities?within={P}&at=2026-03-01` | Historisk spatial snapshot |

**Beslut / slutsatser:**
- Grundlagret är en **append-only händelselogg** – inga rader uppdateras eller raderas.
- Projektioner (materialiserade nulägesvyer) är tillåtna men alltid derivat av loggen.
- API:et ska exponera alla tre frågedimensioner: aktuellt state, state vid tidpunkt, och full händelselogg.
- Spatial query + temporal query ska kunna kombineras (`within` + `at`).

---

### 9. Ytfrågor, relationer och rumsobjekt

**Diskuterat:**

**Ytfrågor – fråga på geometri:**
- Vi behöver kunna ställa frågor mot *ytor* (polygoner): "Ge mig alla objekt inom denna yta."
- En yta är antingen en administrativ gräns (kommungräns, fastighetsgräns) eller en godtycklig sökpolygon.
- Ytfrågan är bidirektionell:
  - **Innehållsfråga**: Vilka objekt ligger inom yta Y? (`contains` / `intersects`)
  - **Tillhörighetsfråga**: Vilken yta tillhör objekt X? (`within`)

**Relationer – explicit länkning i grafen:**
- Utöver positionsdata behöver grafen kunna lagra *namngivna relationer* mellan entiteter.
- En relation är ett riktat eller oriktat faktum: `TRÄD-1234 LIGGER_INOM FASTIGHET-5678`.
- Relationer är egna objekt i grafen – de har också `valid_from`/`valid_to` och `created_at`.
- Exempelrelationer i RECON-kontexten:

  | Från | Relation | Till |
  |---|---|---|
  | Träd | `LIGGER_INOM` | Fastighet |
  | Fastighet | `TILLHÖR` | Kommundel |
  | VattenYta | `GRÄNSAR_MOT` | Fastighet |
  | Byggnadsförändring | `AVSER` | Fastighet |
  | SatellitObservation | `TÄCKER` | AdminOmråde |

- Relationer kan frågas explicit: "Lista alla relationer för objekt X."
- `GET /entity/{id}/relations` → alla utgående och inkommande relationer med typ och mål-ID.

**Rumsobjekt – objekt med geometri:**
- Ett *rumsobjekt* är en entitet som har en geometrisk representation i rummet: punkt, linje eller polygon.
- Inte alla entiteter är rumsobjekt – t.ex. är en `Tidsserie` ett temporalt objekt utan egen geometri.
- Rumsobjekt har `geometry` som ett *tillstånd* (se avsnitt 7) – geometrin kan förändras över tid.
- Typer av rumsobjekt i RECON:

  | Geometrityp | Exempel |
  |---|---|
  | Punkt | Träd, höjdpunkt, mätstation |
  | Polygon | Fastighet, AdminOmråde, VattenYta, Marktäcke |
  | Linje | Bäck, dike, väg |
  | Multipolygon | Kommungräns med öar, skogsskifte |

**Kombination: ytfråga + relationer:**
- Den kraftfulla frågan kombinerar båda: "Ge mig alla fastigheter inom polygon P som har relationen `INNEHÅLLER` minst ett träd."
- Detta kräver att grafen kan traversera relationer *och* filtrera på geometri i samma fråga.
- Konsekvens för implementation: antingen en graph-databas med GIS-stöd (t.ex. Neo4j Spatial, PostGIS med relationsmodell) eller ett API-lager som kombinerar spatial query (PostGIS) med relationsuppslag.

**Beslut / slutsatser:**
- Grafen ska stödja namngivna, tidsstämplade relationer mellan entiteter som egna objekt.
- Rumsobjekt definieras som entiteter med geometri – geometrin är ett tillstånd, inte en identitet.
- Ytfrågor (`contains`, `within`, `intersects`) är obligatoriska frågedimensioner.
- Kombinerade ytfrågor + relationstraversering identifieras som ett nyckelkrav för use case som dagvattentaxa och bygglovstillsyn.

---

### 10. Första konkreta use case – fastighet med träd

**Scenario:** En fastighetsyta existerar i grafen. På den fastigheten finns ett träd.

**Entiteter:**
```
FASTIGHET-001
  entity_type:  Fastighet
  geometry:     Polygon [[x1,y1], [x2,y2], ...]   ← fastighetsgränsen
  valid_from:   1987-03-01
  valid_to:     null                               ← fortfarande giltig
  created_at:   2024-01-15T08:00:00Z

TRÄD-0042
  entity_type:  Träd
  geometry:     Point [17.3241, 62.3891]           ← trädets position
  valid_from:   2018-05-12
  valid_to:     null
  created_at:   2024-01-15T08:01:00Z
```

**Relation:**
```
TRÄD-0042  --[LIGGER_INOM]-->  FASTIGHET-001
  valid_from:   2018-05-12
  valid_to:     null
  created_at:   2024-01-15T08:02:00Z
```

**Frågor som nu är möjliga:**

1. *Vilket träd finns på fastighet 001?*
   `GET /entity/FASTIGHET-001/relations?type=LIGGER_INOM&direction=inbound`
   → returnerar TRÄD-0042

2. *Vilken fastighet tillhör träd 0042?*
   `GET /entity/TRÄD-0042/relations?type=LIGGER_INOM&direction=outbound`
   → returnerar FASTIGHET-001

3. *Spatial kontroll – verifiera att trädet faktiskt ligger inom fastigheten:*
   `ST_Contains(FASTIGHET-001.geometry, TRÄD-0042.geometry)` → `true`
   *(spatial integritetskontroll – relationen och geometrin ska stämma överens)*

4. *Historisk fråga – stod trädet på fastigheten den 1 jan 2020?*
   Filtrera relationen: `valid_from <= 2020-01-01 AND (valid_to IS NULL OR valid_to >= 2020-01-01)`
   → ja

**Vad händer när trädet avverkas:**
```
Ny händelse appendas:
TRÄD-0042  event_type: HARVESTED  event_time: 2026-06-15

Relationen uppdateras (ny rad appendas, gammal bevaras):
TRÄD-0042  --[LIGGER_INOM]-->  FASTIGHET-001   valid_to: 2026-06-15

Projektion uppdateras:
TRÄD-0042.state = "avverkat"
TRÄD-0042.geometry = null   ← inte längre en rumspunkt
```

**Beslut / slutsatser:**
- Detta är referens-use case 1: fastighet + träd är den minsta kompletta demonstrationen av grafen.
- Relationen `LIGGER_INOM` är alltid tidsstämplad – historisk korrekthet bevaras automatiskt.
- Spatial integritetskontroll (ST_Contains) ska kunna köras som valideringsregel vid inlastning.
- När en entitet avverkas/tas bort stängs relationen (`valid_to` sätts), geometrin nullas, men entiteten och historiken lever kvar.

---

### 11. Datakontraktet för ett träd – minimaldefinition och giltighetskrav

**Källdata:** Sundsvalls kommuns trädinventering (befintlig GIS-data). Frågan är hur vi tar emot den och vad som konstituerar ett giltigt träd-objekt i grafen.

#### Vad är ett träd – minimiidentitet

Ett träd i grafen definieras av exakt två obligatoriska fält:

| Fält | Typ | Beskrivning |
|------|-----|-------------|
| `entity_id` | GUID | Globalt unik identitet – "vem är jag" |
| `geometry` | Point(X, Y) | GPS-koordinat (WGS 84) – "var befinner jag mig" |

**Giltighetskrav:** Ett träd-objekt som saknar `geometry` är **ogiltigt och avvisas vid inlastning.** GUID utan position har ingen plats i grafen – det existerar inte som rumsobjekt förrän koordinaten är känd.

> "GUID i världen räcker – vem är jag och var befinner jag mig."

#### Geometrimodellen – 2D kanoniskt, 3D möjligt

Trädet lagras kanoniskt som en 2D-punkt `Point(X, Y)` i WGS 84. Om höjddata finns (t.ex. från LiDAR eller Lantmäteriets NGP) kan punkten utökas till `Point(X, Y, Z)` utan att bryta kontraktet.

```
Kanoniskt:   Point(17.3241, 62.3891)          ← alltid giltigt
Utökat:      Point(17.3241, 62.3891, 42.7)    ← giltigt om Z finns
```

Principen: **2D-yta är grund, Z är en frivillig dimension.** Man kan alltid "vrida upp" en 2D-punkt till 3D när höjddata finns – men systemet kräver det inte.

#### Entitetsbegreppet – fysisk och digital aktör

Trädet är ett exempel på en **fysisk aktör** (ett objekt som existerar i den fysiska världen). I grafen representeras det av ett **digitalt objekt** (digital aktör) med samma GUID.

| Begrepp | Innebörd |
|---------|----------|
| Fysisk aktör | Det verkliga trädet som växer på fastigheten |
| Digital aktör | Post i grafen med GUID + geometry + attribut + händelselogg |

Distinktionen är viktig: det digitala objektet kan finnas i grafen *innan* vi vet exakt var det fysiska trädet står (t.ex. vid import av äldre register utan koordinat). Men det är **inte giltigt som rumsobjekt** förrän geometry är satt.

Mappningen fysisk↔digital tas omhand i implementationslagret – inte i datakontraktet.

#### Det fullständiga minimikontraktet vid inlastning

```json
{
  "entity_id":   "3f2c8a1d-...",        // GUID – obligatoriskt
  "entity_type": "Träd",                // typ – obligatoriskt
  "geometry":    [17.3241, 62.3891],    // [lon, lat] WGS 84 – obligatoriskt
  "valid_from":  "2018-05-12",          // när trädet planterades/inventerades
  "source":      "Sundsvalls kommun"    // provenans
}
```

Allt utöver detta (höjd, trädslag, krondiameter, vitalitet, ägare) är **valfria attribut** som kan läggas till senare utan att bryta kontraktet. Kontraktet expanderar aldrig bakåt – tillkommande attribut appendas som nya händelser på entiteten.

#### Valideringsregler vid inlastning

1. `entity_id` måste vara ett syntaktiskt korrekt GUID – avvisas annars
2. `geometry` måste vara ett giltigt WGS 84-koordinatpar inom Sverige – avvisas annars  
3. `entity_type` måste finnas i typregistret – avvisas annars
4. `valid_from` måste vara ett giltigt ISO 8601-datum – defaultas till inlastningsdatum om saknas

---

### 12. Satellitdata – Repro kontra RECON

**Kärnfrågan:** Vad är skillnaden mellan den satellitdata som finns i arkiv/ursprungskälla och den satellitdata som lever i RECON-systemet?

#### Satellitdata Repro (reproduktionsbar rådata)

"Repro" = den **reproducerbara råkällan** – data som finns i originalkällan (ESA Copernicus, USGS Landsat, kommersiell leverantör) och som kan laddas ner och bearbetas på nytt vid behov.

| Egenskap | Värde |
|----------|-------|
| Ägarskap | ESA / USGS / kommersiell leverantör |
| Format | Leverantörens eget (SAFE, GeoTIFF, NetCDF, ...) |
| Bandordning | Per satellit – ingen gemensam standard |
| Koordinatsystem | Varierar – WGS 84, UTM, polar stereografisk |
| Temporalitet | Arkiverad, oförändrad, tidsstämplad av satellit |
| Reproducerbarhet | Ja – kan laddas ner och bearbetas om |
| Plats i RECON | **Ingångslager** – passerar transformationspipeline |

Repro-data är **aldrig det RECON exponerar** – det är råmaterialet. Om en beräkning visar sig felaktig kan man återgå till Repro-lagret och köra om.

#### Satellitdata RECON (kanonisk intern representation)

"RECON" = det som faktiskt lever i grafen efter att Repro-data transformerats, normaliserats och fått ett `entity_id`.

| Egenskap | Värde |
|----------|-------|
| Ägarskap | RECON-plattformen / Sundsvalls kommun |
| Format | Kanoniskt internt format (`{magnitude, unit}`, WGS 84, GUID) |
| Bandordning | Irrelevant – enskilda mätvärden extraherade och namngivna |
| Koordinatsystem | WGS 84 (alltid, efter transformationssteget) |
| Temporalitet | Bitemporal – `valid_from`/`valid_to` + `created_at` |
| Reproducerbarhet | Via provenance-kedja tillbaka till Repro-källan |
| Plats i RECON | **Entitetslager** – exponeras via API |

#### Flödet

```
[Repro-källa]
     │  ESA / USGS – SAFE, GeoTIFF, ...
     ▼
[Transformationspipeline]
     │  avpackning per satellit, bandextraktion,
     │  enhetskonvertering, koordinattransformation,
     │  GUID-tilldelning, provenans-taggning
     ▼
[RECON-entitetslager]
     │  kanoniskt format, bitemporal, WGS 84, {magnitude, unit}
     ▼
[API / konsumenter]
     │  no-null-kontrakt, introspektionsbar, AI-redo
```

**Beslut:** Repro-källan ska alltid vara spårbar via `source`-attributet på entiteten. Om RECON-data ifrågasätts ska man kunna navigera tillbaka till exakt vilken Repro-fil (inklusive tidsstämpel och version) som låg till grund.

---

### 13. Planering och teknikval – tillgänglighet och språkval

**Tillgänglighet:**
- Jens tillgänglig till och med **10 juli** (sista dag innan semester/uppehåll)
- Prioritering: besluta teknikval och starta implementation av datakontraktet under denna period

**Öppen fråga: Vilka språk bygger vi i?**

Diskussionen är inte avslutad – nedanstående är kandidater och avvägningar att ta ställning till:

| Komponent | Kandidatspråk | Kommentar |
|-----------|--------------|-----------|
| Transformationspipeline (Repro → RECON) | Python | Ekosystem för geospatial data (GDAL, rasterio, shapely, pyproj) |
| Entitetslager / graf-API | Python (FastAPI) / Go / Rust | FastAPI snabbast att komma igång; Go/Rust för throughput |
| Spatial databas | PostGIS (PostgreSQL) | De facto standard, ST_Contains, ST_Within |
| Grafrelationer | Neo4j (Cypher) / PostGIS | Neo4j för relationstunga frågor; PostGIS räcker för spatial+relation |
| Frontend / mockup | React + Vite (TypeScript) | Redan etablerat i projektet |

**Nästa steg för teknikval:**
- Besluta om en databas (PostGIS) klarar båda spatial och relationsfrågorna, eller om Neo4j behövs
- Bestäm primärspråk för backend-pipeline innan Jens semester

**Kommunens befintliga stack:**
- Sundsvall kommun använder primärt **Java** i befintliga system
- Java är inte ett önskvärt val för RECON-plattformen – för tungt, långsamt att iterera i

**✅ BESLUT: Go är primärspråk för backend**

Go är valt. Diskussionen om C++ och Java är stängd.

**Arbetsordning – kontrakt före lagring:**

> "Vi bygger kontrakten – var datan hamnar löser vi sen."

Datakontrakten (schema, validering, typer) definieras och låses **innan** vi beslutar om lagringsteknik. PostGIS, Neo4j, flat files – det är implementationsdetaljer. Kontraktet är det som inte får ändras utan medvetet beslut.

Principen: **kontrakt → implementation**, aldrig tvärtom.

| Argument för Go | Kommentar |
|----------------|-----------|
| Kompilerat – snabbt | Binär utan runtime-beroenden, låg latens för API-anrop |
| Statiskt typat | Bra för datakontrakt och strikta schema-valideringar |
| Litet fotavtryck | Passar containeriserad drift (liten Docker-image) |
| Bra stdlib för HTTP | `net/http` + `encoding/json` räcker långt utan tung framework |
| Geospatialbibliotek | `go-geom`, `proj` bindings – tillräckligt för WGS 84-operationer |
| Lätt att lära | Enklare än Java för nya bidragsgivare |

**Go kontra C++ – overhead-diskussion:**

Frågan ställdes om C++ vore bättre för att minimera overhead. Avvägningen:

| Aspekt | Go | C++ |
|--------|----|-----|
| Raw throughput | Bra – GC-pauser men förutsägbara | Maximalt – ingen GC |
| Minneskontroll | Garbage collected | Manuell – max kontroll |
| Overhead | Låg – kompilerat, litet runtime | Minimal – ingen runtime |
| Utvecklingshastighet | Hög – enkel syntax, snabb kompilering | Låg – komplex syntax, långa kompiltider |
| Felrisk | Låg – minneshantering automatisk | Hög – minnesläckor, undefined behavior |
| Ekosystem för API/webb | Starkt (Gin, Echo, stdlib) | Svagt – inte primärt use case |
| Bindning till PostGIS/libpq | Bra (pgx) | Möjligt men manuellt |

**Slutsats:** Go väljs framför C++ för RECON-backend. Overhead-skillnaden är inte meningsfull för det faktiska workload:et (REST API + databas-I/O är I/O-bundet, inte CPU-bundet). C++ vore relevant om vi hade real-time signalbehandling eller inbyggd hårdvara – det har vi inte. Go ger 90 % av C++-prestandan med en bråkdel av komplexiteten och risken.

> Regel: välj det enklaste språket som klarar workload:et. C++ motiveras först när profileringsdata visar ett faktiskt bottleneck som Go inte kan lösa.

Python används fortsatt för **transformationspipeline** (Repro → RECON) där det geospatiala ekosystemet (GDAL, rasterio) är överlägset. Go tar hand om **API-lagret och entitetshanteringen**.

```
Python:  Repro-pipeline, bandextraktion, koordinattransformation, GDAL-operationer
Go:      REST API, entitetslager, relationshantering, valideringslogik, bitemporal modell
```

---

### 14. Fiskepiska-mönstret – routing och utkastning vid inlastning

**Analogin:** En norsk trålare har en *fiskepiska* som sorterar fångsten direkt ombord – olika fiskar skjuts in i olika tankar. Det man inte vill ha katapulteras bort. Ingen manuell hantering, ingen mellanlagring av skräp.

**Tillämpat på RECON-inlastningspipelinen:**

```
Inkommande data (Repro / kommundata / externt)
         │
         ▼
   [ FISKEPISKA ]
         │
    ┌────┴─────────────────────────────────┐
    │                                      │
    ▼                                      ▼
Giltig data                         Ogiltig data
(kontrakt uppfyllt)               (kontrakt ej uppfyllt)
    │                                      │
    ▼                                      ▼
Entitetslager                    [ KATAPULTSTOL ]
(RECON-grafen)                    → avvisad, loggad,
                                    aldrig in i grafen
```

**Piskan sorterar – inte lagrar.** Varje inkommande post passerar valideringslogiken:
- Har den `entity_id` (GUID)? → rätt tank
- Har den `geometry` med giltig WGS 84-koordinat? → rätt tank
- Är `entity_type` känd i typregistret? → rätt tank
- Uppfyller den inte kontraktet? → **katapultstolen** – ut, loggad, ingen tyst ignorering

**Olika tankar** = olika entitetstyper/domäner i grafen:
- Träd → vegetationslagret
- Fastighet → bebyggelselagret
- Satellitobservation → observationslagret

**Principen:** Piskan är **dum och snabb** – den bedömer bara kontraktet, aldrig innehållet. Tolkningslogik hör inte hemma i piskan. Katapultstolen är **explicit och spårbar** – allt som avvisas hamnar i en separat fellog med anledning, inte i ett svart hål.

---

### 15. Aktörsperspektivet – ett dataspel i verkligheten

**Kärnidén:**
> "Vi bygger ett dataspel i verkligheten."

Varje entitet i grafen är en **aktör** som kan agera och *se* sin omgivning. Precis som en spelkaraktär har ett synfält och kan fråga "vad finns runt mig?" kan en fastighet, ett träd eller en satellit fråga om sin spatiala kontext.

#### Perspektivet styr vad du ser

| Jag är... | Jag vill se... | Frågan mot grafen |
|-----------|---------------|-------------------|
| `FASTIGHET-001` | Träd på min mark | `GET /entity/FASTIGHET-001/contains?type=Träd` |
| `FASTIGHET-001` | Lövverk (kronyta) | `GET /entity/FASTIGHET-001/contains?type=Trädkrona` |
| `TRÄD-0042` | Vilken fastighet tillhör jag? | `GET /entity/TRÄD-0042/relations?type=LIGGER_INOM` |
| `TRÄD-0042` | Grannar inom 50m | `GET /entity/TRÄD-0042/nearby?radius=50&type=Träd` |
| `STADSDEL-NORR` | Alla hårdgjorda ytor | `GET /entity/STADSDEL-NORR/contains?type=Marktäcke&klass=hårdgjord` |

**Aktören bär inte data – aktören frågar.**  
Fastigheten vet inte om trädet i förväg. Den frågar grafen. Grafen svarar baserat på spatial geometri + relationer + giltighetstid.

#### Dataspels-analogin

I ett dataspel:
- Varje karaktär har en position och ett synfält
- Karaktären "ser" andra objekt som existerar inom synfältet
- Objekt har tillstånd (levande, avverkat, nyplanterat)
- Världen är persistent och förändras med tid

I RECON:
- Varje entitet har en geometri (position eller yta) och ett giltighetsintervall
- En aktör "ser" andra entiteter som spatialt överlappar eller är relationsanknutna
- Entiteter har tillstånd via event sourcing-loggen
- Grafen är bitemporal – världen kan återspelas vid valfri tidpunkt

**Konsekvens för API-designen:**  
API:et ska inte exponera tabeller – det ska exponera **perspektiv**. Varje anrop är formulerat från en aktörs synvinkel:
`GET /entity/{id}/sees` – vad ser den här aktören just nu?

Detta är en ny frågeparadigm: inte "hämta alla träd" utan "hämta vad FASTIGHET-001 ser av typen Träd, giltigt idag".

---

### 16. Entitetsstrukturens hårdkontrakt – fält, typer och precisionsregler

**Principen:** Varje entitet i RECON-grafen bär ett minsta antal systemfält som alltid är satta, aldrig null, aldrig förhandlingsbara. Detta är **hårdkontraktet** – det bryter aldrig bakåt.

#### Systemfält (obligatoriska, immutabla eller kontrollerat satta)

| Fält | Typ | Nullable | Regel |
|------|-----|----------|-------|
| `entity_id` | UUID v4 | **NEJ** | Sätts vid skapande, aldrig ändrad |
| `entity_type` | string | **NEJ** | Måste finnas i typregistret |
| `created_at` | timestamp (UTC) | **NEJ** | Sätts vid inlastning, aldrig ändrad |
| `deleted_at` | timestamp (UTC) | **JA – alltid null** | Default null = aktiv. Sätts aldrig manuellt; entiteter raderas inte |
| `geometry` | Point(lon, lat) WGS 84 | **NEJ** (för rumsobjekt) | Se precisionsregel nedan |

**`deleted_at` är alltid null.** Entiteter raderas inte – de stängs via event sourcing (`DECOMMISSIONED`, `HARVESTED`, etc.). `deleted_at`-fältet är reserverat men förväntas vara null i alla aktiva och historiska poster. Det är aldrig ett hårt borttagningsdatum.

#### Geometriprecision – halvmeter

Trädets position lagras som `Point(lon, lat)` i WGS 84 med **minst 5 decimaler**, vilket ger ~1 meters precision. **6 decimaler är standard** och ger ~0,1 meters precision – tillräckligt för halvmeternivå i fält.

```
5 decimaler:  17.32410, 62.38910   ≈ ±1,1 m precision
6 decimaler:  17.324103, 62.389107 ≈ ±0,11 m precision  ← standard i RECON
```

**Valideringsregel:** Inkommande koordinater med färre än 5 decimaler avvisas av fiskepiskans valideringssteg – precision under halvmeter räcker inte för entitetsgrafens rumsobjekt.

#### Det fullständiga hårdkontraktet för ett träd

```json
{
  "entity_id":   "3f2c8a1d-7e4b-4c1a-9f2d-8a1b3c4d5e6f",
  "entity_type": "Träd",
  "created_at":  "2026-06-29T14:23:00Z",
  "deleted_at":  null,
  "geometry": {
    "type":        "Point",
    "coordinates": [17.324103, 62.389107]
  }
}
```

Inget av dessa fält får saknas. Inget av dessa fält ändras efter skapande (utom `deleted_at` som förblir null). Alla övriga attribut (trädslag, höjd, krondiameter) är valfria och appendas som händelser på entiteten.

---

### 17. API-design – GET /tree och spatial ytfråga

**Grundprincipen:** Trädtyp (art, trädslag) är irrelevant på baslagret. Vi bryr oss inte om det är en björk eller en gran — entiteten `Träd` är identitet + position. Inget annat är obligatoriskt på det här lagret.

#### Endpoint 1 — Lista alla träd

```
GET /trees/
```

Svarskuvertet är uppdelat i **`data`** (nyttolasten) och **`meta_data`** (beskrivning av listan):

```json
{
  "data": {
    "items": [
      {
        "item": {
          "tree": {
            "entity_id":   "3f2c8a1d-7e4b-4c1a-9f2d-8a1b3c4d5e6f",
            "entity_type": "Träd",
            "geometry": {
              "type":        "Point",
              "coordinates": [17.324103, 62.389107]
            },
            "created_at": "2026-04-15T08:00:00Z",
            "deleted_at":  null
          }
        }
      }
    ]
  },
  "meta_data": {
    "entity_type": "Träd",
    "count":       1482,
    "valid_at":    "2026-06-29T14:31:00Z"
  }
}
```

**Struktur:**
- `data.items[]` — arrayen av nyttolastobjekt; varje element är `{item: {tree: {...}}}`  
- `data.items[].item.tree` — det faktiska trädobjektet med GUID, geometry Point(X,Y), `created_at`, `deleted_at`
- `meta_data.entity_type` — talar om för konsumenten att listan innehåller `Träd`-entiteter
- `meta_data.count` — totalt antal element i `data.items`
- `meta_data.valid_at` — tidsstämpel för när listan är giltig (bitemporal referens)

#### Endpoint 2 — Spatial ytfråga (4 punkter = polygon/bbox)

```
GET /tree?bbox=lon_min,lat_min,lon_max,lat_max
```

eller med godtycklig polygon:

```
GET /tree?within=POLYGON((17.32 62.38, 17.33 62.38, 17.33 62.39, 17.32 62.39, 17.32 62.38))
```

Frågan: **Vilka träd finns inom dessa punkter?** Svaret har exakt samma struktur som `GET /tree` — metadata + items — men `count` och `items` filtreras till de entiteter vars `geometry` faller inom angiven yta.

#### Nästa steg — datat måste in

Endpointdesignen är klar i princip. **Nästa steg är att få in rätt data.** Bas-träddatat (GUID + position) måste pekas om från befintlig trädinventering och in i RECON-grafen via fiskepiska-flödet. Utan data i tanken ger API:et tom lista.

| Steg | Vad | Var |
|------|-----|-----|
| 1 | Definiera `Träd`-entitetskontraktet formellt | §16 (klart) |
| 2 | Implementera `GET /tree` med EntityList-svar | Go-backend |
| 3 | Implementera bbox/within-filter | PostGIS spatial query |
| 4 | Inlastning av befintlig trädinventering | Fiskepiska-pipeline |

---

### 4. Öppna frågor och nästa steg (uppdaterad)

**Öppna frågor:**
- Vilka storheter (utöver temperatur) behöver explicit enhetsrepresentation? (fuktighet, höjd, area, vattenflöde?)
- Ska enhetsstandarden formaliseras som ett ADR?
- Hur hanteras storheter utan SI-enhet (t.ex. NDVI, konfidensgrad)?
- Vad är det minimala introspektions-API:et för att systemet ska kunna svara "vad har vi?"?
- Hur definierar vi "ej tillgänglig" på ett konsekvent sätt (tomsträngsproblem, sentinel-värden)?

**Åtgärdspunkter:**

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| 1 | Lista alla dimensionerade storheter i IO-modellen och deras nuvarande enhetsvariation | Björn | 2026-07-07 |
| 2 | Skissa ADR för intern enhetsstandard (`magnitude` + `unit`) | Jens | 2026-07-07 |
| 3 | Inventera fireward-varianterna och ta fram normaliseringsplan | Björn | 2026-07-14 |
| 4 | Definiera no-null-kontraktet för applikationslagret – lista alla exponerade fält och deras frånvarostillstånd | Jens | 2026-07-14 |
| 5 | Skissa minimalt introspektions-API: vilka IO-objekt finns, vilken täckning, vilken tidsperiod | Björn | 2026-07-21 |

---

## Sammanfattning

- Orion har vuxit med EU-medel men blivit fragmenterad – 4 varianter av fireward-formatet skapar teknisk skuld.
- Lösningen är att normalisera till ett kanoniskt internt format och separera transformationslogiken.
- Mätbara storheter ska alltid representeras med explicit enhet (`magnitude` + `unit`); Celsius är vald kanonisk enhet för temperatur.
- Konvertering från externa enheter (Kelvin, Fahrenheit) sker i ingångslagret.
- Applikationslagret ska ha ett no-null-kontrakt – inga tysta null-värden exponeras externt.
- Systemet ska kunna svara på "vad har vi?" via ett introspektions-API – en förutsättning för AI-integration.
- Lokalitet (koordinat + höjd) är alltid ett primärvärde, aldrig deriverat i grundlagret.
- Tolkning av råvärden sker enbart i presentationslagret.
