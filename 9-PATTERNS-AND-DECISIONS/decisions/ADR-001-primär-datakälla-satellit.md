# ADR-001 – Primär datakälla: satellitdata

**Status:** Beslutad  
**Datum:** 2026-05-29  
**Beslutsfattare:** RECON-gruppen (behovsworkshop 2026-05-29)

---

## Kontext

RECON syftar till att etablera ett dataflöde av geospatial observationsdata till kommunal verksamhet i Sundsvall. Flera typer av observationsdata diskuterades under behovsinventering och workshoparbete: satellitdata, drönare/flyg (UAV/UAS, flygfotografering) och markbundna sensorer (IoT, fältsensorer).

Projektet behöver ett tydligt tekniskt fokus för att kunna leverera värde inom rimlig tid och med tillgängliga resurser.

## Beslut

**RECON fokuserar tekniskt arbete primärt på satellitdata som datakälla.**

Drönare/flyg och markbundna sensorer ligger utanför det primära tekniska scopet. Dessa kan nämnas som komplement i use case-beskrivningar men ska inte styra teknisk arkitektur, integrationsmönster eller utvecklingsinsatser.

## Motivering

- **Täckning och kontinuitet:** Satellitdata (Sentinel, Planet, ICEYE m.fl.) ger konsistent täckning över hela kommunen utan logistisk insats.
- **Kostnadsbild:** Fritt tillgänglig data (Copernicus/Sentinel) minimerar driftskostnad för kontinuerlig insamling.
- **Nationell och nordisk relevans:** Satellitbaserade metoder är direkt överförbara till andra kommuner – stärker Movium- och SLU-argumenten om generaliserbarhet.
- **Mognadsgrad:** Etablerade processorkedjor och produkter finns (ESA, Copernicus Services, ICEYE, Planet).
- **Framtidssäkerhet:** Svensk och europeisk satellitkapacitet ökar (Sentinel Next Gen, svenska försvarsatelliter, ICEYE SAR).

## Konsekvenser

- Integrationsmönster, datapipelines och arkitekturbyggblock dimensioneras för satellitdatans egenskaper (GeoTIFF, COG, STAC, stor volym, regelbunden cadence).
- Markbundna sensorer (t.ex. fuktsensorer för 2.15) kan integreras som komplement på sikt, men kräver ett separat arkitekturbeslut.
- Drönare/flyg kan användas för verifiering och validering i fält, men ingår inte i den automatiserade datakedjan.
- Use case som inte kan tillgodoses med satellitdata (t.ex. 2.17 buller, 2.18 skötselytor som intern datafråga) plockas ur satellitportföljen och hanteras separat.

## Relaterade beslut

- Se also: use case-prioritering från [meetingnote-2026-05-29-behovsworkshop.md](../../../research/meetingnote-2026-05-29-behovsworkshop.md)
