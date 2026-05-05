# Styrgruppsmöte RECON/SPADE
## Agenda & Lägesuppdatering

**Datum:** 20 april 2026  
**Format:** [Fysiskt / Digitalt / Hybrid]  
**Mötesledare:** Markus Matteby (Sundsvalls kommun, CIO)  
**Föredragande:** Malin Lampa (Techseed, Projektledare)  
**Nästa styrgruppsmöte:** [Datum att fastställa]

**Deltagare:**
| Namn | Roll | Org |
|------|------|-----|
| Markus Matteby | Styrgruppordförande | Sundsvalls kommun |
| Malin Lampa | Projektledare | Techseed |
| [Namn] | [Roll] | Ånge kommun |
| [Namn] | [Roll] | BruhnBruhn Innovation |
| [Namn] | [Roll] | Sakarta |

---

## AGENDA

| # | Punkt | Typ | Tid |
|---|-------|-----|-----|
| 1 | Mötets öppnande & genomgång av agenda | Info | 5 min |
| 2 | Föregående protokoll (2026-03-23) | Beslut | 5 min |
| 3 | **Lägesuppdatering – Fas 0 avslut** | Info | 15 min |
| 4 | **Spiral 1 – kickoff och teamtillsättning** | Beslut | 15 min |
| 5 | **Strategisk orientering – debatt om satellitvärde** | Diskussion | 10 min |
| 6 | Risker och beroenden | Info | 5 min |
| 7 | Beslutspunkter | Beslut | 5 min |
| 8 | Nästa period & nästa möte | Info | 5 min |
| — | **Totalt** | | **~60 min** |

---

## 3. LÄGESUPPDATERING – FAS 0

### 3.1 Övergripande RAG-status (20 april 2026)

| Dimension | Status | Kommentar |
|-----------|--------|-----------|
| **Tidplan** | 🟡 Gul | Fas 0-leverabler klara, Spiral 1 kickoff försenad ~3 v |
| **Budget** | 🟢 Grön | Inom ram |
| **Scope** | 🟢 Grön | Oförändrat — inga scope-förändringar |
| **Kvalitet** | 🟢 Grön | Governance-ramverk på plats, arkitekturprinciper dokumenterade |
| **Bemanning** | 🟡 Gul | Spiral 1-teamroller ej tillsatta (se punkt 4) |

---

### 3.2 Spiralöversikt

```
┌─────────────────────────────────────────────────────────────────────┐
│                     RECON – Projektfaser 2026–2027                  │
├──────────────┬──────────────┬──────────────┬──────────────┬─────────┤
│   FAS 0      │  SPIRAL 1    │  SPIRAL 2    │  SPIRAL 3    │SPIRAL 4 │
│  Foundation  │ Min. samv.   │ Realtid &    │ AI &         │ Federerad│
│              │              │  styrning    │  automation  │ intellig.│
├──────────────┼──────────────┼──────────────┼──────────────┼─────────┤
│ Feb–Apr 2026 │ Apr–Jul 2026 │ Aug–Dec 2026 │ Jan–Jun 2027 │Jul–Dec  │
│              │              │              │              │  2027   │
├──────────────┼──────────────┼──────────────┼──────────────┼─────────┤
│  ████████░░  │  ░░░░░░░░░░  │  ░░░░░░░░░░  │  ░░░░░░░░░░  │░░░░░░░░ │
│    85% ✅    │   Kickoff*   │   Planerad   │   Planerad   │Planerad │
└──────────────┴──────────────┴──────────────┴──────────────┴─────────┘
                     ▲
               Vi är här idag
```

---

### 3.3 Fas 0 – Leveransstatus

#### ✅ Slutfört sedan förra styrgruppsmötet (23 mars → 20 april)

| Leverabel | Ansvarig | Status |
|-----------|----------|--------|
| Governance-ramverk (EA-TEAMS, ARB-kadence) | Malin Lampa | ✅ Klart |
| Arkitekturprinciper (AP-01–AP-50 struktur) | Arkitekt | ✅ Klart |
| Projektbeskrivning & strategisk riktning | Malin Lampa | ✅ Klart |
| Sprint-backlog: 4 sprint-epics definierade (WS-100xx) | Malin Lampa | ✅ Klart |
| Frontend-prototyp (ekosystemkarta, use cases, scope) | Techseed | ✅ Klart |
| Strategisk research: satellitvärde, interoperabilitet | Malin Lampa | ✅ Klart |
| Strategisk vision – satellitdata (debattutkast) | Malin Lampa | ✅ Klart |

#### 🟡 Kvarstående (Fas 0 – att avsluta i Spiral 1 Sprint 0)

| Leverabel | Ansvarig | Prioritet |
|-----------|----------|-----------|
| Program Charter – Vision Statement & SO-1..SO-3 | Malin Lampa | Hög |
| Konceptuell arkitektur – informationsobjekt IO-01..IO-05 | Arkitekt | Hög |
| IRM-grundrelationsmodell | Arkitekt | Medium |
| Statusrapport till Rymdstyrelsen (mars 2026) | Malin Lampa | Hög |
| Spiral 1 teamtilldelningar (WS-20002–WS-20006) | Styrgruppen | Hög |

---

### 3.4 Frontend-prototyp – nytt sedan sist

En interaktiv webb-prototyp är driftsatt lokalt med:
- **Ekosystemkarta** – aktörer och relationer i RECON-ekosystemet
- **Use case-katalog** – prioriterade användningsfall
- **Scope-visualisering** – vad ingår / ingår inte i projektet
- **Datakatalog** – tillgängliga satellitdatakällor

> *Prototypen kan användas som kommunikationsverktyg mot nya partners och Rymdstyrelsen.*

---

## 4. SPIRAL 1 – KICKOFF OCH TEAMTILLSÄTTNING

### Vad ingår i Spiral 1? (Apr–Jul 2026)

| WBS | Leverabel | Värde |
|-----|-----------|-------|
| WS-20002 | Gemensam karttjänst (Origo Map / QGIS) | Alla partners ser samma karta |
| WS-20003 | Incidentobjektmodell och API | Interoperabelt incident-flöde |
| WS-20004 | Satellitdata miljötillsyn (NDVI-index) | Automatisk vegetationsövervakning |
| WS-20005 | Proaktiv vägdrift Ånge – IoT + satellit | Reducerat antal onödiga besiktningsresor |
| WS-20006 | Grundläggande IAM och governance | Säker datadelning mellan kommuner |

### Beslut behövs av styrgruppen:

> **DB-1:** Godkänn Spiral 1-scope och börja tillsätta teamroller (WS-20002–WS-20006)

| Roll | Ansvar | Kandidat / TBD |
|------|--------|--------------|
| WS-20002 Kartansvarig | Origo Map-integration | TBD |
| WS-20003 API-ansvarig | Incidentmodell och REST-API | TBD |
| WS-20004 Fjärranalys | NDVI-pipeline, Copernicus | BruhnBruhn Innovation |
| WS-20005 IoT+Satellit, Ånge | Fältrapportering + satellitkorrelation | Ånge kommun + TBD |
| WS-20006 IAM/Governance | Federerad identitet, datadelning | Sakarta / TBD |

---

## 5. STRATEGISK ORIENTERING – SATELLITVÄRDE

*Kort diskussion – 10 minuter*

Forskning och strategiska samtal under mars har tydliggjort en kritisk insikt för projektet:

> **"Satellitdata äldre än 3 minuter har marginellt operativt värde."**

### Konsekvenser för RECON:

| Fråga | Nuläge | Målbild |
|-------|--------|---------|
| Latens på satellitdata | Timmar–dygn | <60 min (Spiral 1), <10 min (Spiral 2) |
| Datakälla | Copernicus (öppen, fördröjd) | Copernicus + kommersiell (realtidsnära) |
| Interoperabilitet | Kommunala silos | Öppna API:er, MOSA-princip |
| Gränssnitt | Intern plattform | Öppna standarder (undvik inlåsning) |

### Diskussionsfrågor till styrgruppen:
1. Är latenskraven för Spiral 1 (miljötillsyn) rimliga med Copernicus-data?
2. Ska RECON verka för att testa kommersiell realtidsdata i Spiral 2?
3. Hur positionerar vi RECON i det nationella satellitvärde-narrativet?

---

## 6. RISKER OCH BEROENDEN

| Risk-ID | Risk | Sannolikhet | Påverkan | Åtgärd |
|---------|------|-------------|----------|--------|
| R-01 | Spiral 1-team ej tillsatt i tid | 🟡 Medel | 🔴 Hög | **DB-1** – beslut om roller idag |
| R-02 | Program Charter ej komplett → Rymdstyreslen-rapport dröjer | 🟡 Medel | 🟡 Medel | Prioritera SO-1..SO-3 denna vecka |
| R-03 | Copernicus-latens räcker ej för operativt värde (NDVI) | 🟢 Låg | 🟡 Medel | Utred kommersiell data i Spiral 2 |
| R-04 | Inlåsning i proprietära gränssnitt vid upphandling | 🟡 Medel | 🔴 Hög | Kräv MOSA i alla upphandlingsunderlag |

---

## 7. BESLUTSPUNKTER

| # | Beslut | Alternativ | Rekommendation |
|---|--------|------------|----------------|
| **DB-1** | Godkänn Spiral 1-scope och starta teamtillsättning | Skjut upp / Ändra scope | ✅ Godkänn och tillsätt |
| **DB-2** | Godkänn Fas 0 som i allt väsentligt avslutad | Utöka Fas 0 med 2 veckor | ✅ Godkänn – kvarstående leverabler hanteras i Spiral 1 Sprint 0 |
| **DB-3** | Mandat att skicka statusrapport till Rymdstyrelsen | Vänta tills Charter är komplett | ✅ Skicka rapport baserat på nuläge + komplettera Charter parallellt |

---

## 8. NÄSTA PERIOD & NÄSTA MÖTE

### Prio-lista: 20 april – 15 maj 2026

| # | Uppgift | Ansvarig | Klar senast |
|---|---------|----------|-------------|
| 1 | Tillsätt Spiral 1-roller (DB-1) | Styrgruppen → PL | 2026-04-30 |
| 2 | Komplettera Program Charter (Vision + SO-1..SO-3) | Malin Lampa | 2026-04-25 |
| 3 | Skicka statusrapport till Rymdstyrelsen | Malin Lampa | 2026-04-30 |
| 4 | Spiral 1 Kickoff-möte (alla teammedlemmar) | Malin Lampa | 2026-05-05 |
| 5 | Påbörja IO-01..IO-05 konceptuell arkitektur | Arkitekt | 2026-05-15 |

### Nästa styrgruppsmöte
> **Förslag:** Vecka 20–21 (maj 2026) – datum beslutas av styrgruppen idag.

---

## BILAGA – Projektfakta

| Parameter | Värde |
|-----------|-------|
| Projekt | RECON – Resilient miljö- och samhällsobservationsnod |
| Finansiär | Rymdstyrelsen |
| Projektperiod | 2026-01-01 – 2027-12-31 |
| Projektledare | Malin Lampa (Techseed) |
| Styrgruppordförande | Markus Matteby (Sundsvalls kommun) |
| Partners | Sundsvalls kommun, Ånge kommun, BruhnBruhn Innovation, Techseed, Sakarta |
| Senaste styrgruppsmöte | 2026-03-23 |
| Nuvarande fas | Fas 0 → Spiral 1 (transition) |

---

*Dokumentet skapades: 2026-04-20 | Ansvarig: Malin Lampa*
