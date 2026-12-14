# Havørredkort

A sea trout map of the Danish coast for the phone: aerial photos (GeoDanmark spring orthophoto via Datafordeler)
over a detailed coastline, and a Layers menu (top right) with live DMI wind arrows (Open-Meteo), sea current and
water temperature (DMI DKSS ocean model), protection zones,
your position (GPS) with a compass that shows which way you face, fishing spots, a catch log with minimum-size and closed-season checks, and
areas saved for offline use on the beach.
Hold a finger on the map for a menu with **Water level** (DMI forecast and nearest tide gauge) and **Add spot**.

## Install on Android
1. Open the GitHub Pages address of this repository in Chrome.
2. Tap **Install app** (or Chrome menu → *Add to home screen* / *Install app*).
3. In the app, under **Aerial photos & offline**, paste your Datafordeler API key. It is stored only on the phone.

## Data and privacy
- Spots and catches can sync to a **separate private repository** (e.g. `havorredkort-data`, file `spots.json`) with a
  fine-grained token limited to that repository (*Contents: Read and write*). The token is stored only in the browser;
  nothing personal is ever stored in this public repository.
- No API key, spots or catches are stored in this repository. Spots and catches live in the phone's browser storage;
  use **Copy all data** for backups and **Import** to move them between devices.
- Coastline © OpenStreetMap contributors (ODbL). Aerial photos: GeoDanmark / Klimadatastyrelsen via Datafordeler.
  Overview map when zoomed out, and the fill where the aerial photo has no picture (open water): Sentinel-2 cloudless – https://s2maps.eu by EOX IT Services GmbH
  (contains modified Copernicus Sentinel data), CC BY-NC-SA 4.0, personal non-commercial use.
  Wind: Open-Meteo, DMI HARMONIE model (forecast points, spot pages, zoomed out); from zoom 9 the arrows come straight from
  DMI's HARMONIE DINI 2 km grid (opendataapi.dmi.dk, harmonie_dini_sf, CC BY 4.0). Sea current and water temperature: DMI DKSS storm surge/ocean model via
  DMI's open data API (opendataapi.dmi.dk, CC BY 4.0, no key); backup: Open-Meteo marine API (Météo-France, ~8 km grid).
  Water level: DKSS sea-mean-deviation for the nearest sea cell, and the nearest DMI / Coastal Authority tide gauge
  (oceanObs API, sealev_dvr or sea_reg, cm on DVR90).
  The DKSS values are model values, not measurements, and are least reliable close to the shore.
  Protection zones (fredningsbælter): Fiskeristyrelsen's official map service (ArcGIS feature layer "Fredningsbælter");
  always check signs and the current executive order on site. Map library: Leaflet (BSD-2-Clause, see `vendor/LEAFLET-LICENSE`).
