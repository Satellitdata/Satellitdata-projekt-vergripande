# RECON – Projektorganisation

**Projekt:** RECON – Resilient miljö- och samhällsobservationsnod  
**Finansiär:** Rymdstyrelsen  
**Projektperiod:** 2026-01-01 – 2027-12-31  
**Version:** 1.0 | **Datum:** 2026-03-05

---

## Organisationsstruktur

```
┌─────────────────────────────────────────────────────┐
│                    STYRGRUPP                        │
│                 Markus Matteby Ordförande
└─────────────────────┬───────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────┐
│              PROJEKTLEDNING                  
│     Malin Lampa, Innovationledare Smarta samhället                │
└──────────┬──────────────────────┬───────────────────┘
           │                      │
┌──────────▼──────────┐  ┌────────▼────────────────────┐
│  BEHOVSÄGARE &      │  │  TEKNISKT UTVECKLINGSTEAM   │
│  VERKSAMHET (AP2/5) │  │  (AP3 / AP4)                │
│  Lena Hugosson      │  │  Teknisk projektledare       │
│  Elin Rapp          │  │  BruhnBruhn Innovation       │
│  Madeleine Blom     │  │  GIS-, AI-, fullstack-,      │
│  Anders Erlandson   │  │  UX-, integrationsdev.       │
│  Anna Kårén         │  │  Jonny Blästa (GIS)          │
└─────────────────────┘  └─────────────────────────────┘
```

---

## Styrgrupp

Styrgruppen har det övergripande mandatet för projektet – strategi, budget, risker och beslut som påverkar scope eller tidsplan.

| Roll | Person | Organisation |
|---|---|---|
| **Ordförande** | Markus Matteby | Sundsvalls kommun (CIO) |
| Projektansvarig / Innovationsledare | Malin Lampa | Techseed |
| AI-strateg / Produktägare AI | Jari Koponen | Sundsvalls kommun |
| GIS-strateg / Produktägare GIS | Petronella Enström | Sundsvalls kommun |
| IT-arkitekt / Produktägare IoT | Jena Albonius | Sakarta AB |
| Finansiärskontakt (Rymdstyrelsen) | Ernesto Gutiérrez · Iris Lee Thompson | Rymdstyrelsen |
| Representant Ånge kommun | TBD | Ånge kommun |

### Styrgruppsmöten

| Parameter | Värde |
|---|---|
| **Frekvens** | Varannan vecka |
| **Längd** | 45 minuter |
| **Format** | Digitalt (Teams/Meet) – fysiskt vid behov |
| **Dag** | Måndag eftermiddag
| **Kallelse** | Återkommande i kalendern |
| **Protokoll** | Endast minsta nödvändig nivå|

#### Fast agenda (45 min)

| Tid | Punkt | Ansvarig |
|---|---|---|
| 00:00–00:05 | Föregående protokoll – godkännande och öppna åtgärder | Ordförande |
| 00:05–00:15 | Statusrapport: framdrift per arbetspaket (AP1–AP5) | Projektledare |
| 00:15–00:25 | Risker, avvikelser och beslutspunkter | Projektledare |
| 00:25–00:40 | Diskussion / strategiska frågor | Alla |
| 00:40–00:45 | Beslut, åtgärdspunkter och nästa möte | Ordförande |

#### Beslutsmandat

- Ändringar i projektets scope → **styrgruppsbeslut krävs**
- Budgetomfördelning inom arbetspaket >100 tkr → **styrgruppsbeslut krävs**
- Val av satellit-/dataleverantör → **styrgruppsgodkännande**
- Tekniska beslut inom budget och plan → **projektledaren beslutar**

---

## Projektledning (AP1)

Projektledningen ansvarar för daglig koordinering, planering, uppföljning och rapportering.

| Roll | Person | Organisation |
|---|---|---|
| **Projektledare** | Malin Lampa | Techseed |
| Kommunikatör | Josefin Hagström | Sundsvalls kommun |


---

## Behovsägare och verksamhet (AP2 / AP5)

Behovsägarna definierar krav, deltar i testfall och validerar leveranser.

| Roll | Person | Fokusområde |
|---|---|---|
| Förvaltningschef / systemägare geodata | Lena Hugosson | Kart- och geodata, NGP |
| Verksamhetsutvecklare | Elin Rapp | Projektportal, ärendehantering |
| Behovsägare drift och underhåll | Madeleine Blom | Gata och park |
| Friluftsstrateg | Anders Erlandson | Frilufts- och rekreationsområden |
| GIS-strateg | Anna Kårén | GIS-utveckling och användarstöd |
| Miljöinspektörer (testfall 1) | TBD | Miljötillsyn, dumpning |
| Driftpersonal (testfall 2) | TBD | Vegetation, vägar |

---

## Tekniskt utvecklingsteam (AP3 / AP4)

| Roll | Person/Org | Ansvar |
|---|---|---|
| Teknisk projektledare | TBD | Leder teamet, roadmap, sprintplanering |
| Fjärranalys / Space-expertis | BruhnBruhn Innovation | AI-modeller, infrastruktur, fjärranalys |
| IT-arkitekt | Jena Albonius, Sakarta AB | Tekniska val, lösningsdesign |
| GIS-utvecklare | Jonny Blästa, Sundsvalls kommun | GIS-lösningar, kartgränssnitt |
| AI-utvecklare | AI team | Träning och driftsättning av AI-modeller |
| Satellitdataanalytiker |  Bruhn Bruhn Innovation | Val och tolkning av data |
| UX-designer | TBD (upphandlas) /  VEM? | Gränssnitt för drift- och tillsynspersonal |
| Fullstack-utvecklare | TBD (upphandlas ) /  Techseed| Integrationer och applikationsutveckling |
| Systemintegration | TBD (upphandlas) / Techseed | Koppling mot befintliga kommunala system |

---

## Mötes- och kommunikationsstruktur

| Forum | Frekvens | Längd | Deltagare | Syfte |
|---|---|---|---|---|
| **Styrgruppsmöte** | Varannan vecka | 45 min | Styrgrupp | Beslut, status, risker |
| **Projektmöte (hela teamet)** | Månadsvis | 60 min | Alla | Framdrift, samordning, tvärfrågor |
| **Tekniskt standup** | Veckovis | 30 min | Teknikteamet | Sprint-uppföljning, blockers |
| **Verksamhetsmöte** | Varannan vecka | 45 min | Behovsägare + projektledare | Krav, testfall, återkoppling |
| **Styrgrupp extra** | Vid behov | 30 min | Styrgrupp | Akuta beslut |

---

## Rapportering till Rymdstyrelsen

| Rapport | Tidpunkt | Ansvarig |
|---|---|---|
| Lägesrapport nr 1 | Jun 2026 (halvår) | Projektledare |
| Lägesrapport nr 2 | Dec 2026 | Projektledare |
| Lägesrapport nr 3 | Jun 2027 | Projektledare |
| Slutrapport | Dec 2027 | Projektledare + Styrgrupp |

---

## Onboarding – checklista för nya projektmedlemmar

- [ ] Tillgång till projektets samarbetsyta (Teams/SharePoint)
- [ ] Introduktion till RECON-projektbeskrivning och strategisk vision
- [ ] Inbjudan till relevanta återkommande möten
- [ ] Rollbeskrivning och förväntad tidsinsats bekräftad
- [ ] Namngiven kontaktperson i projektledningen

---

## Beslutslogg

| # | Datum | Beslut | Beslutsfattare |
|---|---|---|---|
| 001 | 2026-03-05 | Projektet etablerat, organisation under uppbyggnad | Styrgrupp |
