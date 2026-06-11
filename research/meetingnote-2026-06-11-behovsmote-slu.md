# Mötesnotering – Behovsmöte SLU

**Datum:** 2026-06-11
**Typ:** Behovsmöte
**Plats/Format:** [Fysiskt / Digitalt / Hybrid]
**Deltagare:**
- Harald Klein, SLU
- Hanna Fors, SLU
- Cecilia [Efternamn], Sundsvalls kommun
- Malin Lampa, Projektledare (Techseed)

**Syfte:** Behovsfördjupning med SLU – kartläggning av samverkansmöjligheter, datakällor och expertis kopplade till RECON-projektets use cases, med fokus på urbana miljöer.

---

## Dagordning

1. Use case-inriktning – urbana miljöer, trädinventering och krontäckning
2. Datamognad – städer vs. skogsindustrin
3. Nästa steg och öppna frågor

---

## Diskussion

### 1. Use case-inriktning – urbana miljöer

**Bakgrund:**
- RECON-projektet utforskar användning av satellitdata för kommunal verksamhet.

**Diskuterat:**
- Primärt fokus för use case-utveckling läggs på **urbana miljöer**.
- Specifika användningsfall: **trädinventering** och **krontäckning** (canopy cover).
- Dessa är relevanta för exempelvis grönytaplanering, hälsoeffekter och klimatanpassning.

**Beslut / slutsatser:**
- Urbana träd och krontäckning prioriteras som use case-område.

---

### 2. Datamognad – städer vs. skogsindustrin

**Bakgrund:**
- Skogsindustrin har arbetat systematiskt med skogsdata i över 100 år och har etablerade metoder och dataserier.

**Diskuterat:**
- Det saknas motsvarande **historiska data och kontinuerlig datainsamling för urbana miljöer** – städerna ligger långt efter skogsindustrin i datamognad.
- Detta skapar ett gap i möjligheten att följa trädens utveckling, förändring och förlust över tid i stadsmiljö.
- Satellitdata kan fylla delar av detta gap och möjliggöra mer systematisk uppföljning.

**Beslut / slutsatser:**
- Databristen i urbana miljöer identifieras som en central utmaning och drivkraft för use case-arbetet.

---

### 3. Datafragmentering – data finns men är splittrad

**Bakgrund:**
- Kommunen har befintlig data om träd och grönyta, men den är spridd i separata system.

**Diskuterat:**
- **Träd i primärkartan** (geometri/läge), **trädinventering** (attributdata per träd) och **marktäckningsdata** är lagrade separat och saknar länkningar sinsemellan.
- Det finns ingen möjlighet att hämta sammanhållen information om ett träd eller ett område från ett och samma ställe.
- Konsekvens: analyser kräver manuell sammanställning från flera källor, vilket skapar friktion och begränsar löpande uppföljning.

**Beslut / slutsatser:**
- Datafragmentering identifieras som ett strukturellt hinder – ett use case bör adressera hur satellitdata kan komplettera och potentiellt länka samman befintliga datakällor.

---

### 4. Urbana värmeöar – prioritering, spridning och scenariosimulering

**Bakgrund:**
- Urbana värmeöar (UHI) är ett växande problem i stadsmiljö kopplat till klimatförändringar och förtätning.

**Diskuterat:**
- Behovet handlar om att kunna **prioritera insatser** – var är problemen mest akuta och viktiga att åtgärda?
- Värmeöar kan uppträda på **flera nivåer** (stadsdelsnivå, kvartersnivå, specifika platser).
- Frågor om **spridningsvägar**: hur sprids värmeeffekter, och hur kan spridning bromsas?
- Koppling till **investeringar och exploatering**: hur påverkar en ny stadsdel eller förtätning det termiska landskapet?
- Önskemål om att kunna arbeta med **simuleringar och scenarion** – exempelvis: vad blir effekten av en viss åtgärd eller exploatering om 10 år?
- Scenariofunktionen är central för att stödja långsiktig planering och konsekvensanalys.

**Beslut / slutsatser:**
- Urbana värmeöar prioriteras som use case med tre dimensioner: (1) nulägesanalys och prioritering, (2) spridnings- och riskanalys, (3) scenariosimulering för framtida effekter.
- Behov av tidshorisont på ~10 år i scenarioverktyget noteras.

---

### 5. Nivåbaserad trädinventering – riskbaserad fördjupning

**Bakgrund:**
- Manuell trädinventering är resurskrävande och sker i dag på en grundläggande nivå för hela beståndet.

**Diskuterat:**
- Det finns en **första inventering** som täcker trädens yttre egenskaper men inte går in på djupare parametrar (t.ex. strukturell hälsa, riskbedömning).
- Träd med **högre värde** (exv. ålder, ekologiskt värde, kulturhistorisk betydelse) eller **större risk** (trafikpåverkan, fallrisk) inventeras på en **djupare nivå**.
- Riskfokus är brett och inkluderar flera parametrar:
  - **Ålder** – äldre träd har generellt högre risk men också högre ekologiskt värde
  - **Artsammansättning** – vissa arter är mer känsliga för sjukdomar, torka eller skadeinsekter
  - **Panorering** (kronans utbredning och balans) – indikator på strukturell stabilitet
  - Ytterligare parametrar kan tillkomma beroende på fördjupningsnivå
- Det finns en **standard för trädinventeringsparametrar** – parametrarna som används är inte godtyckliga utan definierade enligt etablerad praxis. Standarden bör identifieras och refereras i use case-specifikationen.

---

### 6. Förvaltning och strukturmål – det gröna stadslandskapet

**Bakgrund:**
- Kommunen förvaltar ett stort antal träd och grönytastrukturer, vilket ställer krav på prioritering och långsiktig strategi.

**Diskuterat:**
- Grundfrågan: **hur ska man förvalta när man har för många träd** och begränsade resurser?
- Kopplat till det: **hur ska det gröna i staden se ut** för att leverera många värden – biologisk mångfald, klimatreglering, rekreation – oavsett om det är stadsnära natur eller urban grönstruktur?
- SLU lyfter behovet av en **litteraturstudie** för att definiera vad forskningen säger om optimal trädstruktur för biologisk mångfald i urbana miljöer.
- Nyckelfaktorer enligt diskussionen:
  - **Inhemska trädarter** prioriteras för biologisk mångfald
  - **Åldersvariation** – ett bestånd med träd i olika åldrar ger fler ekologiska nischer
  - **Trädsammansättning** – artblandning minskar sårbarhet mot sjukdomar och klimatstress
- Behov av **långsiktiga miljöövervakningsprogram** – kontinuerlig uppföljning av hur det gröna stadslandskapet förändras över tid, med definierade mål.

**Beslut / slutsatser:**
- SLU kan bidra med kunskapsunderlag kring strukturmål för urban grönstruktur.
- Litteraturstudie identifieras som ett möjligt deluppdrag/underlag för use case-specifikationen.
- Miljöövervakningsprogrammet kopplar starkt till RECON:s ambition om löpande satellitbaserad uppföljning.

---

### 7. Fjärranalys vs. fältinventering – vad kan man se från satellit?

**Bakgrund:**
- Inte all information om urban grönstruktur kan hämtas via satellit – en central fråga är var gränsen går.

**Diskuterat:**
- **Vad kan övervakas via fjärranalys (satellit/flygbild)?**
  - Krontäckning och krontäckningsförändringar över tid
  - Vegetationsindex (t.ex. NDVI) som proxy för vitalitet och stressnivå
  - Marktäckningsklassificering (hårdgjord yta, gräs, trädkrona, vatten)
  - Temperaturmönster och värmeöar (termiska sensorer)
  - Strukturella förändringar på beståndsnivå (avverkning, nyplantering, storm)

- **Vad kräver fältinventering?**
  - Artbestämning (i de flesta fall)
  - Ålder och stamdiameter (DBH)
  - Strukturell hälsa och risknivå på individnivå
  - Marknära flora och biologisk mångfald under kronskiktet
  - Detaljerade skade- och sjukdomsbedömningar

**Beslut / slutsatser:**
- Fjärranalys fungerar bäst som **screeningverktyg på bestånds- och områdesnivå** – identifierar var fördjupning behövs.
- Fältinventering förblir nödvändig för **individnivå och kvalitativa parametrar**.
- En hybrid-modell – satellit triggar fältbesök – är den mest resurseffektiva ansatsen.
- Denna uppdelning bör tydliggöras i use case-specifikationen för trädinventering.

---

### 8. Analyser man kan göra – lista

**Diskuterat:**
Följande analystyper identifierades som relevanta i urbana grönstruktursammanhang:

| Analys | Beskrivning | Möjlig datakälla |
|--------|-------------|-----------------|
| **Värmekartering** | Identifiera urbana värmeöar och temperaturgradienter | Termisk satellit (Landsat, ECOSTRESS) |
| **Krontäckningsanalys** | Andel trädkrona per yta, förändring över tid | Optisk satellit, LiDAR |
| **Vegetationsindex (NDVI/EVI)** | Vitalitet och stressnivå i vegetation | Sentinel-2, Landsat |
| **Marktäckningsklassificering** | Hårdgjord yta, gräs, träd, vatten | Optisk satellit |
| **Förändringsdetektion** | Avverkning, storm, nyplantering, förtätning | Multitemporal satellit |
| **Skugganalys** | Trädens skuggning av byggnader och ytor | 3D-modell + soldata |
| **Konnektivitetsanalys** | Sammankoppling av grönytor och spridningskorridorer | GIS + satellitdata |
| **Riskzonering** | Kombination av trädhälsa, ålder och exponeringsfaktorer | Satellitdata + inventeringsdata |
| **Scenariosimulering** | Effekt av exploatering, plantering eller klimatförändring | Modellering + satellitbaseline |

**Öppna frågor:**
- Vilka av dessa är tekniskt mogna för operationell kommunal användning idag?
- Vilka kräver ytterligare metodutveckling (ev. SLU-bidrag)?

---

### 9. Vilka strukturer behövs för att genomföra analyserna – och är det samma vi ska övervaka?

**Diskuterat:**
- Frågan ställdes: vilka **indata/strukturer** krävs för att genomföra de analyser som listats i punkt 8?
- Och är det samma strukturer som är **målobjekten för övervakning** – eller är det två olika saker?

**Indata som analyserna kräver:**

| Struktur | Används i analys | Också övervakningsobjekt? |
|----------|-----------------|--------------------------|
| Trädkronor (polygoner/punkter) | Krontäckning, förändringsdetektion, riskzonering | Ja |
| Marktäckning (klassificerad yta) | Marktäckningsklassificering, värmekartering | Ja |
| Temperaturdata (termisk) | Värmekartering, scenariosimulering | Ja |
| Vegetationsindex (NDVI etc.) | Vitalitetsanalys, förändringsdetektion | Ja |
| Byggnader och hårdgjord yta | Skugganalys, värmeöar, scenariosimulering | Delvis |
| Höjdmodell / 3D-struktur | Skugganalys, konnektivitet | Nej – stöddatastruktur |
| Historiska tidserier | Förändringsdetektion, trender | Nej – metodförutsättning |

**Slutsats från diskussionen:**
- Det finns en **stor överlappning** – de strukturer som analyseras är i hög grad de samma som ska övervakas löpande.
- Undantag: höjdmodell och tidserier är **förutsättningar för metoden** snarare än övervakningsobjekt i sig.
- Detta talar för att **övervakningsarkitekturen och analysarkitekturen kan dela samma datamodell** – ett viktigt designbeslut för RECON.

**Öppen fråga:**
- Behöver vi definiera en kanonisk lista över "övervakningsbara strukturer" som grund för both analysdesign och datainsamlingsplan?

---

### 10. Dialog med nationella inventeringsprogram – SCB, NILS och Riksskogstaxeringen

**Diskuterat:**
- Det finns etablerade nationella program som genomför storskaliga manuella inventeringar:
  - **Riksskogstaxeringen** (SLU) – mäter hur skogen växer och förändras i Sverige, baserat på systematiska provytor
  - **NILS** (Nationell Inventering av Landskapet i Sverige, SLU) – bredare landskapsövervakning inklusive gräsmarker, våtmarker och urbana miljöer
  - **SCB** – statistikunderlag med koppling till markanvändning och miljöindikatorer
- Dessa program genomför **exakta fältplottar** på kända koordinater, men plottarnas exakta lägen är **inte officiellt tillgängliga** av flera skäl:
  - Metodskäl – för att undvika att platser påverkas av att de är kända och besökta
  - **Skogsägare ska inte nödvändigtvis veta om att deras mark ingår i en officiell inventering** – detta kan påverka markägarens beteende och därmed mätningarnas representativitet
- Frågan är hur RECON kan samverka med eller nyttja dessa programs data och metodik utan att ha tillgång till de exakta plottkoordinaterna.

**Beslut / slutsatser:**
- Dialog med SCB/NILS/Riksskogstaxeringen identifieras som relevant för att förstå vilka referensdata som finns tillgängliga.
- SLU är en naturlig ingång till dessa program och kan facilitera kontakt.
- Öppen fråga: finns det aggregerade eller anonymiserade dataset från dessa program som kan användas som kalibreringsdata för satellitanalys i urbana miljöer?

---

### 11. Referens – Sundsvalls trädinventeringskarta

**Diskuterat:**
- Sundsvalls kommun har en publik trädinventeringskarta: [karta.sundsvall.se/tradinventering](http://karta.sundsvall.se/tradinventering/)
- Kartan visar befintlig inventeringsdata och är ett konkret exempel på nuläget – vad kommunen redan har och hur det presenteras idag.
- Denna karta illustrerar också fragmenteringsproblemet (punkt 3): data visas men är inte integrerad med t.ex. marktäckning eller värmeöar.

**Beslut / slutsatser:**
- Kartan används som referens och utgångspunkt för diskussion om vad RECON ska tillföra utöver nuläget.
- I systemet finns även **besiktningsanteckningar på skador** kopplade till enskilda träd – dokumentation från fältbesök om skadornas art, omfattning och status.
- Detta är ett exempel på data som inte kan hämtas via fjärranalys utan kräver manuell registrering, men som satellit potentiellt kan trigga (se punkt 7 om hybrid-modellen).
- Varje träd i systemet har **anmärkningar** från inventering/besiktning samt en **prioritet** – detta styr vilka åtgärder som ska vidtas och i vilken ordning.
- Prioritetssättningen är ett nyckelflöde: satellit kan potentiellt bidra till att **uppdatera eller eskalera prioritet** när fjärranalys detekterar försämrad vitalitet eller ny skada mellan fältbesöken.
- **Riskträd är ett prioriterat område** – felaktiga bedömningar får direkta konsekvenser (säkerhet, kostnader).
- Det förekommer **många felavläsningar**, t.ex. på äppelträd, där bedömningarna är svåra att göra konsekvent.
- **Praktiska problem kvarstår** i det nuvarande flödet – t.ex. hur riskbedömningar dokumenteras, kommuniceras och följs upp i praktiken.
- Öppen fråga: kan fjärranalys minska antalet felavläsningar, eller är problemet primärt i fältmetodik och tolkningsstöd?

---

### 12. Miljöpsykologi – hur ser en välmående miljö ut?

**Diskuterat:**
- **Miljöpsykologer** lyftes som en relevant kompetens i sammanhanget – de studerar hur den fysiska miljön påverkar människors välmående, beteende och hälsa.
- Frågan: hur ska det gröna stadslandskapet se ut för att skapa en **välmående miljö** för invånarna?
- Detta tillför en dimension utöver ekologi och klimat – den **upplevda kvaliteten** och de psykosociala effekterna av grönstruktur.
- Kopplingar till befintliga begrepp: Attention Restoration Theory (ART), biofili, trygghet och orienterbarhet i stadsmiljö.

**Beslut / slutsatser:**
- Miljöpsykologisk kompetens bör inkluderas i kravarbetet för att säkerställa att use casen inte bara mäter ekologiska parametrar utan också adresserar **mänskligt välmående som målvariabel**.
- Öppen fråga: finns det mätbara indikatorer på välmående stadsmiljö som kan kopplas till fjärranalysdata (t.ex. grönandel, krontäckning, tillgänglighet)?

---

### 13. Copernicus – hög upplösning och myndigheternas arbete

**Diskuterat:**
- **Copernicus** (EU:s jordobservationsprogram) lyftes som en relevant datakälla med hög upplösning.
- Sentinel-2-data ger **10 m rutor** (pixelstorlek), vilket är tillräckligt för många stadsanalyser på bestånds- och kvartersnivå.
- **Kritik: 10 m är för grovt för urbana trädanalyser** – enskilda träd och mindre grönstrukturer kommer inte att synas eller urskönjas på denna upplösning. Åtgärder och förändringar på trädnivå riskerar att försvinna i bruset.
- Detta innebär att Copernicus/Sentinel-2 ensamt inte räcker för trädinventering och krontäckningsanalys på individnivå – kompletterande datakällor med högre upplösning behövs (t.ex. flygbild, LiDAR, PlanetScope ~3 m, Pléiades ~0,5 m).
- Myndigheter har aktivt arbetat med att **förbättra och förädla** Copernicus-data för nationell och kommunal användning.
- Öppen fråga: exakt vilka myndigheter och vilka dataset/produkter är det som har förädlats? (Naturvårdsverket, Lantmäteriet, SMHI?)

---

### 14. GIS-analysforskare och befintliga studier – vad är redan möjligt?

**Diskuterat:**
- Det finns **GIS-analysforskare** (bl.a. vid SLU) med djup kompetens i fjärranalys av urbana miljöer – en resurs att nyttja i RECON.
- Det finns redan **befintliga studier** som undersökt vad fjärranalys kan övervaka och med vilken noggrannhet – vi behöver inte starta från noll.
- Nyckelfrågan formulerades: **vad kan fjärranalys redan idag övervaka, av de strukturer vi redan identifierat?**
- Detta är en litteratur- och kunskapsinhämtningsfråga som SLU kan bidra till att besvara.

**Förslag på nästa steg:**
- Inventera befintlig forskning och studier kopplade till de strukturer och analyser som listats (punkt 8–9).
- Kartlägg vilka av dessa är **operationellt mogna** (kan användas i kommunal drift idag) vs. fortfarande på forskningsstadiet.
- SLU kan bidra med en **kort kunskapssammanställning** som underlag för use case-prioritering i RECON.

**Öppen fråga:**
- Finns det specifika SLU-forskare eller pågående projekt som redan arbetar med dessa frågor och som naturligt kan kopplas in?
- Utmaningen är att veta *vilka* träd som ska prioriteras för fördjupad inventering utan att behöva inspektera alla manuellt.

**Beslut / slutsatser:**
- Satellitdata och fjärranalys kan potentiellt fungera som **screeningverktyg** – identifiera kandidater för fördjupad inventering baserat på förändringar i kronhälsa, vitalitet eller marktäckning.
- Möjlig koppling till riskbaserad prioriteringsmodell i use caset för trädinventering.

---

## Öppna frågor

| Fråga | Ansvarig | Status |
|-------|----------|--------|
| Vilken standard används för trädinventeringsparametrar? | Cecilia/Sundsvall | Öppen |
| Vilka myndigheter har förädlat Copernicus-data och vilka dataset finns? | SLU/Rymdstyrelsen | Öppen |
| Finns aggregerade/anonymiserade dataset från NILS/Riksskogstaxeringen för kalibrering? | Harald/SLU | Öppen |
| Vilka analyser är operationellt mogna idag vs. på forskningsstadiet? | SLU (kunskapssammanställning) | Öppen |
| Finns specifika SLU-forskare/projekt som kan kopplas in i RECON? | Harald/Hanna | Öppen |
| Kan fjärranalys minska felavläsningar vid riskträdsbedömning? | Gemensamt | Öppen |

---

## Nästa steg

- [ ] SLU söker forskningsmedel för att formellt gå in i projektet under **2027**
- [ ] Uppföljningsmöte bokat i **september 2026**
- [ ] Pågående SLU-forskning om vad fjärranalysdata kan användas till – **klar i september 2026**
- [ ] Forskningsresultaten används som underlag för att prioritera och specificera use cases i RECON
- [ ] **Målet är att inte behöva lägga projektpengar på utredning av "fel" use case-områden** – SLU:s forskning ger evidensbaserad grund för att välja rätt från start
- [ ] SLU tar fram kort kunskapssammanställning om operationellt mogna fjärranalysmetoder

---

## Sammanfattning och intryck

Mycket givande möte. SLU visar tydligt intresse för samverkan och har relevant kompetens inom flera av RECON:s prioriterade use case-områden. Tidpunkten är god – pågående forskning som färdigställs i september ger ett naturligt inslag för uppföljningsmötet och kan direkt informera use case-prioriteringen.

---

## Nästa möte

**Datum:** September 2026 (exakt datum TBD)
**Syfte:** Genomgång av SLU:s forskningsresultat om fjärranalysdata + fördjupad use case-specificering
