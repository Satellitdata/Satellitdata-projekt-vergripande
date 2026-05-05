# Mötesnotering – Styrgruppsmöte RECON/SPADE

**Datum:** 2026-05-04
**Typ:** Styrgruppsmöte
**Plats/Format:** [Fysiskt / Digitalt / Hybrid]
**Deltagare:**
- Lena [Efternamn, roll]
- Andreasz [Efternamn, roll]
- Jens [Efternamn, roll]
- Petronella [Efternamn, roll]
- Jari [Efternamn, roll]
- Marcus [Matteby, Sundsvalls kommun]
- Malin Lampa, Projektledare (Techseed)

---

## Diskussion

### 1. Hårdgjordyta och dagvatten

- Lena har börjat titta på use caset för hårdgjordytor och dagvattenhantering.
- Bedömning: use caset är relativt enkelt att definiera och realisera.
- **Åtgärd:** Lena fortsätter specifikationsarbetet – presenteras vid nästa möte.

---

### 2. Partikelmätning

- Partikelmätning identifierades som ett intressant område för RECON.
- Satellitdata kan komplettera markbaserade sensorer för luftkvalitetsövervakning.
- **Åtgärd:** Behovsformulering och lämpliga datakällor identifieras.

---

### 3. Fail case – vad kan vi INTE göra idag?

- Styrgruppen vill tydliggöra begränsningarna: vad är faktiskt inte möjligt med dagens teknik och tillgänglig data?
- Viktigt för kommunikation mot Rymdstyrelsen och för intern förväntansstyrning.
- **Åtgärd:** Projektledaren sammanställer ett "fail case"-avsnitt till nästa statusrapport – konkreta exempel på nuvarande begränsningar (latens, upplösning, täckning).

---

### 4. Grönytor – strategisk möjlighet

**Nuläge:**
- Kommunerna saknar idag inmätta/digitaliserade grönytor att arbeta med i GIS.
- Detta är ett gap som bromsar flera potentiella use cases.

**Diskussion:**
- Gruppen ser möjlighet att ta **2 steg framåt** inom grönytahantering:
  1. **Kortsiktigt:** Ta in drönare och flygbilder för att inventera och digitalisera grönytor.
  2. **Medellångsiktigt:** Använda satellitbilder (t.ex. Sentinel-2 NDVI) för att följa förändringar i grönytor över tid – säsongsvariationer, påverkan, trender.
- Satellitdata är särskilt värdefullt för att detektera *förändringar* – även där precision inte kräver hög upplösning.

**Slutsats:**
- Grönytadigitalisering bör lyftas som eget use case eller delkomponent inom WS-20004 (satellitdata miljötillsyn).
- Frågan om datainsamling (drönare/flygbilder) bör adresseras tidigt i Spiral 1.

**Åtgärd:** Malin undersöker möjligheten att inkludera grönytainventering i WS-20004-scopet.

---

### 5. Skogssammansättning – från barrskog mot lövskog

**Bakgrund:**
- Frågan om skogens artsammansättning är strategiskt relevant: hur förändras balansen mellan lövskog och barrskog över tid?
- Kommunerna vill kunna följa och verifiera om skogen går mot mer löv och mindre barr – t.ex. som effekt av klimatanpassningsåtgärder eller naturlig succession.

**Diskussion:**
- Satellitdata (Sentinel-2) möjliggör spektralanalys för att skilja lövverk från barrträd – t.ex. via NDVI-tidsserie, EVI och klorofyllindex.
- **Historisk backtracking:** Det finns satellitdata från Sentinel-2 sedan 2015 och Landsat ända tillbaka till 1970-talet. Det är möjligt att backa och se förändring över tid.
- Förflyttningar i skogssammansättning går att mäta som trender över säsonger och år.
- Use caset bedöms lovande men behöver **behovsverifiering** – stängs snabbt om det i praktiken inte ger tillräckligt värde.

**Slutsats:**
- Mät förändring i skogstyp som pilotanalys – kombinera Sentinel-2 tidsserie med tillgänglig markdata.
- Behov verifieras tidigt; use caset avslutas snabbt om utfall inte är tillräckligt.

**Åtgärd:** [TBD] tar fram behovsverifiering och datakartläggning för skogssammansättning.

---

### 6. Kombinerad dataplattform – luft, grönyta, hårdyta och skog

**Diskussion:**
- Gruppen ser ett tydligt värde i att **kombinera flera datakällor** i en samlad vy:
  - Luftkvalitet (partikelmätning)
  - Grönytor (vegetationsindex)
  - Hårdgjorda ytor (dagvatten, värmeö-effekt)
  - Skogssammansättning (lövverk vs. barrträd)
- En kombinerad vy möjliggör korrelationsanalyser som inget av dataslagen ger ensamt.
- **OBS – komplexitet i presentation:** Analyserna och visualiseringarna riskerar att bli tekniskt komplexa. Nuvarande presentationer riktar sig i huvudsak mot ingenjörer och fackpersoner – inte mot beslutsfattare och allmänhet.
- Behov finns av att tänka igenom **hur resultaten kommuniceras** beroende på målgrupp.

**Slutsats:**
- Kombinerad dataplattform är en tydlig målbild för Spiral 2–3.
- Presentationslager (dashboard, rapporter) behöver anpassas för olika mottagare – ingenjörer kontra politisk/strategisk nivå.

**Åtgärd:** Notera presentationskomplexiteten som en designrisk – tas upp i UI/UX-arbetet för frontend-prototypen.

---

## Åtgärdspunkter

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| 1 | Use case-spec: hårdgjordyta och dagvatten | Lena | Nästa möte |
| 2 | Behovsformulering: partikelmätning | [TBD] | [Datum] |
| 3 | Sammanställ fail case-avsnitt till statusrapport | Malin Lampa | [Datum] |
| 4 | Undersök grönytainventering som del av WS-20004 | Malin Lampa | [Datum] |
| 5 | Behovsverifiering + datakartläggning: skogssammansättning (löv/barr) | [TBD] | [Datum] |
| 6 | Notera presentationskomplexitet som designrisk i frontend/UI-arbetet | Malin Lampa | [Datum] |
