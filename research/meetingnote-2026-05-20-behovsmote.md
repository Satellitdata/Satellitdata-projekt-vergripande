# Mötesnotering – Behovsmöte RECON

**Datum:** 2026-05-20
**Typ:** Behovsmöte
**Plats/Format:** [Fysiskt / Digitalt / Hybrid]
**Deltagare:**
- [Namn, roll]
- Malin Lampa, Projektledare (Techseed)

**Syfte:** Identifiera och prioritera behov inför kommande spiral / use case-arbete.

---

## Agenda

1. Genomgång av tidigare identifierade behov
2. Nya behov från verksamheten
3. Prioritering
4. Nästa steg

---

## Diskussion

### 1. Tidigare identifierade behov

- [Sammanfattning av status]

---

### 2. Nya behov

#### 2.1 Bygglovsansökan – detektera förändring

**Behov:**
- Vid bygglovsansökan kunna se *var* det har hänt något i terrängen/bebyggelsen, för att bedöma om åtgärder utförts (med eller utan lov).
- Användning av satellitdata/flygbilder för förändringsdetektion mellan tidpunkter.

**Nuläge:**
- Kommunen håller **primärkartan ajour**, men har inte alla detaljer (t.ex. mindre tillbyggnader, attefallsåtgärder, markarbeten).
- Manuell uppföljning är resurskrävande – svårt att veta var man ska titta.

**Verksamhetsnytta:**
- Bygglovshandläggare: snabbare och mer träffsäker tillsyn, prioritering av platsbesök.
- Stöd för tillsyn av olovligt byggande.
- Underlag för ajourhållning av primärkarta.

**Kontext – grannsamverkan och bygglovsplikt:**
- Tidigare har grannsamverkan/grannars synpunkter varit en viktig signal om förändringar – men det fungerar inte lika tydligt längre.
- **Mindre åtgärder är inte bygglovspliktiga** (attefall, friggebod m.m.) – kommunen får ingen automatisk kännedom.
- Vid bygglovspliktiga åtgärder får kommunen en signal vid **slutbesked**, och då kan satellitdata användas för att verifiera utförandet.
- Mål: inte detektera *allt* (t.ex. lekstugor är ointressant) – fokus på åtgärder som påverkar taxor och tillsyn.

**Sekundär nytta – taxering:**
- Hur vet kommunen att en fastighet har byggts ut för att kunna **taxera rätt**?
- Tidigare fick man informationen via bygglovsprocessen – men för icke bygglovspliktiga åtgärder saknas idag den informationen.
- Förändringsdetektion via satellit/flyg kan ge underlag för att kontrollera att **rätt taxor betalas**.

**Behov av underlag:**
- Karta och/eller **3D-modell** över aktuellt område.
- Förändringsindikation (t.ex. höjddiff, NDVI-förändring, ny byggnadskontur).

**Datakällor (preliminärt):**
- Satellitdata (Sentinel-1/2) för storskalig förändringsdetektion.
- Flygbilder / drönare för detaljerad verifiering.
- Befintlig primärkarta som referens.
- Höjddata (LiDAR) för 3D-modell.

**Öppna frågor:**
- Vilken upplösning krävs för att fånga relevanta förändringar?
- Hur ofta behöver uppdatering ske (säsong / år)?
- Juridik – hur används förändringsindikation som underlag i tillsynsärenden?

---

#### 2.2 Dagvattentaxa – hårdgjorda ytor

**Behov:**
- Detektera förändringar i **hårdgjord yta** per fastighet för att kunna sätta korrekt **dagvattentaxa**.
- Den som leder ut **högre flöden** till dagvattennätet ska betala mer.

**Nuläge:**
- Kommunen har en **hyfsat uppdaterad dagvattentaxa**, men underlaget om faktisk hårdgjord yta per fastighet är inte alltid aktuellt.
- Förändringar (asfaltering av gräsmatta, nya uppfarter, utbyggda altaner/garage) fångas inte systematiskt.

**Verksamhetsnytta:**
- Rättvis taxa – de som belastar dagvattennätet mer betalar mer.
- Ökade och korrekta intäkter till VA-kollektivet.
- Underlag för dialog med fastighetsägare.

**Frågeställning:**
- *Har det hänt skillnader i hårdgjord yta* sedan senaste mätningen?
- Var och hur mycket?

**Datakällor (preliminärt):**
- Sentinel-2 / högupplöst satellit för ytklassificering.
- Flygbilder / ortofoto för verifiering.
- Befintligt fastighetsregister och tidigare taxeringsunderlag som referens.

**Koppling:**
- Bygger vidare på Lenas pågående arbete med hårdgjordyta/dagvatten (jfr styrgruppsmöte 2026-05-04).
- Synergier med 2.1 (förändringsdetektion bygglov).

**Upplösningskrav (modellering):**
- För modelleringar i andra program används idag **2 m pixlar** som standard.
- För **skyfallsmodellering** krävs **bättre upplösning** – ganska hög detaljeringsgrad behövs för att fånga ytavrinning, lågpunkter och flödesvägar korrekt.
- Implikation: satellitdata kan komplettera, men för skyfallsanalys behövs sannolikt flyg-/drönar-/LiDAR-data.

**Vision – automatiserad taxa och medborgartjänst:**
- I bästa fall: taxan sätts automatiskt utifrån **skannad andel hårdgjord yta** per fastighet (t.ex. *"Din fastighet har 80 % hårdgjord yta"*).
- Fastighetsägaren har då **nytta av tjänsten** själv – kan se sitt eget underlag, förstå sin taxa och få incitament att minska hårdgörningsgraden (t.ex. genom mer grönyta).
- **Filtrering via grönt** (NDVI / vegetationsindex) kan användas för att identifiera vad som *inte* är hårdgjort, och därigenom härleda hårdgjord yta.
- **Överklagandeprocess:** fastighetsägare måste kunna granska och **överklaga** klassificeringen – ställer krav på transparens, spårbarhet och kvalitet i underlaget.

**Hinder – taxor och regelverk:**
- **Taxor ändras inte** förrän det finns **nya, accepterade sätt att beräkna** dem – ny modell måste vara robust och rättssäker innan den kan ligga till grund för taxesättning.
- **Bygglovsplikten ändras** löpande (allt fler åtgärder undantas) – konsekvensen är att kommunen inte längre får information om **byggarea/utbyggnad** via bygglovsprocessen.
- Utan bygglovsinformation finns idag **inget sätt att veta** om underlaget för taxa är aktuellt → satellit-/flygbaserad detektion blir en allt viktigare informationskälla.

**Grönyta och träd som motvikt:**
- Hårdgjord yta ska kunna **balanseras mot grönyta och träd** på fastigheten – det är inte bara andelen hårdgjord yta som avgör belastningen.
- Om analys kan visa att fastigheten har t.ex. ett visst **antal träd** eller en viss grönyteandel, kan det användas som **kompenserande faktor** i taxan.
- Då blir det också **värt för fastighetsägaren att investera** i grönytor/träd – kostnaden för åtgärden kan vägas mot **sänkt dagvattentaxa** (kostnad mot kostnad, ekonomiskt incitament för hållbarhet).
- Förutsätter att vi kan klassificera både hårdgjord yta och vegetation/träd på fastighetsnivå från samma underlag.

---

#### 2.3 Höjddata och terrängförändring – skyfallsmodellering

**Behov:**
- Aktuellt **höjddata** över ytor och terräng – marken ändras (diken, schaktning, fyllningar, nya hårdgjorda ytor) och påverkar avrinning.
- Behov av **återkommande uppdateringar** av höjd-/lutningsmodell, inte en engångsmätning.

**Nuläge:**
- Kommunen **scannar inte själv** sin mark idag – egen uppdaterad höjd-/lutningsmodell saknas.
- **Skyfallsmodeller köps som konsulttjänst** – ofta som engångsleverans baserad på ett visst tidsfönsters underlag.
- Programmen för skyfalls-/avrinningsmodellering har **utvecklats mycket** på senare år.
- Det börjar nu erbjudas **loggnings-/övervakningstjänster** (kontinuerlig leverans mellan mätkampanjer) som ger oftare uppdaterad bild av hur **diken och mark förändras**.

**Verksamhetsnytta:**
- Bättre underlag för skyfalls- och dagvattenmodellering.
- Tidigare upptäckt av terrängförändringar som påverkar avrinning (nya diken, igenfyllda diken, schakt).
- Möjlighet att gå från engångsanalys till **löpande lägesbild**.

**Datakällor (preliminärt):**
- LiDAR-flygningar (kommun eller Lantmäteriet).
- Satellitbaserad höjd- och förändringsdata (t.ex. InSAR från Sentinel-1).
- Tredjepartstjänster för terräng-/höjdlogging.

**Öppna frågor:**
- Vilken uppdateringsfrekvens är meningsfull (årligen, säsong, händelsestyrt)?
- Hur kombineras egna scanningar med satellitbaserad övervakning?
- Hur ser kostnadsbilden ut jämfört med dagens konsultupplägg?

**Befintliga produkter från höjddata:**
- Kommunen har **terrängmodeller** och **terrängskuggning** (samma data, visar lutningar) – kan ge en del information men är ofta **pixliga**.
- **3D-modeller** används ibland – men innehållet varierar (ibland med byggnader, ibland med träd, sällan båda samtidigt på ett konsekvent sätt).
- Värdefullt att kunna se **förändringar** – inte i full detalj, men som **indikation att undersöka närmare**.
- **3D-visning är på väg** att lyftas in i ordinarie kartlösning ("vägkartan"). Tidigare test gav fel placering av data – behöver verifieras.

---

#### 2.4 Restaurering av natur och mark

**Behov:**
- Stöd för uppföljning av **restaurering av natur och mark** – följa hur återställda områden utvecklas över tid.

**Aktörer:**
- **Naturvårdsverket** är central aktör – driver och finansierar flera restaureringsinsatser nationellt.
- Kommunen agerar utförare/markägare i många projekt.

**Verksamhetsnytta (preliminärt):**
- Följa effekt av restaureringsåtgärder (våtmarker, ängar, skog) över tid.
- Underlag för redovisning till Naturvårdsverket och andra finansiärer.
- Tidig indikation om åtgärder inte ger önskad effekt.

**Datakällor (preliminärt):**
- Sentinel-2 NDVI/vegetationsindex för förändring över säsonger och år.
- Sentinel-1 för fukt/våtmarker.
- Flygbilder för verifiering.

**Att utreda vidare:**
- Vilka konkreta restaureringsprojekt finns i scope?
- Vilka indikatorer ska följas?
- Koppling till Naturvårdsverkets befintliga uppföljningskrav och dataformat.

**Relaterade aktörer / befintliga tjänster:**
- **Boverket** har tagit fram tjänster på området – bör kartläggas så vi inte bygger om sådant som redan finns och kan integrera/återanvända där det är möjligt.
  - Referens: [Boverket – Naturrestaurering](https://www.boverket.se/sv/samhallsplanering/uppdrag/naturrestaurering/)
- *Att utreda:* vilka konkreta Boverkstjänster är relevanta, och hur kan de kopplas till kommunens behov?

---

#### 2.5 Urbana värmeöar – kunskapsunderlag

**Behov:**
- Kartläggning av **urbana värmeöar** (UHI – urban heat islands) som **kunskapsunderlag** för planering och klimatanpassning.

**Verksamhetsnytta (preliminärt):**
- Underlag för stadsplanering och klimatanpassning (var behövs skugga, träd, ljusa material, blå-gröna lösningar?).
- Identifiera utsatta områden ur folkhälsosynpunkt under värmeböljor.
- Koppling till grönytestrategi och dagvattenarbete (2.2) – samma underlag kan ge flera nyttor.
- **Följa effekten av åtgärder** i urbana värmeöar över tid (före/efter trädplantering, ljusa ytmaterial, blå-gröna lösningar).
- **Säkerställa nyttor för urban miljö** – kunna visa att insatser faktiskt sänker temperaturen lokalt.
- Underlag för **extrema väderhändelser**: hur allvarliga blir effekterna vid **skyfall** (avrinning på varma, torra ytor) respektive **långvariga högtryck/värmeböljor** (folkhälsa, vattentillgång)?

**Metodisk utmaning – nollsummespel:**
- Om klimatet generellt blir **varmare och varmare** samtidigt som kommunen genomför åtgärder, riskerar utfallet att se ut som ett **nollsummespel** – absolut temperatur sjunker inte, även om åtgärderna har effekt.
- Implikation: analysen behöver **jämföra mot ett referensscenario** (vad hade temperaturen varit *utan* åtgärder?), inte bara mäta absoluta värden över tid.
- Relativa mått (t.ex. UHI-intensitet = stad vs. omland, eller åtgärdat område vs. referensområde) blir viktigare än absolut temperatur.

**Datakällor (preliminärt):**
- Termiska satellitdata (Landsat 8/9, Sentinel-3, MODIS, kommande LSTM-uppdrag).
- Markbaserade temperatursensorer för validering.
- Markanvändnings- och vegetationsdata för analys av orsaker.

**Att utreda vidare:**
- Vilken rumslig och tidsmässig upplösning krävs (en sommarbild vs. tidsserie över värmeböljor)?
- Mottagare/användare av underlaget internt i kommunen.

---

#### 2.6 Rensning av bäckar och vattendrag – översvämningsrisk

**Behov:**
- Identifiera **när och var bäckar/vattendrag behöver rensas** (vegetation, sediment, raserade kanter, fallna träd) för att **minska översvämningsrisken**.
- Idag sker rensning ofta reaktivt eller enligt fast schema – behov av mer **datadriven prioritering**.

**Utmaning – tillgänglighet och sikt:**
- Bäckar och diken ligger ofta i **slyområden** och tät vegetation – **svårt att se** direkt vid markbesök eller från ortofoto i vegetationssäsong.
- **Otillgänglig terräng** är ofta själva anledningen till att åtgärder inte gjorts – platser som är svåra att nå fysiskt blir bortprioriterade och hamnar i "blind fläck".
- Behov av metoder som "ser genom" vegetationen:
  - **LiDAR** (markmodell under vegetationen).
  - **Vinter-/lövfria bilder** (satellit eller flyg utanför vegetationssäsong).
  - **SAR (Sentinel-1)** som är mindre känslig för molnighet och i viss mån ser markfukt under glesare vegetation.

**Nuläge – kunskapstäckning:**
- Kommunen har **skyfallsanalys** för vissa områden, men kunskapsunderlaget är **ojämnt** över kommunens yta.
- Behov av **jämnare kunskapsunderlag** så att samma typ av vattenkunskap finns för fler delar av kommunen.
- Satellitbaserad data är värdefull just för att den ger **enhetlig täckning** – möjlighet att **utöka analyser till fler områden** med samma metod och kvalitet.

**Verksamhetsnytta:**
- Förebyggande underhåll → minskad risk för översvämning vid skyfall.
- Bättre prioritering av begränsade underhållsresurser.
- Underlag för dialog med markägare där vattendrag korsar fastigheter.

**Datakällor (preliminärt):**
- Sentinel-2 / högupplöst optik för vegetationsutveckling längs vattendrag.
- Sentinel-1 (SAR) för vattenutbredning och stillastående vatten.
- LiDAR för förändringar i fåra/lutning (jfr 2.3).
- Lokala rapporter/observationer för validering.

**Synergier:**
- 2.3 (höjddata/terrängförändring) – samma underlag kan användas.
- Skyfallsmodellering – uppdaterad bild av vattendragens kapacitet förbättrar modellen.

**Diken – inte bara bäckar:**
- Behovet omfattar även **diken**, inte bara namngivna bäckar/vattendrag.
- Diken kan vara så grunda som **~30 cm** men ändå göra **stor skillnad** för avrinning och översvämning.
- Det finns ett **dikeslager** som tagits fram någon gång (sannolikt baserat på flygfoto och Lantmäteridata) – men det är **svårt att hitta och använda** idag.
- **Att utreda:** lokalisera befintligt dikeslager, bedöma aktualitet, samt komplettera utifrån **höjddata** (terrängmodell, lutning).

**Befintliga karteringar och täckning:**
- Befintlig **skyfallskartering från 2018** täcker bara **centrala Sundsvall** – saknar t.ex. **Selånger**. Var dyrare att ta fram då.
- En **nyare skyfallsanalys** finns – ligger i kommunens kartstruktur under: *Risker → Stiksjöbäcken / Miljö / Risker / Översvämning / Skyfallskartering / Värmekartering*.
- **Matfors** är prioriterat först, **Alnö** saknas och blir viktigare än att uppdatera redan täckta områden (höjddata ändras inte så ofta).
- **Birsta** saknas helt – Länsstyrelsen gjorde de andra kommunerna men inte på samma sätt här. Mycket nytt byggt i Birsta (nya hus syns inte i underlaget) → prioriterat omtag.
- Det finns ett **uppdrag** att göra mer, men ansvarig **tjänst är inte tillsatt** / personen har inte tid → arbetet ligger nere.

**Vad man vill kunna se:**
- Var rinner det **mycket vatten** och med vilka **flödesdimensioner**.
- Snabba flöden med bara några cm vatten kan vara **erosionsdrivande** – ska inte missas i analysen.

---

#### 2.7 Live-modeller integrerade i livekartan – scenario­analys

**Behov:**
- **Live-modeller** (skyfall/avrinning) som **del av kommunens livekarta** – beräkningar räknas om automatiskt när underlaget förändras.
- T.ex. *"nu har risken ökat här"* när nya hårdgjorda ytor, terrängförändringar eller blockeringar tillkommer.
- Stöd för att **köra scenarier** direkt i kartan: rita in ett stopp/dämme/ny byggnad och se konsekvensen.

**Nuläge:**
- Modellering körs idag i fristående program och köps i hög grad som **konsulttjänst** – kommunen "köper kunskapen" snarare än kapaciteten.
- Resultaten levereras som statiska kartor, inte som levande underlag.

**Marknad / utveckling:**
- Det finns **program att köpa** som gör live-modellering.
- Leverantörer utvecklar nu **webbaserade tjänster** där användaren kan logga in, **rita in ett stopp/objekt** i kartan och få ett uppdaterat scenario direkt.
- Tröskeln att börja använda har sänkts – men det behövs fortfarande **kompetens internt** för att tolka och validera resultat.

**Konkreta verktyg och exempel:**
- **Scalgo Live** – webbaserat program för samhällsplanering: var blir översvämningar, var finns lågpunkter, hur rinner vattnet, flödesvägar. Stöd för scenarier direkt i webben.
- Det finns **3–4 olika program** på marknaden för **ytavrinningsmodellering** (Scalgo, MIKE Urban/MIKE+ och liknande).
- **Mittsverige Vatten** har ett system för **ledningsnätsmodellering** – modellerar ledningar med dimensioner, så att **personalen själva** kan arbeta med modellen i sitt dagliga arbete.
- Skillnad i mognadsgrad: ytavrinning på marknaden i webbformat, ledningsnät hos VA-bolag som intern kapacitet.

**Nuläge på kommunen:**
- Kommunen **köper in analyser** idag – är konsument, inte utförare.
- För att gå vidare till live-/scenariobaserat arbetssätt krävs:
  - **Kännedom om marknaden** (vilka program gör vad).
  - **Egen förmåga att hantera programmen** – inte bara läsa rapporter, utan kunna köra modellerna själv.
- *Modellerna och beräkningarna finns – tekniskt är det löst.* Den verkliga utmaningen är att **förstå hur man jobbar med dem** i den kommunala processen (kompetens, arbetsflöden, kvalitetskontroll).

**Verksamhetsnytta:**
- Snabbare och billigare scenario­analys – fler "what-if"-körningar i löpande planering.
- Bättre integration mellan satellit-/höjddata och beslutsstöd (livekartan blir ett aktivt verktyg, inte bara en visning).
- Möjlighet till löpande riskbedömning i takt med att terrängen förändras (kopplat till 2.3 och 2.6).

**Att utreda vidare:**
- Vilka leverantörer/produkter finns på marknaden idag?
- Köp av tjänst vs. egen kapacitet – var ligger rätt nivå?
- Vilka datakällor (höjd, hårdgjorda ytor, vattendrag) behöver matas in löpande för att modellen ska vara "live"?

---

#### 2.8 Solinstrålningskarta / solkarta

**Nuläge:**
- Kommunen **har redan en solinstrålningskarta** – togs fram inom ett projekt baserat på **rasterbilder**.
- Karttjänsten finns på **regional nivå (Region Västernorrland)** – täcker flera kommuner.
- Användning: fastighetsägare kan **söka på sin fastighet** och **klicka på hustaket** för att se inkommande solinstrålning och en uppskattning av **elproduktion** vid solcellsinstallation.
- Visar **tak men inte väggar** – väggar/fasader ingår inte i nuvarande tjänst.

**Förvaltningsproblem:**
- **Kommunförbundet** tog fram solkartan inom projektet.
- Kommunen är **tänkt förvaltare** – men förvaltning sker **inte i praktiken**, eftersom **uppdateringar/förändringar inte görs** löpande.
- Konsekvens: tjänsten åldras – nya tak, rivna byggnader, växande vegetation reflekteras inte i underlaget.
- Generell lärdom för RECON: **förvaltningsmodell och resurser** måste vara på plats *innan* en tjänst lämnas över, annars riskerar den att förfalla.

**Dataöppen fråga – takgeometri:**
- Kommunen har **takyta** i underlaget – men osäkert om **taklutningar/orientering** finns med.
- Lutning och väderstreck är avgörande för korrekt beräkning av solinstrålning och elproduktion.
- *Att verifiera:* finns lutning/azimut redan i raster-/LiDAR-underlaget, eller behöver det härledas?

**Saknat hänsyn – skuggande träd:**
- Solanalysen i nuvarande tjänst är gjord **på taket** men tar **inte hänsyn till träd som skuggar taket** från sidan/söder.
- I praktiken har det lett till att kommunen ibland tar ner träd för att möjliggöra solceller – fel beslutsunderlag → fel åtgärd.
- Behov: integrera **vegetationshöjd och trädskugga** i solanalysen så att avvägningen tak vs. träd blir tydlig redan i underlaget.

**Behov framåt (preliminärt):**
- Hålla underlaget aktuellt (nya hus, tillbyggnader, träd som vuxit/avverkats).
- Eventuell utökning till **väggar/fasader** – relevant för vertikala solcellsinstallationer.
- Koppling till bygglov och planarbete för solcellssatsningar.

**Datakällor:**
- LiDAR / höjdmodell över byggnader.
- Skuggmodellering utifrån omgivande bebyggelse, terräng och vegetation.
- Klimat-/strålningsdata.

**Lärdom / referens:**
- Visar att kommun-/regionsamarbete fungerar för att leverera medborgartjänst på rasterunderlag – kan vara en **modell** för andra tjänster i RECON (t.ex. dagvattentaxa, värmeöar).

---

#### 2.9 Integrerad lägesbild – mark, grönska, hus, vatten, sol

**Tvärgående behov:**
- Den största nyttan uppstår när **mark, grönska, hus, vatten och solinstrålning** kan ses **i förhållande till varandra** – inte var för sig.
- Många av behoven ovan (2.1–2.8) bygger på samma grunddata och vinner på att vara delar av en gemensam lägesbild.

**Grundförutsättning:**
- **Bra höjddata är jätteviktigt** – är en gemensam nämnare för skyfall, dagvatten, solinstrålning, bygglovsdetektion och 3D-visning.
- Investering i kvalitetshöjd­data ger nytta i flera use cases samtidigt.

**Nuvarande praktik:**
- I praktiken används idag **Google Maps / Street View** som sista kontroll innan handläggare **åker ut** på platsbesök.
- Det visar både ett behov (snabb visuell verifiering) och en lucka (kommunens egna underlag används inte i sista steget).
- Mål: kommunens egen integrerade lägesbild ska vara minst lika lättanvänd som Google Maps för verksamhetens vardagliga frågor.

**Uppdateringscykel och ytklassificering:**
- Behov av **kontinuerlig uppdatering** av befintliga underlag – kanske **en gång per år** för det data vi redan har.
- Vissa förändringar kommer **oftare** och behöver tätare uppdatering.
- Nyckelfråga: kan vi med **satellitdata urskilja olika ytor** (asfalt, grus, gräs, tak, vatten)?
- Möjliggör **uppföljning av markanvändning** över tid – t.ex. hur mycket asfalt har tillkommit.

**Datakombination – nytta av att lägga ihop källor:**
- Kommunen har redan **detaljer i kartan**, t.ex. **taxerade byggnader** – kombinera med satellit-/flygbaserad ytklassificering ger högre kvalitet.
- Använda **vektor från befintliga underlag** för att rikta in **högupplöst data** (köps in selektivt där det behövs).
- Generellt behov: **kombinera datakällor** – satellit + kommunala vektordata + tredjepartsdata.

**Systemlandskap – en utmaning i sig:**
- *"Vi har många system och många modeller."*
- Mängden parallella system (BM, GIS-skikt, modelleringsverktyg, externa tjänster som SMHI, Scalgo, NVDB m.fl.) gör det svårt att få en sammanhållen lägesbild.
- Risk: information dupliceras, blir motstridig eller fastnar i system där fel personer inte hittar den (jfr 2.11 datakännedom, 2.13 ägarskap).
- Implikation: integration och **gemensam ingång** är minst lika viktigt som nya datakällor.

---

#### 2.10 Parkeringsinventering – allmän platsmark och informell parkering

**Behov:**
- **Inventera parkeringsytor** i kommunen – både formella och informella.
- Kommunen har **mycket parkeringsmark** som inte finns systematiskt registrerad.
- Behov: koll på **allmän platsmark** – var den ligger, hur stor den är, hur den används.

**Problembild – informell parkering:**
- *"Den gräsmattan används som parkering"* – ytor som planeringsmässigt inte är parkering används ändå för det.
- Påverkar markslitage, dagvattenhantering (gräsmatta → packad jord eller hårdgjord), tillgänglighet och planering.
- Idag svårt att få överblick utan platsbesök.

**Verksamhetsnytta:**
- Underlag för planering av parkering och allmän platsmark.
- Identifiera ytor som *de facto* är hårdgjorda/använda → koppling till dagvattentaxa (2.2).
- Underlag för parkeringsstrategi och eventuella regleringar.

**Datakällor och kombination:**
- Satellit-/flygbaserad ytklassificering (asfalt, grus, slitage på gräs).
- Kommunala vektorlager för fastighetsgränser och planerad markanvändning.
- **NVDB (Nationell vägdatabas)** – innehåller **parkeringar** under vägdata. Etablerad nationell källa för formella parkeringsytor.
- **Parkeringsytor i stan** finns redan i kommunens karta (kopplat till NVDB).
- **Parkeringsautomater** – data finns, men **osäkert om det är uppdaterat**. Kan vara en källa för var formell parkering finns.
- *Att utreda:* kvalitet och aktualitet på parkeringsautomatdata; hur kombineras med fältobservationer?

**Beläggning över tid:**
- Intressant fråga: kan vi följa **beläggning** (utnyttjandegrad) på **gatu- och markparkering** – inte bara var ytorna finns, utan hur fullt det är när?
- Källor som kan kombineras: satellit-/flygbilder vid olika tidpunkter, parkeringsautomater (transaktioner), eventuella sensorer/kameror.

**Luckor – oreglerad gatuparkering:**
- Underlaget saknas i stora delar för:
  - **Datumparkering** – ytor regleras av skylt/regelverk, inte av automat eller egen P-yta.
  - **Gatuparkering där bilar bara ställs upp längs gatan** – ingen utmarkerad ruta, ingen automat, men de facto parkering.
- Dessa ytor syns inte i NVDB-parkeringar eller automatdata, men är **synliga från satellit/flyg** vid lämplig tidpunkt.
- Möjlig metod: bildbaserad detektion av parkerade fordon längs gator vid olika tider.

**Synergier:**
- 2.2 dagvattentaxa (hårdgjord yta även där det formellt är grönyta).
- 2.9 integrerad lägesbild (kombination av kart-, satellit- och sensordata).

---

#### 2.11 Datakännedom och metadata – "vi har datan, men ingen vet om det"

**Tvärgående observation:**
- Det finns ett **stort jobb i att berätta vilken data kommunen har** och hur den kan användas.
- Verksamhetens behov möter ofta inte befintliga datakällor – inte för att data saknas, utan för att **kännedomen saknas**.

**Behov av metadata och förståelse:**
- För att handläggare ska kunna **lita på informationen** behöver de veta:
  - **Hur kom datan till?** (källa, metod, ansvarig)
  - **När är den uppdaterad?** (aktualitet, uppdateringscykel)
  - **Vilken kvalitet/precision** har den?
- Exempel: **två olika skikt för väghållare** finns – utan metadata är det oklart vilket som ska användas när.

**Verksamhetsnytta:**
- Snabbare och mer korrekt användning av befintliga data → mindre dubbelarbete.
- Ökad tilltro till digitala underlag → minskar behovet av platsbesök/Google Maps som "sista kontroll" (jfr 2.9).

**Externt – kännedom hos medborgare:**
- *"Vet våra fastighetsägare om solkartan?"* – även externt finns en kommunikationslucka. Tjänster som finns men inte är kända ger ingen nytta.
- Behov av kommunikationsinsatser och tydlig ingång för medborgartjänster (kopplat till 2.8 solkarta, 2.2 dagvattentaxa).

**Slutsats:**
- "Datan finns ofta – vi behöver bygga **förståelse**." Detta gäller både internt (verksamhet) och externt (medborgare).
- Bör hanteras som en **egen aktivitet/arbetspaket** i RECON, inte bara som en bieffekt av use case-arbetet.

---

#### 2.12 Dagvattenbrunnar – inmätning och lokalisering

**Behov:**
- Korrekt position och inmätning av **dagvattenbrunnar** – krävs **precision** (inmätningskvalitet, inte ungefärlig).
- Information om brunnarna läggs in i **BM** (kommunens system) – men inmätningskvaliteten är avgörande för nyttan.

**Verksamhetsnytta:**
- **Gata/drift** har samma behov: vid **översvämning** måste personalen snabbt kunna **hitta en brunn** under vatten/lövfall/snö.
- Felfri lokalisering minskar svarstid vid akuta händelser.
- Kopplat till underhåll, spolning, kontroll av igensatta brunnar.

**Koppling till satellitdata-projektet:**
- Satellitdata ger inte själva brunnspositionerna – men kan hjälpa till att identifiera **var översvämningar uppstår** (jfr 2.3, 2.6, 2.7) → prioritera vilka brunnar som behöver mätas in/kontrolleras först.
- Synergier: en korrekt brunn­karta är förutsättning för att översvämningsmodellerna ska kunna säga något användbart i fält.

**Att utreda vidare:**
- Vilken status har befintliga inmätningar (täckning, ålder, kvalitet)?
- Hur sker uppdatering idag, och vem ansvarar (VA vs. Gata)?
- Behövs samverkan VA ↔ Gata för gemensam förvaltning av brunnsdata?

---

#### 2.13 Sjö-/vattennivåer – uttag för skidbacke och ägarskap av data

**Bakgrund:**
- Vintertid **höjs sjönivåer** (vatten tas ut) för att förse **skidbacken** med vatten till snöproduktion.
- Operativ åtkomst sker via **vattenverket** – det är dit man måste vända sig för att få information/agera.

**Problem – ägarskap och förvaltning av nivådata:**
- **Nivåerna ligger i ett system** som ingen riktigt vet **vem som ska betala för** att förvalta.
- Klassiskt mellanrum: data är operativt viktig men hamnar mellan VA, gata, fritidsförvaltning och externa aktörer (skidbacken).
- Konsekvens: risk att data inte underhålls, även om den används aktivt.

**Verksamhetsnytta (preliminärt):**
- Säkrare driftbeslut kring vattenuttag – balansera skidbackens behov mot sjöns ekologi och nedströms användare.
- Tidig varning vid avvikande nivåer (extremflöden, torrperioder).
- Underlag för dialog mellan inblandade aktörer.

**Koppling till satellitdata:**
- Satellitbaserad övervakning av **vattenytutbredning** (Sentinel-1 SAR, Sentinel-2 optik) kan komplettera punktmätningar i sjön.
- Möjlig oberoende kontroll av nivåförändringar – nyttig i en situation där ägarskapet är otydligt.

**Befintlig inköpt tjänst – flödesprognoser:**
- Kommunen **köper en tjänst från SMHI** som gör **framåtblickande beräkningar av flöden** (prognos).
- Bra grund att bygga vidare på – satellitdata kan komplettera SMHI:s prognoser med faktisk lägesbild (observerade vattenytor, fukt, snö­täckning).
- *Att utreda:* exakt scope på SMHI-tjänsten, leveransform och hur den används internt idag.

**Att utreda:**
- Vem äger systemet och vem borde göra det (organisatorisk fråga, inte tekniskt).
- Är detta ett generellt mönster för fler "mellanrumsdata"?

---

#### 2.14 Sidsjön – slåtterytor i naturreservatet

**Behov (preliminärt):**
- Uppföljning av **slåtterytor** i **Sidsjöns naturreservat** – följa att slåtter genomförs och vilka effekter den har.

**Verksamhetsnytta (preliminärt):**
- Underlag för förvaltning av naturreservatet (är slåtter utförd? när? i rätt omfattning?).
- Effektuppföljning av skötselåtgärder över säsong och år (jfr 2.4 restaurering).
- Stöd för dialog med entreprenörer och tillsyn.

**Datakällor (preliminärt):**
- Sentinel-2 NDVI / vegetationsindex för att se när vegetation klippts ned (snabb NDVI-sänkning).
- Tidsserieanalys över säsonger för att bedöma slåtterns effekt på artrikedom (indirekt via vegetationsmönster).
- Flygbilder / drönare för detaljkontroll.

**Att utreda:**
- Vilka är de konkreta skötselplaner och uppföljningskrav?
- Vilken upplösning krävs för att se enskilda slåtterytor?

---

## Slutsatser – use case-kandidater för satellitdata

Sammanfattning av mötet utifrån frågan: *vilka behov lämpar sig att paketera som use case för satellitdata i RECON?*

### A. Tydliga "satellit-first"-kandidater
Behov där satellitdata är den naturliga primära källan (skala, frekvens, enhetlig täckning):

| # | Use case | Huvudnytta | Satellit-koppling |
|---|----------|------------|-------------------|
| 2.2 | **Dagvattentaxa – hårdgjorda ytor** | Rättvis taxa, intäkter, medborgarinsyn | Ytklassificering (asfalt/grus/gräs/tak) över tid; NDVI för grönytefiltrering |
| 2.5 | **Urbana värmeöar** | Klimatanpassning, folkhälsa | Termiska satelliter (Landsat, Sentinel-3), tidsserier över värmeböljor |
| 2.1 | **Bygglov – förändringsdetektion** | Tillsyn, ajourhållning, taxering | Förändringsdetektion mellan tidpunkter (Sentinel-1/2), höjddiff |

### B. Satellit som komplement till befintliga källor
Behov där värdet uppstår genom att **kombinera** satellitdata med kommunens egna data eller köpta tjänster:

| # | Use case | Befintlig källa | Satellitens roll |
|---|----------|-----------------|-------------------|
| 2.3 | **Höjddata / terrängförändring** | LiDAR, konsultlevererad skyfallsmodell | InSAR-övervakning mellan kampanjer, indikation på förändring |
| 2.6 | **Bäckar/diken – översvämningsrisk** | Dikeslager, lokalkännedom | "Se genom" vegetationen (SAR, lövfria bilder), enhetlig täckning där analys saknas |
| 2.13 | **Vattennivåer / SMHI-prognoser** | SMHI-tjänst, lokala nivåmätare | Oberoende kontroll via vattenyteutbredning (Sentinel-1/2) |
| 2.10 | **Parkeringsinventering** | NVDB, parkeringsautomater | Detektion av informell/datumparkering, beläggning över tid |
| 2.4 | **Restaurering av natur** | Naturvårdsverket, Boverket | NDVI-tidsserier, fukt (SAR) för effektuppföljning |
| 2.14 | **Sidsjön – slåtter** | Skötselplaner | NDVI-fall vid slåttertillfälle, säsongsmönster |

### C. Inte primärt satellitdata – men nödvändiga förutsättningar
Behov som löser organisations-/data­problem och **möjliggör** att satellitdata blir användbar:

- **2.7 Live-modeller / Scalgo Live** – verktygslager ovanpå data; satellit matar in via 2.3/2.6.
- **2.8 Solkarta** – LiDAR + skuggmodell; satellitens roll begränsad, men förvaltningslärdomen är central.
- **2.9 Integrerad lägesbild** – arkitekturfråga, men förutsättning för att flera satellit-use case ska ge nytta.
- **2.11 Datakännedom / metadata** – egen aktivitet; utan denna används inte ny data.
- **2.12 Dagvattenbrunnar** – inmätningskvalitet, ingen direkt satellitkoppling.

### D. Övergripande mönster och slutsatser

1. **Vatten är det dominerande temat.** Minst 7 av 14 behov (2.2, 2.3, 2.6, 2.7, 2.10 indirekt, 2.12, 2.13) hänger ihop kring dagvatten, skyfall, översvämning och avrinning. Ett **vattenkluster** är den starkaste röda tråden – och där satellitdata har tydligast komplementär roll.

2. **Höjddata är gemensam nämnare.** Skyfall, dagvatten, sol, 3D-visning, bygglov, brunnar – allt vinner på bra höjd-/förändringsdata (2.3, 2.9). Bör hanteras som **horisontell investering**, inte per use case.

3. **Förändringsdetektion är den verkliga "killer feature".** Verksamheten behöver inte i första hand statiska kartor – de vill veta *vad som ändrats* (bygglov 2.1, hårdgjord yta 2.2, terräng 2.3, vattendrag 2.6, vegetation 2.4/2.14, värme 2.5). Detta är satellitens kärnkompetens.

4. **Medborgarnyttan ger draghjälp för intern användning.** När fastighetsägare själva kan se sin solkarta (2.8), sin dagvattenklassning (2.2), eller hus-/skuggdata, ökar trycket på datakvalitet och förvaltning. Solkartan är en användbar mall.

5. **Förvaltning > engångsleverans.** Solkartan (2.8) och vattennivåsystemet (2.13) visar samma misslyckande: byggt en gång, ingen tydlig förvaltare. Varje use case **måste** ha en finansierad förvaltningsmodell från start.

6. **Det stora hindret är inte teknik – det är organisation och kompetens.** *"Tekniskt är det löst"* (2.7). Det som saknas är intern kapacitet att köra modellerna, kännedom om vilka data som finns (2.11), och tydligt ägarskap (2.13). RECON bör därför inkludera arbetspaket för **kompetensuppbyggnad och metadata**.

7. **Juridik och taxor är trögrörliga.** Taxor ändras inte förrän beräkningssättet är accepterat (2.2). Satellitbaserade underlag måste därför vara **spårbara, överklagbara och kvalitetssäkrade** för att kunna ligga till grund för beslut.

### E. Rekommenderade prioriteringar (förslag till spiral 1–2)

| Prio | Use case-kluster | Motivering |
|------|------------------|------------|
| **1** | Vattenkluster: 2.2 dagvattentaxa + 2.6 bäckar/diken + 2.3 höjddata | Starkt verksamhetsbehov, satellit-komplement, kopplar till Lenas pågående arbete och SMHI-tjänsten |
| **2** | 2.1 bygglov + 2.2 (sekundärnytta taxering) | Tydligt informationsglapp efter att bygglovsplikten krympt; förändringsdetektion är satellitens styrka |
| **3** | 2.5 urbana värmeöar | Lågt hängande frukt med termisk satellit, klimatanpassningstryck |
| **Tvärs** | 2.9 integrerad lägesbild + 2.11 datakännedom | Förutsättningar för att alla övriga ska ge nytta |
| Sen | 2.4, 2.10, 2.13, 2.14 | Sekundära – plockas upp efter att grundklustret är på plats |

---

### 3. Prioritering

| Behov | Prio | Motivering |
|-------|------|------------|
|       |      |            |

---

### 4. Risker och begränsningar

- [Latens / upplösning / täckning / juridik / ...]

---

## Beslut

- [Beslut 1]

---

## Åtgärder

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| 1 |        |          |          |

---

## Nästa möte

**Datum:** [ÅÅÅÅ-MM-DD]
**Fokus:** [Tema]
