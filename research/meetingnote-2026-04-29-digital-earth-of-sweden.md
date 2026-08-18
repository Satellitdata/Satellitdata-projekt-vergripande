# Mötesnotering – Workshop med Digital Earth of Sweden

**Datum:** 2026-04-29  
**Typ:** Workshop  
**Plats/Format:** [Fysiskt / Digitalt / Hybrid]  
**Mötestid:** [HH:MM – HH:MM]  
**Deltagare:**  
| Namn | Roll | Org |
|------|------|-----|
| [Namn] | [Roll] | Digital Earth of Sweden |
| [Namn] | [Roll] | [Org] |
| [Namn] | [Roll] | [Org] |

---

## Syfte och agenda

**Syfte:** [Beskriv workshopens syfte]

**Agendapunkter:**
1. [Punkt 1]
2. [Punkt 2]
3. [Punkt 3]

---

## Diskussion

### 1. True Color-komposit i satellitdata

- **True color** återskapar en naturlig, ögonliknande bild genom att kombinera tre spektrala band:
  - **R (Röd)** = Band 4
  - **G (Grön)** = Band 3
  - **B (Blå)** = Band 2
- Bandkombinationen R=B4 / G=B3 / B=B2 används i bl.a. **Sentinel-2** och **Landsat 8/9**.
- True color är grunden för visuell tolkning och utgångspunkt för mer avancerade kompositer (t.ex. false color, NDVI, infraröd).
- [Ytterligare noteringar från diskussionen]

---

### 2. openEO – API-åtkomst till data och infrastruktur

- **openEO** är ett öppet API-ramverk för att komma åt, bearbeta och analysera satellitdata direkt i leverantörens infrastruktur.
- Möjliggör att **bearbeta data nära källan** (compute-to-data) istället för att ladda ned stora datamängder lokalt.
- Digital Earth of Sweden erbjuder/exponerar openEO-endpoint för åtkomst till sitt datalager.
- Användaren kan skicka processgraf (workflow) via API och få tillbaka resultat – t.ex. NDVI, kompositer, tidsserier.
- **Repository / kodåtkomst:** [länk eller referens till repo/dokumentation]
- Relevanst för RECON: möjliggör skalbar bearbetning av EO-data utan att bygga egen infrastruktur.

**Kodexempel – anslutning och ladda datacube:**

```python
import openeo

connection = openeo.connect("https://openeo.digitalearth.se")

# Area of Interest (AOI)
aoi = {
    "type": "Polygon",
    "coordinates": [[[lon_min, lat_min], [lon_max, lat_min], [lon_max, lat_max], [lon_min, lat_max], [lon_min, lat_min]]]
}

# Tidsperiod
timespan = ["2024-06-01", "2024-08-31"]

# Ladda datacube – Sentinel-2 MSI Level-2A
datacube = connection.load_collection(
    collection_id="S2-MSI-L2A",
    spatial_extent=aoi,
    temporal_extent=timespan,
)
```

- **Collection:** `S2-MSI-L2A` = Sentinel-2 MultiSpectral Instrument, atmosfäriskt korrigerad (Bottom of Atmosphere)
- AOI definieras som GeoJSON-polygon med koordinater i WGS84
- Tidsperiod anges som `[start, slut]` i ISO 8601-format

**Ladda ned rött band (Band 4):**

```python
# Filtrera till enbart rött band (B04)
red_band = datacube.filter_bands(["B04"])

# Spara som GeoTIFF och ladda ned
red_band.download("red_band.tiff", format="GTiff")
```

- `filter_bands` väljer ut ett eller flera band ur datacuben
- `download` kör hela processgrafiken i DES-infrastrukturen och hämtar resultatet lokalt
- Alternativt format: `"netCDF"` för tidsserier med flera tidssteg
- [Ytterligare noteringar från diskussionen]

---

### 3. Kombinera spektrala band – per-pixel-kvoter för att lyfta fram specifika features

- Satellitbilder kan kombineras matematiskt på pixelnivå för att **förstärka specifika markegenskaper** som vegetation, vatten, urbana ytor.
- Principen är **per-pixel-kvoter**: normaliserade index som minskar brus från t.ex. belysningsvariationer.

**SATDES Task 1 – NDVI i Digital Earth of Sweden:**

NDVI (Normalized Difference Vegetation Index) mäter vegetationshälsa:

$$NDVI = \frac{NIR - Red}{NIR + Red} = \frac{B08 - B04}{B08 + B04}$$

Värden: -1 → 1 (högt värde = tät, frisk vegetation)

```python
# Filtrera till NIR (B08) och Röd (B04)
bands = datacube.filter_bands(["B04", "B08"])

# Beräkna NDVI via reduce_dimension (band-axeln)
ndvi = bands.reduce_dimension(
    dimension="bands",
    reducer=lambda data, ctx: (data.array_element("B08") - data.array_element("B04"))
                             / (data.array_element("B08") + data.array_element("B04"))
)

# Ladda ned resultat
ndvi.download("ndvi.tiff", format="GTiff")
```

- NIR = **Band 8** (B08), Röd = **Band 4** (B04) i Sentinel-2
- `reduce_dimension` kollapsar band-dimensionen till ett single-band NDVI-lager
- Exekveras i DES-infrastrukturen – ingen lokal beräkning av hela datacuben krävs
- [Ytterligare noteringar från diskussionen]

---

### 4. Solstrålning, absorption, spridning och TOA-radians

**Grundprincip – hur satellitkameran "ser" marken:**

```
Sol → [atmosfär: absorption + spridning] → mark → [atmosfär: absorption + spridning] → sensor
```

| Begrepp | Förklaring |
|---------|------------|
| **Solstrålning (irradians)** | Inkommande elektromagnetisk energi från solen, varierar med våglängd (solspektrum) |
| **Absorption** | Atmosfäriska gaser (H₂O, CO₂, O₃) absorberar specifika våglängder – skapar "atmosfäriska fönster" |
| **Spridning (scattering)** | Rayleigh-spridning (korta våglängder, blå himmel) och Mie-spridning (aerosoler) diffunderar ljuset |
| **TOA-radians** | Det sensorn faktiskt mäter – reflekterat ljus *inklusive* atmosfärens påverkan, innan korrigering |
| **BOA / Surface Reflectance** | Markens faktiska reflektans efter atmosfärisk korrigering – vad S2-MSI-L2A levererar |

**TOA Reflektans:**

$$\rho_{TOA} = \frac{\pi \cdot L_{TOA} \cdot d^2}{E_{sun} \cdot \cos(\theta_s)}$$

där $L_{TOA}$ = uppmätt radians, $d$ = jord-sol-avstånd, $E_{sun}$ = soloirradians, $\theta_s$ = solzenitvinkeln

- **L1C** (Sentinel-2) = TOA-reflektans – ej korrigerad för atmosfär
- **L2A** (Sentinel-2) = BOA-reflektans – atmosfäriskt korrigerad med algoritmen **Sen2Cor**
- För analytiska index (NDVI etc.) bör alltid **L2A** användas – annars påverkar aerosoler och vattenånga resultaten

**Öppna algoritmer som förbättrar L2A-produkten för Sentinel-plattformen:**

| Algoritm | Beskrivning |
|----------|-------------|
| **Sen2Cor** | ESA:s officiella öppna algoritm, S2 L1C → L2A, atmosfärisk korrigering (Python/SNAP) |
| **FORCE** | Framework for Operational Radiometric Correction for Environmental monitoring – storskalig ARD-pipeline för Sentinel-2 + Landsat, inkl. BRDF- och topografisk korrigering |
| **sen2like** | ESA öppen källkod – harmoniserar Sentinel-2 och Landsat 8/9 till gemensam L2A-standard med BRDF-korrigering |
| **ACOLITE** | Öppen algoritm (RBINS) optimerad för atmosfärisk korrigering av kust- och inlandsvatten |

- **FORCE** är vanlig i nordisk kontext och producerar **Analysis Ready Data (ARD)** direkt
- Förbättringar utöver standard Sen2Cor: BRDF-normalisering, topografisk korrigering, förbättrad molnmaskering
- Digital Earth of Sweden levererar L2A via Sen2Cor – komplettering med FORCE/sen2like ger bättre jämförbarhet över tid och rum
- [Ytterligare noteringar från diskussionen]

---

### 5. Reflektanstyper – hur ytor återkastar ljus mot sensorn

| Typ | Beteende | Exempel |
|-----|----------|---------|
| **Diffus reflektor** (Lambertsk) | Sprider inkommande ljus jämnt i alla riktningar – lika ljusstark oavsett betraktningsvinkel | Torr sand, vegetation, jord |
| **Spekulär reflektor** | Reflekterar ljuset i en specifik riktning (infall = utfall) – spegelbeteende | Stilla vattenyta, is, glas |
| **Hörnreflektor** (corner reflector) | Tre vinkelräta ytor reflekterar radarsignalen rakt tillbaka mot sensorn – ger extremt starkt SAR-eko | Byggnader, metallkonstruktioner, kalibreringstargets för SAR |

**Implikationer för fjärranalys:**

- **Diffusa reflektorer** fungerar bra i optisk fjärranalys – NDVI och spektrala index bygger på Lambertsk antagelse
- **Spekulärer** skapar glansartefakter i optiska bilder (sun glint över hav) – måste maskeras
- **BRDF-korrigering** (i FORCE/sen2like) kompenserar för att ingen yta är perfekt Lambertsk – reflektansen varierar med sol- och betraktningsvinkel
- **Hörnreflektorer** används aktivt i **SAR-kalibrering** (t.ex. Sentinel-1) och syns som punktformiga starka returner i radar-imagery
- [Ytterligare noteringar från diskussionen]

---

### 6. Use case – Urban grönstatistik

**Syfte:** Kartlägga och följa upp andelen grönyta i urbana miljöer med hjälp av satellitdata – stöd för kommunal planering, klimatanpassning och biologisk mångfald.

**Metod:**

1. Ladda Sentinel-2 L2A-datacube för aktuellt stadsområde
2. Beräkna **NDVI** per pixel → klassificera vegetation (t.ex. NDVI > 0,3 = grönyta)
3. Alternativt: **EVI** (Enhanced Vegetation Index) eller **NDRE** (röd kant) för mer robust klassificering i tät urban miljö
4. Kombinera med **markanvändningsdata** (t.ex. Lantmäteriets GSD-Fastighetskartan) för att skilja på parker, gatuträd, privata trädgårdar
5. Aggregera statistik per stadsdelsgräns / fastighet

**Nyckelindex:**

| Index | Formel | Användning |
|-------|--------|------------|
| NDVI | $(B08 - B04) / (B08 + B04)$ | Generell vegetationstäthet |
| EVI | $2.5 \cdot \frac{B08 - B04}{B08 + 6 \cdot B04 - 7.5 \cdot B02 + 1}$ | Minskar mättnadseffekt i tät vegetation |
| NDRE | $(B08 - B05) / (B08 + B05)$ | Känsligare för klorofyllhalt |

**Koppling till DES / openEO:**

```python
# Exempel: NDVI-baserad grönklassificering per stad
datacube = connection.load_collection(
    "S2-MSI-L2A",
    spatial_extent=aoi,          # stadens bounding box
    temporal_extent=["2024-06-01", "2024-08-31"],
    bands=["B04", "B08"]
)

ndvi = datacube.reduce_dimension(
    dimension="bands",
    reducer=lambda d, _: (d.array_element("B08") - d.array_element("B04"))
                        / (d.array_element("B08") + d.array_element("B04"))
)

# Klassificera: 1 = grönyta (NDVI > 0.3), 0 = ej grönyta
green = ndvi.apply(lambda x, _: x > 0.3)
green.download("urban_green.tiff", format="GTiff")
```

- Resultat kan visualiseras i t.ex. QGIS eller integreras i kommunala GIS-system
- Tidsserier möjliggör uppföljning av **grönyteutveckling år för år**
- Relevant för EU:s **Nature Restoration Law** och kommunala **klimatanpassningsplaner**
- [Ytterligare noteringar från diskussionen]

---

## Slutsatser

- [Slutsats / insikt]
- [Slutsats / insikt]

---

## Åtgärdspunkter

| # | Åtgärd | Ansvarig | Deadline |
|---|--------|----------|----------|
| 1 | [Åtgärd] | [Namn] | [Datum] |
| 2 | [Åtgärd] | [Namn] | [Datum] |

---

## Nästa steg

- [Nästa steg]
- [Nästa steg]

---

*Antecknat av: [Namn]*
