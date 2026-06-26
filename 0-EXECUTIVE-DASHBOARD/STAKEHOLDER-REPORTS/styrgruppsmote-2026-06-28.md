# Mötesprotokoll – Styrgruppsmöte RECON

**Datum:** 28 juni 2026
**Typ:** Styrgruppsmöte
**Plats/Format:** [Fysiskt / Digitalt / Hybrid]
**Mötestid:** [HH:MM – HH:MM]
**Mötesledare:** Marcus Matteby (Sundsvalls kommun, CIO)
**Protokollförare:** [Namn]
**Nästa styrgruppsmöte:** [Datum att fastställa – förslag: aug 2026 efter Spiral 1-kickoff]

**Deltagare:**
| Namn | Roll | Org |
|------|------|-----|
| Marcus Matteby | Styrgruppordförande | Sundsvalls kommun |
| Malin Lampa | Projektledare | Techseed |
| Lena [Efternamn] | [Roll] | [Org] |
| Andreaz [Efternamn] | [Roll] | [Org] |
| Jens Albonuis | [Roll] | Sundsvalls kommun |
| Petronella [Efternamn] | [Roll] | [Org] |
| Jari [Efternamn] | [Roll] | Sundsvalls kommun |
| Björn Laurell | Utvecklare | Techseed |

**Ej närvarande / aviserade förhinder:**
- [Namn, roll, org]

---

## AGENDA

| # | Punkt | Typ | Tid |
|---|-------|-----|-----|
| 1 | Mötets öppnande & genomgång av agenda | Info | 5 min |
| 2 | Föregående protokoll (2026-06-15) | Beslut | 5 min |
| 3 | **Lägesuppdatering – Pre-Spiral 1 slutrapport** (status 28 juni) | Info | 10 min |
| 4 | **Utvecklingsteam – formering och bemanning** (Sprint 1 · context broker-utredning) | **Beslut** | 20 min |
| 5 | **Context broker-utredning – resultat och rekommendation** (underlag från utvecklingsmöte 26 juni) | Info/Beslut | 15 min |
| 6 | **Spiral 1-kickoff** – förutsättningar, backlog och tidplan | Beslut | 10 min |
| 7 | Risker och beroenden – uppföljning eskalerade risker | Info | 5 min |
| 8 | Förslag till beslut | Beslut | 5 min |
| 9 | Nästa period & nästa möte | Info | 5 min |
| — | **Totalt** | | **~80 min** |

---

## OM PROJEKTET (kontext)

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
| Pre-S1 | Behovsfördjupning & Teknisk utredning | Apr–Jun 2026 | 🟡 Avslutas |
| S1 | Min. samverkan | Jul–Sep 2026 | ⚪ Kickoff planeras |
| S2 | Realtid & styrning | Okt–Dec 2026 | Planerad |
| S3 | AI & automation | Jan–Jun 2027 | Planerad |
| S4 | Federerad intelligens | Jul–Dec 2027 | Planerad |

---

## 1. Mötets öppnande

Styrgruppordförande Marcus Matteby öppnade mötet och konstaterade att
[beslutsförhet / ej beslutsför – ange skäl].

---

## 2. Föregående protokoll (2026-06-15)

### Uppföljning av beslut och åtgärdspunkter från 2026-06-15

| Beslut/Åtgärd | Ansvarig | Status |
|---------------|----------|--------|
| **DB-1** – UC-2.15 och UC-2.5 godkända som primära use cases Spiral 1 | Malin Lampa | ✅ Genomfört |
| **DB-2** – Uppdrag att utreda formell samverkan Movium/SLU + kunskapsgrupp | Malin Lampa | 🟡 Pågår |
| **DB-3** – Utökning styrgruppen till miljökontoret (avvaktar representant) | Miljökontoret | 🟡 Avvaktar |
| **DB-4** – Agil utvecklingsstrategi frikopplad från intern kvartalscykel | Jari / Jens | 🟡 Pågår – testmiljöer sätts upp |
| **DB-5** – Utreda alternativ förvaltning Diwise övergångsperiod | Marcus Matteby | 🟡 Pågår |
| **DB-6** – Namnfråga bordlagd | Styrgruppen | ⚪ Bordlagd |
| **Å1** – Invänta miljökontorets representant | Miljökontoret | 🟡 Pågår |

Protokoll från 2026-06-15 godkändes utan anmärkningar / med följande kommentarer:
- [Kommentar]

---

## 3. LÄGESUPPDATERING – PRE-SPIRAL 1 SLUTRAPPORT

**Presenterat av:** Malin Lampa

### 3.1 Övergripande RAG-status (28 juni 2026)

| Dimension | Status | Kommentar |
|-----------|--------|-----------|
| **Tidplan** | 🟢 Grön | Pre-Spiral 1 avslutas; Spiral 1-kickoff planeras till juli 2026 |
| **Budget** | 🟢 Grön | Inom ram |
| **Scope** | 🟢 Grön | UC-2.15 och UC-2.5 specifikationer klara; beslut om context broker-val föreligger |
| **Kvalitet** | 🟡 Gul | Context broker-utredning klar; datakontrakt under utformning |
| **Bemanning** | 🟡 Gul | Björn Laurell aktiv; **Spiral 1-teamet behöver formellt fastslås av styrgruppen** |

### 3.2 Utfört sedan föregående möte (16 juni → 28 juni 2026)

| Leverabel | Ansvarig | Status |
|-----------|----------|--------|
| Use case-spec UC-2.15 Urbana träd/krontäckning | Malin Lampa / SLU | ✅ |
| Use case-spec UC-2.5 Urbana värmeöar | Malin Lampa | ✅ |
| Context broker-utredning Sprint 1 (Björn Laurell) | Björn Laurell | ✅ (se punkt 5) |
| Testmiljöer Jari + Jens | Jari / Jens | 🟡 Pågår |
| Spiral 1-backlog (utkast) | Malin Lampa | 🟡 |

### 3.3 Pre-Spiral 1 – samlad leverans

Pre-Spiral 1 har producerat det kunskaps- och beslutsunderlag som krävs för Spiral 1:

- ✅ **Behovsfördjupning** – 4 workshops + bilaterala möten (SLU, Movium, verksamhet)
- ✅ **Use case-specificering** – UC-2.15 och UC-2.5 specade mot Spiral 1
- ✅ **Teknisk utredning** – Context broker-utredning (Orion-LD / Diwise), datakontrakt, token exchange
- ✅ **Samverkan** – SLU, Movium, Sakarta, BruhnBruhn, Rymdstyrelsen
- 🟡 **Arkitekturunderlag** – klart; komplettering vid Spiral 1-kickoff

---

## 4. UTVECKLINGSTEAM – FORMERING OCH BEMANNING

**Bakgrund:**

Risk R-01 från 2026-06-15 identifierade att Spiral 1-teamet / utvecklingsteamet ej var
fullt tillsatt inför kickoff. Björn Laurell påbörjade sin roll 2026-06-15 och har genomfört
en första sprint med fokus på context broker-utredningen.

**Föreslagen teamsammansättning för Spiral 1:**

| Roll | Person | Org | Status |
|------|--------|-----|--------|
| Projektledare | Malin Lampa | Techseed | ✅ Aktiv |
| Arkitekt | [Namn] | [Org] | 🟡 Bekräfta |
| Utvecklare / Tech Lead | Björn Laurell | Techseed | ✅ Aktiv sedan 15 juni |
| Kommunal IT (testmiljö) | Jari [Efternamn] | Sundsvalls kommun | 🟡 Aktiv (testmiljö) |
| Kommunal IT (testmiljö) | Jens Albonuis | Sundsvalls kommun | 🟡 Aktiv (testmiljö) |
| Domänexpert (SLU) | Harald Klein / Hanna Fors | SLU | 🟡 Samverkan bekräftad |
| Domänexpert (BruhnBruhn) | [Namn] | BruhnBruhn | 🟡 Bekräfta |

**Styrgruppens uppdrag:**

Styrgruppen behöver fatta beslut om att:
1. **Formellt godkänna teamkonstellationen** för Spiral 1
2. **Bekräfta att Sprint 1 påbörjas** med context broker-utredningen som grund
3. **Ge projektledningen mandat** att hantera löpande teamjusteringar inom godkänd budget

**Diskussion:**
- Är teamet tillräckligt bemannat för att påbörja Spiral 1?
- Finns det kompetens- eller resursgap som behöver adresseras omedelbart?
- Hur hanteras eventuella tillkommande resursbehov under Spiral 1?

---

## 5. CONTEXT BROKER-UTREDNING – RESULTAT OCH REKOMMENDATION

**Underlag:** Utvecklingsmöte 2026-06-26 (Björn Laurell, Jens Albonuis)

**Bakgrund:**

Björn Laurell genomförde under sin första sprint (15–26 juni) en utredning av de två befintliga
context broker-lösningarna i Orion-plattformen. Syftet var att:
- Kartlägga de befintliga broker-lösningarnas förmågor och begränsningar
- Ta fram underlag för val av context broker-arkitektur i Spiral 1
- Ge ett förslag på hur det första lilla datakontraktet ska utvecklas

**Utredade lösningar:**

| Lösning | Beskrivning | Begränsningar |
|---------|-------------|---------------|
| **Orion-LD** | FIWARE context broker, NGSI-LD-standard | [Björn dokumenterar] |
| **Diwise** | Befintlig kommunal IoT-plattform | [Se risk R-06 – förvaltningsproblematik] |

**Insikter från Sprint 1 (26 juni):**
- [Björn presenterar utfall från sprint 1]
- Förvaltningsproblematiken kring Diwise (se R-06) påverkar bedömningen av lösningarna
- Jari och Jens testmiljöer ger möjlighet att validera tekniska val i isolerad miljö

**Rekommendation:**
- [Björn Laurells rekommendation presenteras för styrgruppen]

**Beslutsfråga:** Godkänner styrgruppen rekommenderad context broker-strategi som grund
för Sprint 1-implementering?

---

## 6. SPIRAL 1-KICKOFF – FÖRUTSÄTTNINGAR OCH TIDPLAN

**Bakgrund:**

Med Pre-Spiral 1 avslutad och context broker-utredningen klar är projektet redo att ta det
formella beslutet om Spiral 1-kickoff.

### Spiral 1 – Minimal samverkan (Jul–Sep 2026)

**Mål:** Leverera en fungerande minimal integration som möjliggör att satellitdata kan flöda
in i kommunens system via en definierad context broker och ett första datakontrakt.

**Sprint 1 – Context broker-utveckling (Jul 2026):**

Sprint 1 tar vid direkt efter utredningsfasen och bygger på Björn Laurells rekommendation:

| Uppgift | Beskrivning | Ansvarig |
|---------|-------------|----------|
| Context broker-implementation | Sätta upp vald broker-lösning i testmiljö | Björn Laurell / Jari / Jens |
| Datakontrakt v0.1 | Första lilla datakontraktet för UC-2.15 eller UC-2.5 | Björn Laurell |
| Validering mot use case | Verifiera att broker klarar UC-2.15-kraven | Malin Lampa / Björn |
| Dokumentation | Teknisk specifikation och arkitekturunderlag | Björn Laurell |

**Förutsättningar för kickoff:**

| Förutsättning | Status |
|---------------|--------|
| Use case-specifikationer klara (UC-2.15 · UC-2.5) | ✅ |
| Context broker-utredning klar | ✅ |
| Testmiljöer (Jari + Jens) | 🟡 Under etablering |
| Teamet formellt beslutat av styrgruppen | ⚪ **Beslut idag** |
| Spiral 1-backlog godkänd | ⚪ **Beslut idag** |

**Föreslagen kickoff-period:** Vecka 27–28 (juni/juli 2026)

---

## 7. RISKER OCH BEROENDEN – UPPFÖLJNING

| Risk-ID | Risk | Status | Kommentar |
|---------|------|--------|-----------|
| R-01 | Spiral 1-team / utvecklingsteam ej fullt tillsatt | 🟡 → **Beslut idag** | Adresseras under punkt 4 |
| R-02 | Datafragmentering fördröjer use case-leverans | 🟡 Medel | Adresseras i UC-2.15-scope och Sprint 1 |
| R-03 | Copernicus-latens räcker ej för operativt värde | 🟢 Låg | Utreds i Spiral 1 |
| R-04 | Inlåsning i proprietära gränssnitt | 🟡 Medel | Adresseras i context broker-val |
| R-05 | GIS-karta bortprioriterad ~3 år – blockerar skalning | 🔴 Hög | Eskalering kvarstår; Marcus Matteby driver |
| R-06 | Diwise-förvaltning i vakuum – kritiska datapunkter i risk | 🔴 Hög | PO-rekrytering pågår (Jari); Jens tar fram beslutsunderlag till Mikael |
| R-07 | Intern process för administrativ – otillräcklig utvecklingstakt | 🟡 Minskad | Agil planering frikopplad; testmiljöer under etablering |
| R-08 | Förvaltningsmodell saknas – extern förvaltning kräver finansieringsmodell | 🟡 Medel | Marcus Matteby primär ägare |

---

## 8. BESLUTSPUNKTER

| DB-# | Beslutsfråga | Underlag | Beslutsfattare | Beslut |
|------|-------------|---------|----------------|--------|
| DB-1 | **Formellt godkännande av Spiral 1-teamet** – sammansättning enligt punkt 4, med Björn Laurell som tech lead och Jari/Jens som kommunala IT-resurser | Punkt 4 | Styrgruppen | |
| DB-2 | **Bekräftelse att Sprint 1 påbörjas** – context broker-implementation och datakontrakt v0.1 som primär leverans | Punkt 5 + 6 | Styrgruppen | |
| DB-3 | **Godkännande av context broker-rekommendation** från Björn Laurells utredning som grund för Sprint 1 | Punkt 5 | Styrgruppen | |
| DB-4 | **Spiral 1-kickoff** – formellt beslut om att Spiral 1 påbörjas, med kickoff vecka 27–28 | Punkt 6 | Styrgruppen | |
| DB-5 | Uppföljning Diwise-förvaltning: godkänner styrgruppen att Jens tar fram beslutsunderlag till Mikael? | Punkt 7 / R-06 | Styrgruppen | |
| DB-6 | Namnfråga (bordlagd 2026-06-15): fastställa enhetlig beteckning för programområdet | Löpande | Styrgruppen | |

---

## 9. NÄSTA PERIOD & NÄSTA MÖTE

**Nästa styrgruppsmöte:** [Datum att fastställa – förslag: aug 2026 efter Sprint 1-leverans]

### Åtgärdspunkter från detta möte

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| Å1 | Invänta att miljökontoret utser representant | Miljökontoret (passiv bevakning) | Löpande |
| Å2 | Spiral 1-kickoff genomförs med beslutat team | Malin Lampa | V. 27–28 |
| Å3 | Sprint 1 påbörjas: context broker-implementation + datakontrakt v0.1 | Björn Laurell | Jul 2026 |
| Å4 | Testmiljöer driftsätts | Jari / Jens | Jul 2026 |
| Å5 | Beslutsunderlag Diwise-förvaltning till Mikael | Jens Albonuis | [Datum] |
| Å6 | Utred formell samverkan Movium/SLU + kunskapsgrupp | Malin Lampa | Aug 2026 |
| Å7 | GIS-karta eskalering: utred alternativt handläggningsspår | Marcus Matteby | [Datum] |

---

*Protokollet justeras av: [Namn] och [Namn]*
*Justerat datum: [Datum]*
