# RECON – Progress Tracker

**Projekt:** RECON – Resilient miljö- och samhällsobservationsnod  
**Finansiär:** Rymdstyrelsen  
**Projektperiod:** 2026-01-01 – 2027-12-31  
**Senast uppdaterad:** 2026-06-15  
**Ansvarig utvecklare (Spiral 1):** Björn Laurell (Techseed, via Techseeds avtal) – startdatum 2026-06-15  
**Projektledare:** Malin Lampa (Techseed)  
**Styrgruppordförande:** Markus Matteby (Sundsvalls kommun)

---

## Spiraöversikt

| Spiral | Period | Status | Framsteg |
|--------|--------|--------|----------|
| **Fas 0** – Foundation & Governance | Feb–Mar 2026 | ✅ Klar | 100% |
| **Pre-Spiral 1** – Behovsfördjupning & Teknisk utredning | Apr–Jun 2026 | 🟡 Pågår | 70% |
| **Spiral 1** – Minsta samverkan | Jul–Sep 2026 | ⚪ Ej startad | 0% |
| **Spiral 2** – Realtid och styrning | Okt–Dec 2026 | ⚪ Ej startad | 0% |
| **Spiral 3** – Automatisering och AI | Jan–Jun 2027 | ⚪ Ej startad | 0% |
| **Spiral 4** – Federerad intelligens | Jul–Dec 2027 | ⚪ Ej startad | 0% |

**Förklaring:** 🟢 På spår | 🟡 Risker identifierade | 🔴 Blockerad | ⚪ Ej startad

---

## RAG-status per arbetsström (v.10, 2026-03-05)

| Arbetsström | Ansvarig | Status | Kommentar |
|-------------|----------|--------|-----------|
| WS0: Foundation & Governance | Malin Lampa | 🟢 Grön | Charter och backlog klar. Fas 0 avslutad. |
| WS-PRE: Behovsfördjupning UC-2.15 Träd | Malin Lampa / SLU | � Grön | ✅ Beslutad av styrgruppen 2026-06-15. Primärt use case för Spiral 1. |
| WS-PRE: Behovsfördjupning UC-2.5 UHI | Malin Lampa / SLU | 🟡 Gul | Tre dimensioner definierade. Baslinjekrav klar. |
| WS-PRE: Context broker-utredning | Björn Laurell | 🟢 Grön | Björn Laurell startad 2026-06-15 (via Techseeds avtal). Sprint 1: kartlägg begränsningar i nuvarande 2 broker-lösningar. |
| WS-PRE: Förslag broker-förmåga & datakontrakt | Björn Laurell | 🟡 Gul | Sprint 1: utred hur första lilla datakontraktet bör utvecklas givet broker-arkitekturen. |
| WS-PRE: Kontextdriven frontend | Malin Lampa | 🟢 Grön | Klickbara use case-kort med rik modal klar. Driftsätts i demo-miljö. |
| WS1: Gemensam karta (Spiral 1) | TBD | ⚪ Ej startad | Väntar på Spiral 1-kickoff |
| WS2: Realtid och styrning (Spiral 2) | TBD | ⚪ Ej startad | — |
| WS3: Automatisering och AI (Spiral 3) | TBD | ⚪ Ej startad | — |
| WS4: Federerad intelligens (Spiral 4) | TBD | ⚪ Ej startad | — |

---

## Fas 0 – Foundation (Feb–Apr 2026) · 4-veckors sprintplan

### Sprint 1 – Program Charter & Baseline (v.10–v.11, 5–15 mar)

| WBS-ID | Uppgift | Ansvarig | Status | Förfaller |
|--------|---------|----------|--------|-----------|
| WS-10010 | **EPIC:** Sprint 1 – Program Charter & Baseline | Malin Lampa | 🟡 Pågår | 2026-03-15 |
| WS-10011 | Vision Statement och affärsproblem i Charter | Malin Lampa | 🟡 Pågår | 2026-03-10 |
| WS-10012 | Strategiska mål (SO-1 till SO-3) med mätbara utfall | Malin Lampa | ⚪ Todo | 2026-03-12 |
| WS-10013 | Bekräfta fasindelning och milstolpeplan | Malin Lampa | ⚪ Todo | 2026-03-13 |
| WS-10014 | Intressentmatris med kommunikationsplan | Malin Lampa | ⚪ Todo | 2026-03-14 |
| WS-10015 | Tilldela ägare till risklogg (R-01–R-06) | Malin Lampa | ⚪ Todo | 2026-03-15 |

### Sprint 2 – Governance Framework (v.11–v.12, 12–22 mar)

| WBS-ID | Uppgift | Ansvarig | Status | Förfaller |
|--------|---------|----------|--------|-----------|
| WS-10020 | **EPIC:** Sprint 2 – Governance Framework | Malin Lampa | ⚪ Todo | 2026-03-22 |
| WS-10021 | EA-TEAMS.md – faktisk teamstruktur för RECON | Malin Lampa | ⚪ Todo | 2026-03-16 |
| WS-10022 | Arkitekturprinciper anpassade för satellit/GIS | Arkitekt | ⚪ Todo | 2026-03-19 |
| WS-10023 | ARB-kadence och arkitekturworkflow definierad | Malin Lampa | ⚪ Todo | 2026-03-21 |
| WS-10024 | GDPR/datadelningskrav kopplade till governance | Malin Lampa | ⚪ Todo | 2026-03-22 |

### Sprint 3 – Konceptuell Arkitektur (v.12–v.13, 19–29 mar)

| WBS-ID | Uppgift | Ansvarig | Status | Förfaller |
|--------|---------|----------|--------|-----------|
| WS-10030 | **EPIC:** Sprint 3 – Informationsobjekt & Domänmodell | Arkitekt | ⚪ Todo | 2026-03-29 |
| WS-10031 | Identifiera 5 kärndomäner (Satellit, Miljö, Drift, Händelse, IAM) | Arkitekt | ⚪ Todo | 2026-03-21 |
| WS-10032 | Skapa IO-01 till IO-05 med IRM-notation | Arkitekt | ⚪ Todo | 2026-03-25 |
| WS-10033 | Skapa OG-01 (Observation) och OG-02 (Kommunal drift) | Arkitekt | ⚪ Todo | 2026-03-27 |
| WS-10034 | Kontextdiagram: satellit → AI → kommunalt system | Arkitekt | ⚪ Todo | 2026-03-28 |
| WS-10035 | IRM grundrelationsmodell (IO-01–IO-05) | Arkitekt | ⚪ Todo | 2026-03-29 |

### Sprint 4 – M0.1 Avslut & Spiral 1 Kickoff-prep (v.13–v.14, 26 mar – 2 apr)

| WBS-ID | Uppgift | Ansvarig | Status | Förfaller |
|--------|---------|----------|--------|-----------|
| WS-10040 | **EPIC:** Sprint 4 – M0.1 Avslut & Spiral 1 Kickoff | Malin Lampa | ⚪ Todo | 2026-04-02 |
| WS-10041 | M0.1 Review – agenda och styrgruppspresentation | Malin Lampa | ⚪ Todo | 2026-03-28 |
| WS-10042 | Synkronisera work-items.yaml till GitHub Projects | Malin Lampa | ⚪ Todo | 2026-03-31 |
| WS-10043 | Spiral 1 teamtilldelningar (WS-20002–WS-20006) | Malin Lampa | ⚪ Todo | 2026-03-31 |
| WS-10044 | Spiral 1 kickoff-agenda och bakgrundspaket | Malin Lampa | ⚪ Todo | 2026-04-01 |
| WS-10045 | Statusrapport till Rymdstyrelsen (mars 2026) | Malin Lampa | ⚪ Todo | 2026-04-02 |

---

## Pre-Spiral 1 – Behovsfördjupning & Teknisk utredning (Apr–Jun 2026)

> **Syfte:** Bygga den kunskapsbas och tekniska förutsättning som krävs för att kunna genomföra Spiral 1 med rätt scope och rätt arkitektur. Pre-sprintarbete körs på två parallella spår: verksamähetsbehovsfördjupning och teknisk infrastrukturutredning.

### Spår A – Behovsworkshops: Urbana miljöer & Träd (UC-2.15 + UC-2.5)

| ID | Aktivitet | Deltagare | Status | Datum |
|----|-----------|-----------|--------|-------|
| PRE-A1 | Behovsmöte – identifiera 14 kandidat-use cases (2.1–2.14) | Sundsvalls kommun, Malin Lampa | ✅ Klar | 2026-05-20 |
| PRE-A2 | Behovsworkshop – fördjupning vattenkluster + UC-2.5 UHI | Sundsvalls kommun, Malin Lampa | ✅ Klar | 2026-05-29 |
| PRE-A3 | Behovsworkshop – naturrestaureringsförordningen, Movium/SLU-samverkan | Sundsvalls kommun, Malin Lampa | ✅ Klar | 2026-06-04 |
| PRE-A4 | Behovsmöte SLU med arborister – UC-2.15 Träd & UC-2.5 UHI fördjupning | Harald Klein (SLU), Hanna Fors (SLU), Cecilia (Sundsvall), Malin Lampa | ✅ Klar | 2026-06-11 |
| PRE-A5 | Use case-spec UC-2.15 Urban träd & grönyta – datamognadsgap, nivåbaserad inventering, fjärranalys vs fält | Malin Lampa | ✅ Klar | 2026-06-12 |
| PRE-A6 | Use case-spec UC-2.5 Urbana värmeöar – 3 dimensioner, ECOSTRESS, 10-årsscenario | Malin Lampa | ✅ Klar | 2026-06-12 |
| PRE-A7 | Kontextdriven frontend-modal – träd- och UHI-informationsmodell, klickbara use case-kort | Malin Lampa | ✅ Klar | 2026-06-12 |

**Nyckelinsikter från spår A:**
- Städerna har nästan noll datamognad för urbana träd jämfört med skogsindustrins 100+ år av systematik.
- Samma ytklassificering besvarar parallellt: dagvattentaxa, naturrestaureringsförordningen, krontäckning och i-Tree-beräkningar.
- EU:s naturrestaureringsförordning kräver löpande krontäckningsmätning med 2024 som baslinje och mål från 2030.
- UHI-baslinje måste etableras nu (2026) för att kunna mäta effekten av planerade grönskaåtgärder om 5 år.

---

### Spår B – Teknisk infrastruktur: Context broker-utredning & första datakontrakt

> **Björn Laurell** startad 2026-06-15 som första utvecklare (via Techseeds avtal). Ansvarig för broker-utredning och första datakontrakt fr.o.m. Sprint 1.

| ID | Aktivitet | Ansvarig | Status | Datum |
|----|-----------|----------|--------|-------|
| PRE-B1 | Kartläggning av diwise-arkitekturen (iot-agent, iot-core, context-broker, integration-cip-sdl) | Björn Laurell | ✅ Klar | 2026-06 |
| PRE-B2 | **Utredning – två parallella Orion-LD context brokers** – Broker A (primär produktion + stor regelmotor) och Broker B (sekundär, oklart ägarskap, manuell synk) identifierade | Björn Laurell | 🟡 Pågår | 2026-06-30 |
| PRE-B3 | **Förslag broker-förmåga – lösningsriktning** – Platta NGSI-LD-entiteter, OGC STAC, isolerat diwise IoT-lager. Regelmotor-beroenden utreds och dokumenteras. | Björn Laurell | 🟡 Pågår | 2026-06-30 |
| PRE-B4 | **Första datakontrakt – Träd-entity** – NGSI-LD-entity `urn:ngsi-ld:Tree:sundsvall-*` utformat med OAuth2 client_credentials-flöde | Teknisk PL | ✅ Klar | 2026-06-12 |
| PRE-B5 | Token exchange 2-partslösning – Sundsvall ↔ Orion-LD med JWT Bearer-autentisering, 4-stegslöde dokumenterat | Teknisk PL | ✅ Klar | 2026-06-12 |
| PRE-B6 | Token exchange 3-partslösning – Sundsvall + Boverket ↔ Orion-LD-federation, broker bär multipla tokens, 5-stegsflöde dokumenterat | Teknisk PL | ✅ Klar | 2026-06-12 |
| PRE-B7 | Governance-roadmap publicerad i frontend (GovernanceRoadmap-komponent) | Malin Lampa | ✅ Klar | 2026-06-12 |

**Nyckelinsikter från spår B:**
- Två parallella Orion-LD brokers med stor regelmotor är ett arkitekturproblem som måste adresseras före Spiral 1-lansering.
- Broker är den enda parten som bär multipla tokens i 3-partsflödet – nästan en principiell insikt för federationsarkitekturen.
- Träd-entity som första datakontrakt är ett konkret bevis på att mönstret fungerar – kan replikeras för dagvatten, UHI, parkeringsdata.

---



| WBS-ID | Uppgift | Ansvarig | Status | Förfaller |
|--------|---------|----------|--------|-----------|
| WS-20001 | **EPIC:** Gemensam karta + datadelning | TBD | ⚪ Todo | 2026-07-31 |
| WS-20002 | Gemensam karttjänst (Origo Map/QGIS) | TBD | ⚪ Todo | 2026-05-31 |
| WS-20003 | Incidentobjektmodell och API | TBD | ⚪ Todo | 2026-05-31 |
| WS-20004 | Satellitdata miljötillsyn (NDVI) | TBD | ⚪ Todo | 2026-06-30 |
| WS-20005 | Proaktiv vägdrift Ånge (IoT + satellit) | TBD | ⚪ Todo | 2026-06-30 |
| WS-20006 | Grundläggande IAM och governance | TBD | ⚪ Todo | 2026-07-15 |

---

## Spiral 2 – Realtid och styrning (Okt–Dec 2026)

| WBS-ID | Uppgift | Ansvarig | Status | Förfaller |
|--------|---------|----------|--------|-----------|
| WS-30001 | **EPIC:** Realtid + RBAC + spårbarhet | TBD | ⚪ Todo | 2026-12-31 |
| WS-30002 | Realtidsflöden (<3 min latens) | TBD | ⚪ Todo | 2026-10-31 |
| WS-30003 | RBAC och federerad identitet | TBD | ⚪ Todo | 2026-10-31 |
| WS-30004 | Revisionsspårning och loggning | TBD | ⚪ Todo | 2026-11-30 |
| WS-30005 | Aktörsanslutning – region och MSB | TBD | ⚪ Todo | 2026-12-31 |

---

## Milstolpar

| Milstolpe | Datum | Status | Kriterier |
|-----------|-------|--------|-----------|
| **M0.1** Repository Operational | 2026-03-31 | ✅ Klar | Charter klar, backlog i GitHub, governance granskat |
| **M0.2** Behovsfördjupning & Teknisk utredning klar | 2026-06-30 | 🟡 Pågår | 4 workshops klara, UC-spec klara, broker-utredning pågår |
| **M1** Spiral 1 Demo (Rymdstyrelsen) | 2026-09-30 | ⚪ | Gemensam karta + satellitdata demonstrerat |
| **M1.5** Halvtidsrapport Rymdstyrelsen | 2026-09-01 | ⚪ | Halvtidsredovisning inlämnad |
| **M2** Spiral 2 Klar | 2026-12-31 | ⚪ | Realtid + RBAC + spårbarhet driftsatt |
| **M3** Spiral 3 Klar | 2027-06-30 | ⚪ | AI-detektion + automatiska ärenden |
| **M4** Slutleverans RECON | 2027-12-31 | ⚪ | Slutrapport + Spiral 4 demo godkänd |

---

## Risklogg

| # | Risk | Sannolikhet | Påverkan | Mitigation | Ägare |
|---|------|-------------|----------|------------|-------|
| R-01 | Försenad satellitdataåtkomst (kommersiell leverantör) | Medel | Hög | Backup: Copernicus öppna data, kontraktsklausul | Malin Lampa |
| R-02 | Resursbrist – tekniskt team (BruhnBruhn) | Medel | Hög | Tidig resursplanering, identifiera backup-leverantör | Malin Lampa |
| R-03 | NGP-integration mer komplex än planerat | Låg | Medel | Tidig teknisk spike, dialog med Lantmäteriet | Teknisk PL |
| R-04 | GDPR/datadelningsavtal försenar Spiral 1 | Medel | Medel | Juristgranskning tidigt, mallbilaga förberedd | Malin Lampa |
| R-05 | Kompetensglapp – federerad inlärning (Spiral 4) | Hög | Medel | Akademisk partner, kompetenshöjning Spiral 2–3 | TBD |
| R-06 | Ånge kommuns tekniska kapacitet otillräcklig | Låg | Medel | Stödinsats från Sundsvall, förenklat API för Ånge | Teknisk PL |
| R-07 | **GIS-karta (behörighet/inloggning) skjuten ~3 år** – blockerar skalning till fler kommuner | Hög | Hög | Eskalerat i styrgruppen 2026-06-15; utred alternativt spår | Marcus Matteby |
| R-08 | **Diwise-förvaltning i vakuum** – kritiska datapunkter kan sluta fungera innan förvaltningsgrupp på plats (Q4 2026) | Hög | Hög | Utreda alternativ förvaltning övergångsperiod; rekrytering PO pågår (Jari); beslutsunderlag till Mikael (Jens) | Marcus Matteby |
| R-09 | **Intern process för tung administrativt** – utvecklingstakt otillräcklig i kvartalscykel | Hög | Hög | Agil planering frikopplad från kvartalscykel; Jari + Jens sätter upp egna testmiljöer (beslut 2026-06-15) | Malin Lampa |
| R-10 | **Förvaltningsmodell saknas** – externt förvaltande kräver finansieringsmodell som ej är utredd | Medel | Hög | Utreda extern förvaltning + finansieringsmodell | Marcus Matteby |

---

## Beslutlogg

| # | Datum | Beslut | Beslutsfattare | Konsekvens |
|---|-------|--------|----------------|------------|
| B-01 | 2026-03-05 | GitHub Projects som primärt projektledningsverktyg | Malin Lampa | work-items.yaml → GitHub synk |
| B-02 | 2026-03-05 | Spiralbaserad leveransstrategi (4 spiraler) | Styrgrupp | Se STRATEGIC-VISION-SATELLITDATA.md |
| B-03 | 2026-06-15 | Björn Laurell startar som första utvecklare via Techseeds avtal | Malin Lampa | Sprint 1: broker-utredning + datakontrakt-förslag |

---

## Nästa steg – Pre-Spiral 1 avslut (v.25–26, jun 2026)

**Spår A – Behovsfördjupning:**
1. **PRE-A8** – Sammanställ UC-2.15 och UC-2.5 till Spiral 1-backlogg-items i work-items.yaml
2. **PRE-A9** – Bekräfta Movium-synk: nästa utlysning (höst 2026) – kan RECON ansöka?
3. **PRE-A10** – Identifiera vilka övriga 15 use cases som får rik modal-information (utanför träd/UHI)

**Spår B – Teknisk infrastruktur (Björn Laurell, Sprint 1):**
4. **PRE-B8** – Kartlägg och dokumentera begränsningarna i de **två befintliga broker-lösningarna**: Broker A (primär + regelmotor) och Broker B (sekundär, manuell synk) – vad fungerar inte, vad låser in oss?
5. **PRE-B9** – Ge ett konkret förslag på hur **första lilla datakontraktet** (Träd-entity) bör utvecklas givet broker-arkitekturen – format, autentisering, ägarskap
6. **PRE-B10** – Teknisk spärr: verifiera att Orion-LD federation fungerar med 2-partslösningen i testmiljö

**Övrigt:**
7. **Styrgrupp** – Presentera Pre-Spiral 1-resultat och bekräfta Spiral 1-scope (nästa möte)
8. **Rymdstyrelsen** – Uppdatering med Pre-Spiral 1-framsteg inför halvtidsrapport M1.5

> Spiral 1 planeras starta juli 2026 – förutsätter att broker-utredningen (PRE-B8) och scope-bekräftelsen (punkt 7) är klara.

---

## Uppdateringsrutin

- **Veckovis**: Uppdatera RAG-status och sprinttabell manuellt eller via `pull-project-state.py`
- **Var 2:a vecka**: Styrgruppsmöte med statusavstämning (måndag em)
- **Per spiral**: Sprintretrospektiv och uppdatering av risklogg + beslutlogg
