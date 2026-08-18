# Mötesprotokoll – Styrgruppsmöte RECON

**Datum:** 10 augusti 2026
**Typ:** Styrgruppsmöte – extra beslutssammanträde
**Plats/Format:** [Fysiskt / Digitalt / Hybrid]
**Mötestid:** [HH:MM – HH:MM]
**Mötesledare:** Markus Matteby (Sundsvalls kommun, CIO)
**Protokollförare:** [Namn]
**Nästa styrgruppsmöte:** [Datum att fastställa]

**Deltagare:**
| Namn | Roll | Org |
|------|------|-----|
| Markus Matteby | Styrgruppordförande | Sundsvalls kommun |
| Malin Lampa | Projektledare | Techseed |
| Andreaz Strömgren | [Roll] | [Org] |
| Jari Koponen | AI-strateg / Produktägare AI | Sundsvalls kommun |
| Petronella Enström | GIS-strateg / Produktägare GIS | Sundsvalls kommun |
| Jena Albonius | IT-arkitekt / Produktägare IoT | Sakarta AB |
| Björn Laurell | Utvecklare | Techseed |

**Ej närvarande / aviserade förhinder:**
- [Namn, roll, org]

---

## AGENDA

| # | Punkt | Typ | Tid |
|---|-------|-----|-----|
| 1 | Mötets öppnande & bakgrund till extra sammanträde | Info | 5 min |
| 2 | **Förlorad TNC-finansiering – konsekvenser och handlingsalternativ** | Info + Beslut | 20 min |
| 3 | **Scopejustering – stryk masshantering som use case** | Beslut | 15 min |
| 4 | **Återgång till kärnsyfte – tekniska förmågor för avveckling av ISY Road** | Diskussion + Beslut | 25 min |
| 5 | **Finansieringsalternativ – internfinansiering som förstahandsalternativ** | Beslut | 20 min |
| 6 | Reviderad projektplan och scope | Info | 10 min |
| 7 | Beslutspunkter och åtgärder | Beslut | 10 min |
| — | **Totalt** | | **~105 min** |

---

## BAKGRUND TILL EXTRA SAMMANTRÄDE

Projektet har under sommaren fått besked om att TNC-finansiering inte beviljas/faller bort.
Detta förändrar projektets finansiella förutsättningar och kräver ett omedelbart strategiskt
beslut om projektets inriktning och finansieringsbas inför höstens arbete.

Styrgruppen sammankallas för att:
1. Ta ställning till de ekonomiska konsekvenserna
2. Justera scope i linje med tillgängliga resurser
3. Besluta om finansieringsmodell för fortsatt arbete

---

## 1. Mötets öppnande

Styrgruppordförande Markus Matteby öppnade mötet och redogjorde för bakgrunden till det
extra sammanträdet.

---

## 2. FÖRLORAD TNC-FINANSIERING

**Presenterat av:** Malin Lampa

### 2.1 Situationsbeskrivning

| Parameter | Ursprungsplan | Nuläge |
|-----------|--------------|--------|
| TNC-finansiering | Beviljad / förväntad | ❌ Faller bort |
| Rymdstyrelse-finansiering | Aktiv | ✅ Oförändrad |
| Kommunal medfinansiering | Enligt plan | 🟡 Ses över |
| Budgetpåverkan | – | [Belopp och period] |

### 2.2 Konsekvensanalys

- **Scope-påverkan:** Vilka delar av projektet är direkt beroende av TNC-finansiering?
- **Tidplanspåverkan:** Påverkar bortfallet milstolpar eller leveransdatum?
- **Teampåverkan:** Finns resursberoenden som behöver hanteras omedelbart?

### 2.3 Diskussion

- [Öppna frågor och synpunkter från styrgruppen]

---

## 3. SCOPEJUSTERING – STRYK MASSHANTERING

**Bakgrund:**

Use case *masshantering* (bulkdatahantering av stora satellitdatavolymer) identifierades
under behovsarbetet men bedömdes aldrig som ett primärt use case. Med förändrade
finansiella förutsättningar föreslås att detta use case formellt stryks ur Spiral 1-scope.

**Motiv:**
- Masshantering är en teknisk förmåga snarare än ett verksamhetsbehov i sig
- Resurser frigörs för kärnanvändningsfallen
- Scope-minskningen minskar teknisk komplexitet och leveransrisk

**Beslutsfråga:** Godkänner styrgruppen att masshantering stryks som use case?

**Diskussion:**
- [Synpunkter och eventuella reservationer]

---

## 4. ÅTERGÅNG TILL KÄRNSYFTE – TEKNISKA FÖRMÅGOR FÖR AVVECKLING AV ISY ROAD

**Bakgrund:**

ISY Road är ett väghållningssystem som Sundsvalls kommun idag använder för drift och
underhåll av vägnät. Systemet är kopplat till kommunens interna processer men bedöms
vara föremål för avveckling på sikt. RECON har möjlighet att bidra till denna avveckling
genom att leverera de tekniska förmågor som ISY Road idag tillhandahåller – men via
satellitbaserad datainsamling och en öppen, interoperabel arkitektur.

**Kärnsyftet reformuleras:**

> *RECON levererar de tekniska förmågor som krävs för att Sundsvalls kommun ska kunna
> avveckla ISY Road och ersätta dess funktion med satellitbaserade, öppna lösningar –
> utan inlåsning i proprietära system.*

**Förmågor som ISY Road täcker idag (inventering):**

| Förmåga | ISY Road idag | RECON-ersättning | Prioritet |
|---------|--------------|-------------------|-----------|
| Vägytestatus och konditionsbedömning | ✅ | Satellit + förändringsdetektion | Hög |
| Drift- och underhållsplanering | ✅ | Datadriven prioritering via satellitanalys | Hög |
| Inventering av väginfrastruktur | ✅ | Automatiserad detektion | Medium |
| Rapportering och uppföljning | ✅ | Öppna datakontrakt mot kommunens system | Hög |
| [Övriga förmågor att inventera] | | | |

**Fördelar med denna inriktning:**
- Tydlig intern beställare och verksamhetsnytta
- Avvecklingen av ISY Road genererar en intern kostnadsreduktion som kan motivera investering
- Stärker projektets argument för internfinansiering (se punkt 5)
- Fokuserar scope mot en konkret systemleverans snarare än ett explorativt pilotprojekt

**Öppna frågor:**
- Vilken tidhorisont för avveckling av ISY Road är realistisk?
- Vilka delar av ISY Road-förmågorna ska RECON prioritera i Spiral 1?
- Hur samordnas arbetet med befintliga ISY Road-förvaltare?

**Diskussion:**
- [Synpunkter från styrgruppen]

---

## 5. FINANSIERINGSALTERNATIV – INTERNFINANSIERING

**Presenterat av:** Malin Lampa / Markus Matteby

### 5.1 Alternativ

| Alternativ | Beskrivning | Fördelar | Risker |
|------------|-------------|----------|--------|
| **A. Internfinansiering** | Sundsvalls och/eller Ånge kommun finansierar fortsättningen via drifts-/förvaltningsbudget | Snabb beslutsgång, tydlig ägarskap, kopplar till ISY Road-avveckling | Kräver internt budgetbeslut |
| **B. Kompletterande extern ansökan** | Ny ansökan till annan finansiär (Vinnova, Tillväxtverket, SKR) | Bevarar ursprunglig finansieringsmodell | Lång ledtid, osäkert utfall |
| **C. Kombinationsmodell** | Internfinansiering som bas + riktad extern ansökan | Balanserad riskprofil | Kräver mer planering |

### 5.2 Internfinansieringsmodell (Alternativ A)

**Motiv:** Avvecklingen av ISY Road genererar en faktisk kostnadsbesparing för kommunen.
RECONs leverans kan budgeteras mot den besparingen – vilket gör projektet självbärande
ur kommunens perspektiv.

**Förutsättningar för internfinansiering:**
- Formellt beslut om ISY Road-avveckling (eller avvecklingsplan)
- Budget för RECON-leveransen allokeras från IT/Drift-budget
- Tydlig kostnads-/nyttokalkyl tas fram

**Beslutsfråga:** Ger styrgruppen projektledningen uppdrag att utreda och ta fram underlag
för internfinansieringsmodell, med Alternativ A som förstahandsalternativ?

**Diskussion:**
- [Synpunkter och eventuella reservationer]

---

## 6. REVIDERAD PROJEKTPLAN

**Föreslagen reviderad inriktning:**

| Parameter | Ursprung | Reviderat förslag |
|-----------|----------|-------------------|
| **Primärt kärnsyfte** | Satellitdata som kommunal förmåga | Tekniska förmågor för avveckling av ISY Road |
| **Borttaget scope** | Masshantering | Struket |
| **Finansiering** | TNC + Rymdstyrelsen | Rymdstyrelsen + internfinansiering (utreds) |
| **Spiral 1-fokus** | UC-2.15 + UC-2.5 | UC-2.15 + UC-2.5 + ISY Road-förmågor (inventering) |
| **Nästa steg** | Spiral 1-kickoff aug 2026 | Spiral 1-kickoff aug 2026 + finansieringsutredning |

---

## 7. BESLUTSPUNKTER

| DB-# | Beslutsfråga | Underlag | Beslutsfattare | Beslut |
|------|-------------|---------|----------------|--------|
| DB-1 | **Notera förlorad TNC-finansiering** och ge projektledningen uppdrag att fastställa exakt budgetpåverkan | Punkt 2 | Styrgruppen | |
| DB-2 | **Stryk masshantering** som use case ur Spiral 1-scope | Punkt 3 | Styrgruppen | |
| DB-3 | **Godkänn reviderat kärnsyfte** – tekniska förmågor för avveckling av ISY Road som primär inriktning | Punkt 4 | Styrgruppen | |
| DB-4 | **Uppdrag internfinansieringsutredning** – ta fram kostnads-/nyttokalkyl kopplad till ISY Road-avveckling | Punkt 5 | Styrgruppen | |
| DB-5 | **Godkänn reviderad projektplan** och bekräfta Spiral 1-kickoff 18 augusti 2026 | Punkt 6 | Styrgruppen | |

---

## 8. NÄSTA PERIOD & NÄSTA MÖTE

**Spiral 1-kickoff:** 18 augusti 2026

**Nästa styrgruppsmöte:** [Datum – förslag: september 2026 i samband med halvtidsrapport]

### Åtgärdspunkter

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| Å1 | Fastställ exakt budgetpåverkan av förlorad TNC-finansiering | Malin Lampa | 2026-08-18 |
| Å2 | Inventera ISY Road-förmågor och ta fram kravunderlag | Malin Lampa + [kommunal kontakt] | 2026-09-01 |
| Å3 | Ta fram kostnads-/nyttokalkyl för internfinansieringsmodell | Malin Lampa + Markus Matteby | 2026-09-01 |
| Å4 | Uppdatera projektplan och backlog enligt beslutad scope | Malin Lampa | 2026-08-18 |
| Å5 | Spiral 1-kickoff genomförs med reviderad inriktning | Malin Lampa | 2026-08-18 |
| Å6 | Halvtidsrapport (uppdaterad med reviderad inriktning) | Malin Lampa | 2026-09-01 |

---

*Protokollet justeras av: [Namn] och [Namn]*
*Justerat datum: [Datum]*
