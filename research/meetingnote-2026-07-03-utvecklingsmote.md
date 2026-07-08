# Mötesnotering – Utvecklingsmöte

**Datum:** 2026-07-03
**Typ:** Utvecklingsavstämning
**Plats/Format:** Digitalt
**Deltagare:**
- Björn Laurell
- Jens Albonuis

**Syfte:** Context Broker-prototyp – rumsliga entiteter, datalagring med KurrentDB-struktur, felhantering.

---

## Dagordning

1. Rumsliga entiteter – position, area, polygon-stöd
2. Datastorstruktur – KurrentDB, event sourcing, append-only
3. Entitetskontrakt och attributflexibilitet
4. Felhantering – kontraktfel och policyregler

---

## Diskussion

### 1. Rumsliga entiteter – position, area, polygon-stöd

**Diskuterat:**
- Exempelentitet: ett träd med en position. Fråga: ska positionen vara ett **attribut på entiteten** eller en separat relation? Skalningsproblematik med relationsansatsen – attribut på entiteten föredras.
- Positionstypen bör vara explicit: GPS-koordinat, lokal koordinat eller annat – definieras vid entitetsskapande.
- **Grundläggande rumslig typ är en area.** Nuvarande implementation stöder bara rektangel – otillräckligt.
- Behov av stöd för **godtyckliga polygoner**: ytor i verkligheten är ofta (icke-)konvexa polygoner.
- För att rita godtyckliga polygoner behövs stöd för **kantnoder** (edge nodes) – hörnen i polygonen.
- Utöver areor behövs stöd för **vägsträckningar** (polylinjer/linjär geometri).
- **Beslutat MVP-scope:** Att kunna markera och rita (punkt, polygon, linje) räcker i detta stadium – ingen avancerad validering behövs ännu.
- Geometri representeras som GeoJSON (Point, Polygon, LineString) för maximal flexibilitet.

**Beslut / slutsatser:**
- Position är ett attribut på entiteten, inte en separat relation.
- Geometri: GeoJSON med stöd för Point, Polygon (godtycklig), LineString.
- Kantnoder för polygoner ingår i Polygon-representationen via GeoJSON-koordinatlistan.

---

### 2. Datastorstruktur – KurrentDB, event sourcing, append-only

**Bakgrund:**
- KurrentDB (tidigare EventStoreDB) som grund för datalagringen.

**Diskuterat:**
- **Identifierarstruktur:** Behov av ett internt rad-ID. Repository-abstraktionen ger en identifierare som ska kunna döljas från UI.
  - Primärregistret: unik nyckel = intern objektnyckel + offset → globalt unik position.
  - **UI-ID:t (entitetens domän-ID) får INTE vara primärnyckeln i databasen.**
  - Event-UID:t kan vara vad som helst (UUID); det är identitets-ID:t som *tillhör* eventet, inte eventet som tillhör entiteten.
- **Strömnamn** = kombination av entitetstyp + entitets-ID, t.ex. `Tree-abc123`, `Area-def456`.
- Nuläge: en stor flat tabell – entiteten kan extraheras via strömnamnet.
- **Allt är händelser (events)** – datalagret bryr sig inte om innehållet; alla events ser likadana ut ur lagrets perspektiv.
- **Append-only:** Vi tar aldrig bort något. Radering representeras som ett event av typen `EntityDeleted` – den historiska raden finns kvar.
- Eftersom allt är events kan vi:
  - Göra **historisk analys** på långa eventserier.
  - Lägga till **ny projiceringslogik** i efterhand och generera rapporter bakåt i tid (retroaktiva projektioner).
  - Ställa **punkt-i-tid-frågor**: "Vad visste systemet om entitet X för 2 år sedan?"

**Struktur per event:**
| Fält | Typ | Beskrivning |
|------|-----|-------------|
| `eventId` | UUID | Intern unik nyckel (ej exponerad i UI) |
| `streamName` | string | `{EntityType}-{EntityId}` |
| `eventType` | string | T.ex. `EntityCreated`, `AttributeUpdated` |
| `data` | JSON | Eventets payload |
| `metadata` | JSON | Tidsstämpel, användare, etc. |
| `globalPosition` | int | Monotont ökande offset i den globala loggen |

**Beslut / slutsatser:**
- KurrentDB-struktur som grund: append-only, strömbaserat, eventdrivet.
- Strömnamn definierar entitetens identitet.
- UI-ID separeras från intern databasnyckel.

---

### 3. Entitetskontrakt och attributflexibilitet

**Diskuterat:**
- Attributen måste bo på en entitet – alla fält är kopplade till en specifik entitet och ett specifikt event.
- **Kontraktshistorik:** "Så här såg kontraktet ut för 3 månader sedan" – möjligt tack vare append-only-loggen.
- Alla attributtyper är antingen:
  - **Primitiva typer** (string, number, boolean, timestamp)
  - **Grundgeometrityper** (Point, Polygon, LineString – via GeoJSON)
  - **Grupp-attribut** (nästlade objekt, t.ex. `{ magnitude, unit }` för mätbara storheter)
- Nuläge: longitude/latitude lagras som separata primitiver – bör konsolideras till ett GeoJSON Point-objekt.
- Flexibiliteten i schemat är viktig: attributlistan på en entitetstyp ska kunna utökas utan att bryta historiska events.

**Beslut / slutsatser:**
- Entitetsattribut: primitiver, geometrier och grupp-attribut. Inga fasta scheman – open content-modell.
- Longitude/latitude migreras till `geometry: { type: "Point", coordinates: [lon, lat] }`.

---

### 4. Felhantering – kontraktfel och policyregler

**Diskuterat:**
- Behov av **två distinkta sorters felhantering**:

  **A. Kontextfel (request-validering):**
  - En konsument skickar en förfrågan med fel kontrakt – systemet svarar med: "Du vill ha X, men ditt kontrakt säger Y – vilket kontrakt har du?"
  - Felet är semantiskt: konsumenten begär data enligt ett schema som inte matchar entitetens aktuella kontrakt.
  - Respons bör inkludera: förväntad kontraktsversion, mottagen kontraktsversion, diff om möjligt.

  **B. Policyregler för felhantering:**
  - Centrala regler för *hur* fel ska hanteras och eskaleras – inte bara vad som är fel.
  - T.ex.: vid kontraktsversion-mismatch → returnera senaste kända kontrakt + felkod, logga som event i strömmen.
  - Policies är konfigurerbara och bör själva versioneras (lagras som events).

**Beslut / slutsatser:**
- Definiera två felkategorier: `ContractError` och `PolicyViolation`.
- Felhanteringspolicies ska vara explicitа och versionerade – inte hårdkodade.
- Öppen fråga: exakt format på felrespons – tas upp i nästa möte.

---

### 5. Nästa steg – rumsliga frågor och konkret area-representation

**Diskuterat:**
- Nästa prioritet: **hämta entiteter inom en area** – t.ex. "vilka träd finns på den här ytan?" (punkt-i-polygon / spatial containment-fråga).
- Geo-frågan ger mer mening när arean representerar något konkret – t.ex. en **fastighetstomt**.
- **Area som gruppattribut:** En area är inte bara geometri utan ett gruppattribut som bär en semantisk roll – t.ex. *fastighetstomt*, *skogsbestånd*, *vägkorridor*.
- Relationer hanteras via geo-frågan snarare än explicita relationslänkar – "vilka entiteter befinner sig inom denna area?" är frågan, inte "vilken area tillhör detta träd?".
- **Startpunkt för implementation:** Rektanglar (bounding box-frågor) är enklare att förstå och implementera än godtyckliga polygoner – börja där.
- **Nuläge:** Enbart backend, inget API exponerat ännu. Nästa steg är att exponera ett fråge-API för rumsliga relationer.

**Beslut / slutsatser:**
- Prioritera spatial containment-fråga: "vilka entiteter av typ X finns inom area Y?"
- Starta med rektangelbaserad bounding box-query – utöka till polygon senare.
- Area definieras som entitetstyp med `geometry` + ett semantiskt gruppattribut (t.ex. `role: "fastighetstomt"`).
- API-design är nästa steg efter att backend-strukturen stabiliserats.

---

### 6. API-semantik – append-only på HTTP-nivå

**Diskuterat:**
- Fokus just nu: backend. Men API-semantiken fastställs nu för att styra implementationen.
- **`POST`** är det enda skrivverbet på API:et. En POST på en befintlig entitet skapar inte en ny resurs utan **appendar ett nytt event** till entitetens ström.
- **`PUT` används inte** – PUT-semantiken förutsätter att man ersätter ett tillstånd, vilket strider mot append-only-principen. PUT tillåts inte i API:et.
- **Ingen state-change-semantik på resursnivå:** Resursobjektet (entiteten) förändras aldrig i sig – varje förändring är ett nytt event med ny tidsstämpel.
- Vid varje ändring genereras en **ny tidsstämpel** i eventet – det är tidsstämpeln som markerar "när detta blev sant", inte en uppdatering av ett befintligt fält.
- Konsekvens: en `GET` på en entitet returnerar alltid den *projicerade* vyn (senaste kända tillstånd), men historiken är intakt och frågebart.

**Sammanfattning av HTTP-verb:**
| Verb | Tillåtet | Semantik |
|------|----------|----------|
| `GET` | ✓ | Hämta projicerat tillstånd |
| `POST` | ✓ | Appenda nytt event (skapar eller uppdaterar) |
| `PUT` | ✗ | Ej tillåtet – bryter append-only |
| `PATCH` | ✗ | Ej tillåtet – bryter append-only |
| `DELETE` | ✗ | Ej tillåtet – ersätts av `EntityDeleted`-event |

**Förtydligande – namnbyte som exempel:**
- Om en entitet byter namn appendas ett nytt event med det nya namnet – det gamla namnet försvinner inte ur historiken. Projektionen visar senaste namn; loggen visar hela namnhistoriken.

**PUT på interna relationer:**
- PUT finns i API:et men är **aldrig externt tillgängligt**. Det används enbart internt för infrastrukturella relationer (t.ex. strömkopplingar, metadata-uppdateringar på systemnivå).
- Externa konsumenter exponeras aldrig för PUT – det är en intern implementationsdetalj.

**URL-struktur – dit skickar du i API:et:**
- Endpointmönstret för att skicka events följer strömnamnet direkt:
  ```
  POST /entities/{entityType}/{entityId}/events
  ```
  Exempel: `POST /entities/Tree/abc123/events`
- URL:en *är* identifieraren – strömnamnet (`Tree-abc123`) speglas direkt i sökvägen.
- Konsumenten som vill uppdatera en entitet behöver bara hålla URL:en, inte ett internt ID.
- `GET /entities/{entityType}/{entityId}` returnerar projicerat tillstånd (senaste vy).
- `GET /entities/{entityType}/{entityId}/events` returnerar hela eventströmmen.

**Grundprincip – entiteten är intern, aldrig exponerad:**
- Vi lägger alltid på något nytt – vi ändrar aldrig ett befintligt tillstånd.
- Semantiken (affärslogiken) ska inte behöva bry sig om det interna tillståndet – den reagerar på events.
- **Entiteten ägs av systemet – externa konsumenter får den aldrig direkt.** Vad konsumenten får är antingen en händelseström eller en projicerad vy, aldrig det råa entitetsobjektet.
- Denna inkapsling är fundamental: entitetens interna representation är en implementationsdetalj som kan förändras fritt utan att bryta externa kontrakt.

**Beslut / slutsatser:**
- API är POST-only för externa skrivoperationer.
- Varje POST genererar ett nytt event med tidsstämpel – aldrig en överskrivning.
- PUT existerar internt men är aldrig exponerat externt.
- PUT/PATCH/DELETE är förbjudna i det externa API-kontraktet.
- Entiteten är ett internt aggregat – externa konsumenter får aldrig direkt tillgång till den.

---

### 7. Nästa steg – attributstruktur på Area, sedan HATEOAS-länkar

**Diskuterat:**
- **Prioritetsordning:**
  1. **Area-entitet med attributstruktur** – implementeras först. Enkel rektangel som testfall, sedan utökning.
  2. **HATEOAS-länkar** – kommer *näst efter* att area-representationen är på plats, inte nu direkt.
- **Relationer via länknavigering:** När man hämtar en Area-entitet ingår en länk till de entiteter som finns inom ytan. När man hämtar ett Träd finns en länk *uppåt* till den Area som trädet befinner sig i – hierarkisk navigering i båda riktningarna.
- **Länkarnas två syften:**
  1. **Operationslänkar** – vilka operationer får jag göra på det här objektet? (`allow: ["GET", "POST"]`)
  2. **Navigationslänkar** – vad finns det mer härifrån? Vilka relaterade entiteter kan jag nå? (t.ex. `containedEntities`, `parentArea`)
- "Yta först, länkar sen" – area-representationen stabiliseras innan länkstrukturen designas.

**Beslut / slutsatser:**
- Steg 1: Area-entitet med attributstruktur och rektangelgeometri.
- Steg 2 (näst nästa): HATEOAS-länkblock med operationer + navigeringslänkar.
- Länkstrukturen ska täcka båda dimensionerna: *vad får jag göra* och *vad finns det mer*.
- Hierarkiska relationer (träd → area, area → innehållna entiteter) navigeras via länkarna, inte via explicita relations-fält.
- **Data och API är separata lager** – det interna dataformatet (events i KurrentDB) och det externa API-svaret är medvetet åtskilda representationer. API:et formar och filtrerar vad som exponeras; datalagret är orört.
- En fastighetstomt-area bär sin egen API-länk (`self`-länk) – länken *är* adressen till entiteten i API:et.

**Omedelbart nästa steg:** Definiera attributstruktur för Area-entiteten (fastighetstomt som first use case) – vilka fält, vilka typer, hur geometrin representeras.

---

## Åtgärdspunkter

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| 1 | Definiera GeoJSON-baserad geometrimodell för Point, Polygon, LineString | Björn | – |
| 2 | Specificera event-schema (eventId, streamName, eventType, data, metadata, globalPosition) | Jens | – |
| 3 | Besluta format för `ContractError`-respons | Björn/Jens | Nästa möte |
| 4 | Kartlägga polygon-kantnod-representation i GeoJSON vs. intern modell | Björn | – |
| 5 | Implementera bounding box-query: "vilka entiteter finns inom area X?" | Björn | – |
| 6 | Definiera semantiska roller för area-entiteter (fastighetstomt, etc.) | Björn/Jens | – |
| 7 | Påbörja API-design för rumsliga frågor | Jens | Nästa möte |

---

## Sammanfattning

Mötet etablerade den arkitekturella grunden för context broker-prototypen: KurrentDB-inspirerad, append-only eventlog med strömnamn på formen `{EntityType}-{EntityId}`. Rumsliga entiteter representeras med GeoJSON-geometri (Point, Polygon, LineString) – rektangelbegränsningen tas bort. Entitets-ID i UI separeras från intern databas-nyckel. Retroaktiva projektioner och punkt-i-tid-frågor möjliggörs av append-only-logiken. Felhantering delas upp i kontraktfel och policyregler – båda versionerade. Nästa prioritet är spatial containment-frågor (bounding box först) och att exponera ett fråge-API – backend är på plats men inget API är ännu exponerat.
