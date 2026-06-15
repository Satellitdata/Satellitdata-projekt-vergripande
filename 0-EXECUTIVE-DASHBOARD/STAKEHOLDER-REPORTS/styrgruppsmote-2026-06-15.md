# Mötesprotokoll – Styrgruppsmöte RECON

**Datum:** 15 juni 2026
**Typ:** Styrgruppsmöte
**Plats/Format:** [Fysiskt / Digitalt / Hybrid]
**Mötestid:** [HH:MM – HH:MM]
**Mötesledare:** Marcus Matteby (Sundsvalls kommun, CIO)
**Protokollförare:** [Namn]
**Nästa styrgruppsmöte:** [Datum att fastställa]

**Deltagare:**
| Namn | Roll | Org |
|------|------|-----|
| Marcus Matteby | Styrgruppordförande | Sundsvalls kommun |
| Malin Lampa | Projektledare | Techseed |
| Lena [Efternamn] | [Roll] | [Org] |
| Andreaz [Efternamn] | [Roll] | [Org] |
| Jens [Efternamn] | [Roll] | [Org] |
| Petronella [Efternamn] | [Roll] | [Org] |
| Jari [Efternamn] | [Roll] | [Org] |

**Ej närvarande / aviserade förhinder:**
- [Namn, roll, org]

---

## AGENDA

| # | Punkt | Typ | Tid |
|---|-------|-----|-----|
| 1 | Mötets öppnande & genomgång av agenda | Info | 5 min |
| 2 | Föregående protokoll (2026-06-01) | Beslut | 5 min |
| 3 | **Lägesuppdatering – Pre-Spiral 1** (behovsworkshop 4 juni · behovsmöte SLU 11 juni · teknisk utredning) | Info | 15 min |
| 4 | **Use case-fördjupning** (UC-2.15 Urbana träd & krontäckning · UC-2.5 Urbana värmeöar) | Diskussion | 15 min |
| 5 | **Samverkan SLU/Movium** (roller, Movium-utlysning höst, kunskapsgrupp satellitdata) | Info/Beslut | 10 min |
| 6 | **Naturrestaureringsförordningen** – kommunens skyldigheter och RECON:s roll | Info | 5 min |
| 7 | Risker och beroenden | Info | 5 min |
| 8 | Förslag till beslut | Beslut | 5 min |
| 9 | Nästa period & nästa möte (prioriteringar juni–juli 2026) | Info | 5 min |
| — | **Totalt** | | **~70 min** |

---

## OM PROJEKTET (kontext från mötessidan)

RECON är ett tvåårigt innovationsprojekt finansierat av Rymdstyrelsen som utvecklar en
satellitbaserad dataplattform för kommunal drift, miljöövervakning och samhällsutveckling.
Projektet drivs av Sundsvalls och Ånge kommun i samarbete med BruhnBruhn Innovation,
Techseed och Sakarta.

**Vision:**
> "Vi utvecklar en interoperabel civil ledningsarkitektur där satellitdata är en sensor i ett
> större ekosystem – och där kommuner, regioner och myndigheter kan dela lägesbild och
> samverka, utan att ge upp äganderätten till sina egna system och data."

### Projektstruktur (spiraler)

| Fas | Spiral | Period | Status |
|-----|--------|--------|--------|
| Fas 0 | Foundation | Feb–Apr 2026 | ✅ 100 % |
| Pre-S1 | Behovsfördjupning & Teknisk utredning | Apr–Jun 2026 | 🟡 Pågår (~70 %) |
| S1 | Min. samverkan | Jul–Sep 2026 | ⚪ Nästa |
| S2 | Realtid & styrning | Okt–Dec 2026 | Planerad |
| S3 | AI & automation | Jan–Jun 2027 | Planerad |
| S4 | Federerad intelligens | Jul–Dec 2027 | Planerad |

### Pre-Spiral 1 · Behovsfördjupning & Teknisk utredning (apr–jun 2026)

Pre-Spiral 1 levererar inga skarpa tjänster. Den bygger det **kunskaps- och beslutsunderlag**
som krävs för att rätt use cases ska gå vidare till realisering i Spiral 1.

- **Behovsfördjupning** – Dokumenterade behov från verksamheten via workshops och bilaterala möten.
  4 workshops genomförda. Fördjupning med SLU 11 juni.
- **Use case-specificering** – UC-2.15 Urbana träd/krontäckning och UC-2.5 Urbana värmeöar
  specificeras mot Spiral 1-leverans.
- **Teknisk utredning** – Context broker-utredning (Orion-LD), datakontrakt och token exchange.
- **Samverkan** – SLU · Movium · Sakarta · Techseed · BruhnBruhn · Rymdstyrelsen.
- **Leveranser** – Use case-specifikationer · omvärldsrapport · arkitekturunderlag · rekommendation till Spiral 1.

---

## 1. Mötets öppnande

Styrgruppordförande Marcus Matteby öppnade mötet och konstaterade att
[beslutsförhet / ej beslutsför – ange skäl].

---

## 2. Föregående protokoll (2026-06-01)

### Sammanfattning från föregående möte

- **DB-1** – Justering av use case-portfölj: vattenkluster (2.2 + 2.6 + 2.3/2.7) prioriteras;
  2.8 solkarta & 2.17 buller utgår; 2.15 markfukt och 2.16 dricksvatten lyfts in. [Beslut / Bordlades]
- **DB-2** – Utökning av styrgruppen till miljökontoret: avvaktar att miljökontoret utser representant.
- **Å1** – Invänta att miljökontoret utser representant: pågår (passiv bevakning).

Protokoll från 2026-06-01 godkändes utan anmärkningar / med följande kommentarer:
- [Kommentar]

---

## 3. LÄGESUPPDATERING – PRE-SPIRAL 1

**Presenterat av:** Malin Lampa

### 3.1 Övergripande RAG-status (15 juni 2026)

| Dimension | Status | Kommentar |
|-----------|--------|-----------|
| **Tidplan** | 🟢 Grön | Pre-Spiral 1 pågår enligt plan; Spiral 1 kickoff planeras till juli |
| **Budget** | 🟢 Grön | Inom ram |
| **Scope** | 🟡 Gul | UC-2.15 och UC-2.5 har prioriterats; övriga use cases utvärderas löpande |
| **Kvalitet** | 🟡 Gul | SLU-möte 11 juni förstärkte behovsbilden – datafragmentering identifierad som strukturellt hinder |
| **Bemanning** | 🟡 Gul | Roller delvis tillsatta – utvecklingsteam ska tillsättas inför Spiral 1 |

### 3.2 Utfört sedan föregående möte (2 juni → 15 juni 2026)

| Leverabel | Ansvarig | Status |
|-----------|----------|--------|
| Behovsworkshop 4 juni (Movium/SLU, naturrestaurering) | Malin Lampa | [✅ / 🟡 / ❌] |
| Behovsmöte SLU 11 juni (UC-2.15 träd & krontäckning, UC-2.5 UHI) | Malin Lampa | [✅ / 🟡 / ❌] |
| Context broker-utredning (Orion-LD) | Björn Laurell | ✅ |
| Use case-spec UC-2.15 | Malin Lampa / SLU | ✅ |

**Bemanning – ny resurs:**
Björn Laurell har startat som första utvecklare i projektet via Techseeds avtal fr.o.m. 2026-06-15.
Första sprint: utreda de två nuvarande broker-lösningarna, dokumentera begränsningarna och ge ett
förslag på hur första lilla datakontraktet ska utvecklas.

### 3.3 Planerat till nästa period (16 juni → Spiral 1 kickoff)

- Slutföra use case-specifikationer (UC-2.15 · UC-2.5)
- Teknisk utredning: context broker-val (Orion-LD) och datakontrakt klart
- Förberedelse Spiral 1-kickoff (team, backlog, miljö)
- [Aktivitet / leverabel]

---

## 4. USE CASE-FÖRDJUPNING

### 4.1 UC-2.15 Urbana träd & krontäckning

**Underlag:** Behovsmöte SLU 2026-06-11

Primärt fokus för use case-utveckling är **urbana miljöer** med specificering mot
**trädinventering** och **krontäckning** (canopy cover).

**Nyckelinsikter från SLU:**
- Städerna ligger långt efter skogsindustrin i datamognad – historisk data och kontinuerlig
  uppföljning saknas för urbana träd.
- **Datafragmentering** är ett strukturellt hinder: träd i primärkartan (geometri), trädinventering
  (attributdata) och marktäckningsdata är lagrade separat utan länkningar.
- Satellitdata kan fylla delar av detta gap och möjliggöra mer systematisk uppföljning.

**Diskussion (2026-06-15):**
Styrgruppen genomförde en genomgång av behovsbilden utifrån UC-2.15. Behoven bekräftades
som relevanta och välförankrade i verksamheten. Diskussionen visade bred samsyn kring
användningsfallet trädinventering och krontäckning som prioriterat use case för Spiral 1.

### 4.2 UC-2.5 Urbana värmeöar (UHI)

**Nyckelinsikter från SLU:**
- Behov av att **prioritera insatser** – var är värmeproblematiken mest akut?
- Värmeöar uppträder på flera nivåer (stadsdelsnivå · kvartersnivå · platsnivå).
- Koppling till **investeringar och exploatering**: hur påverkar ny stadsdel eller förtätning
  det termiska landskapet?
- Scenariosimulering som beslutsstöd (för- och efteranalys av åtgärder).

**Diskussion:** [Öppna frågor / fördjupning]

---

## 5. SAMVERKAN SLU/MOVIUM

**Underlag:** Behovsworkshop 2026-06-04

### 5.1 Movium – roll och strategisk passform

- Movium är SLU:s tankesmedja för hållbar stadsutveckling – länk mellan akademin och kommunal verksamhet.
- **Utlysningar två gånger per år** (vår och höst) – synka RECON mot höstens utlysning.
- Movium prioriterar **nationell generaliserbarhet** – formulera use cases som överförbara metoder.
- Sundsvall kan positionera sig som **pilot- och referenskommun**.

### 5.2 Kunskapsgrupp för satellitdata

- Förslag: etablera **kunskapsgrupp för satellitdata** som höstens kommunala kompetensstruktur.
- Kan kopplas till Movium som extern kompetensnod och metodstöd.

**Diskussion (2026-06-15):**
Samverkan med SLU bekräftades av styrgruppen som positiv och värdefull för projektet.
Styrgruppen är enig om att samverkan ska fördjupas. Projektledningen ges i uppdrag att
arbeta vidare med att konkretisera formerna för samarbetet.

**Beslutsfråga:** Ska styrgruppen ge projektledningen i uppdrag att utreda en formell
samverkan med Movium/SLU och initiering av en kunskapsgrupp för satellitdata?

---

## 6. NATURRESTAURERINGSFÖRORDNINGEN

**Underlag:** Behovsworkshop 2026-06-04

EU:s **naturrestaureringsförordning** (Nature Restoration Law) kräver att EU-länder inte
tillåter **nettoförlust av grönytor** jämfört med 2024 (referensår).

- **Sundsvall omfattas** av förordningen.
- Direkt koppling till UC-2.15 (krontäckning och grönytor) och UC-2.4 (naturrestaurering).
- Satellitbaserad baslinjemätning och löpande förändringsdetektion är potentiellt ett
  svar på kommunens rapporteringsskyldighet.

**Diskussion:** Hur kan RECON positioneras som verktyg för att uppfylla förordningens krav?

---
## 6B. KVARTALSPLANERING Q3 – UTFALL OCH ESKALERADE RISKER

**Bakgrund:** Genomgång av utfall från kommunens kvartalsplanering infor Q3 2026 med direkt
påverkan på RECON-projektet.

### 6B.1 GIS-karta – behörighet och inloggning bortprioriterad

- Uppdatering av GIS-kartan (primärt behörighet och inloggning) var en önskad prioritet
  men **bortprioriterades i Q3**.
- Frågan har nu skjutits upp i **närmare 3 år** och ingår inte i någon fastställd plan.
- Projektets bedömning: detta utgör en **väsentlig risk** för förmågan att skala lösningen
  till många kommuner.

### 6B.2 Diwise – hemlösning bortprioriterad, kritiska datapunkter i risk

- Prioritet att **flytta hem Diwise** bortprioriterades för Q3.
- Bakgrund: **Kritiska datapunkter slutar fungera** efter ny avtalsdialog med nuvarande
  förvaltningspartner.
- Notering från kvartalsplaneringen: tillsättning av **förvaltningsgrupp Q4 2026**, implementation **Q1 alt Q2 2027**.
- Projektets bedömning: **övergångsperiod utan klar förvaltning** måste utredas omgående.
- En intern rekryteringsprocess till **produktägare för Diwise** pågår – drivs av **Jari**.
- **Jens** tar frågan vidare och skriver beslutsunderlag till **Mikael**.

### 6B.3 Intern process – administrationsbörda och utvecklingstakt

- Projektet flaggar att nuvarande interna kommunala processer är **för administrativt tunga**.
- Utvecklingen sker alldeles för långsamt i dagens interna processer; mycket tid läggs på
  administration med begränsad faktisk progress.
- **Föreslagen åtgärd:** All **utveckling sker i egen planering** utifrån agil metodik,
  frikopplat från kvartalscykelns administrativa processer. Interna förvaltningsprocesser och
  kvartalsplaneringar adresseras när projektet går till förvaltning.
- **Jari och Jens** sätter upp separata testmiljöer för projektet.

### 6B.4 Förvaltningsfrågan – eskalering och ägarskap

- Om det som utvecklas inte tas om hand på ett effektivt sätt är detta en **väsentlig risk
  för kommande implementering och förvaltning**.
- Frågan är på span; arbete pågår. Primär ägare: **Marcus Matteby**.
- Möjlighet lyfts att låta **externa partners** förvalta lösningarna framgåent – kräver dock
  en finansieringsmodell.

### 6B.5 Namnfråga – programområdet används med olika beteckningar

- Projektet/programmet benämns på olika sätt i olika sammanhang:
  - *Smarta samhället*
  - *Datadrivet system för samhällsbyggnad*
  - *Samhällsbyggnad*
- Frågan om ett enhetligt namn behöver adresseras för att undvika förvirring internt och
  externt.

---
## 7. RISKER OCH BEROENDEN

| Risk-ID | Risk | Sannolikhet | Påverkan | Åtgärd | Ägare |
|---------|------|-------------|----------|--------|-------|
| R-01 | Spiral 1-team / utvecklingsteam ej fullt tillsatt inför kickoff | 🟡 Medel | 🔴 Hög | Eskalera till styrgruppen | Malin Lampa |
| R-02 | Datafragmentering (träd/krontäckning) fördröjer use case-leverans | 🟡 Medel | 🟡 Medel | Adresseras i UC-2.15 scope | Malin / SLU |
| R-03 | Copernicus-latens räcker ej för operativt värde | 🟢 Låg | 🟡 Medel | Utred kommersiell data i Spiral 1 | BruhnBruhn |
| R-04 | Inlåsning i proprietära gränssnitt | 🟡 Medel | 🔴 Hög | Kräv MOSA i upphandlingsunderlag | Arkitekt |
| R-05 | GIS-karta (behörighet/inloggning) skjuten ~3 år – blockerar skalning till fler kommuner | 🔴 Hög | 🔴 Hög | Eskalera; utred alternativt handläggningsspår | Marcus Matteby |
| R-06 | Diwise-förvaltning i vakuum – kritiska datapunkter kan sluta fungera innan förvaltningsgrupp är på plats (Q4 2026) | 🔴 Hög | 🔴 Hög | Utreda alternativ förvaltning övergångsperiod; rekrytering PO pågår (Jari) | Marcus Matteby |
| R-07 | Intern process för administrationstung – utvecklingstakten otillräcklig | 🔴 Hög | 🔴 Hög | Agil planering frikopplad från kvartalscykel; Jari + Jens sätter upp egna testmiljöer | Malin Lampa / Jari / Jens |
| R-08 | Förvaltningsmodell saknas – externt förvaltande kräver finansieringsmodell | 🟡 Medel | 🔴 Hög | Utreda extern förvaltning + finansieringsmodell | Marcus Matteby |

---

## 8. BESLUTSPUNKTER

| DB-# | Beslutsfråga | Underlag | Beslutsfattare | Beslut |
|------|-------------|---------|----------------|--------|
| DB-1 | Godkännande av use case-inriktning: UC-2.15 Urbana träd/krontäckning och UC-2.5 Urbana värmeöar som primära use cases för Spiral 1 | SLU-möte 2026-06-11 | Styrgruppen | **Godkänt** |
| DB-2 | Uppdrag till projektledningen: utreda formell samverkan med Movium/SLU + initiering av kunskapsgrupp för satellitdata | Behovsworkshop 2026-06-04 | Styrgruppen | **Godkänt – samverkan med SLU ska fördjupas** |
| DB-3 | Uppföljning: utökning av styrgruppen till miljökontoret (avvaktar utsedd representant) | Beslut 2026-06-01 | Styrgruppen | **Avvaktar** || DB-4 | Agil utväcklingsstrategi frikopplad från intern kvartalscykel – Jari och Jens sätter upp egna testmiljöer | Kvartalsplanering Q3 2026 | Styrgruppen | **Godkänt** |
| DB-5 | Utreda alternativ förvaltning av Diwise under övergångsperioden (t.o.m. förvaltningsgrupp på plats Q4 2026) | Kvartalsplanering Q3 2026 | Styrgruppen | **Godkänt – utredning startas** |
| DB-6 | Namnfråga: enhetlig beteckning för programområdet behöver fastställas | Diskussion styrgruppen 2026-06-15 | Styrgruppen | **Bordlagd – återkomms till** |
---

## 9. NÄSTA PERIOD & NÄSTA MÖTE

**Nästa styrgruppsmöte:** [Datum att fastställa – förslag: 29 juni 2026]

### Åtgärdspunkter från detta möte

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| Å1 | Invänta att miljökontoret utser representant och återkommer till styrgruppen | Miljökontoret (passiv bevakning hos projektledning) | Löpande |
| Å2 | Slutföra use case-spec UC-2.15 och UC-2.5 | Malin Lampa / SLU | [Datum] |
| Å3 | Utreda formell samverkan med Movium/SLU | Malin Lampa | [Datum] |
| Å4 | Förbereda Spiral 1-kickoff: team, backlog, miljö | Malin Lampa | 2026-07-01 |
| Å5 | Skriva beslutsunderlag om Diwise-förvaltning till Mikael | Jens | [Datum] |
| Å6 | Sätta upp separata testmiljöer för projektet (agil utveckling, frikopplat från intern kvartalscykel) | Jari / Jens | [Datum] |
| Å7 | Utreda alternativ förvaltning av Diwise under övergångsperioden | Malin Lampa / Marcus Matteby | 2026-07-15 |
| Å8 | Driva rekryteringsprocess för intern produktägare Diwise | Jari | Löpande |
| Å9 | Utreda finansieringsmodell för extern förvaltning av lösningarna | Marcus Matteby | [Datum] |
| Å10 | Fastställa enhetlig programbeteckning | Styrgruppen / Malin Lampa | Nästa styrgruppsmöte |

---

*Protokollet justeras av mötesledaren och distribueras inom [X] arbetsdagar.*
