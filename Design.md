# Design.md — Mobilidade em Braga (Visit Braga)

## Overview

**Mobilidade em Braga** is the official tourist mobility portal for the Municipality of Braga (Divisão de Turismo — DAET). It helps visitors plan how to travel to Braga and navigate the city easily across six languages (**PT**, **EN**, **ES**, **FR**, **DE**, **IT**), with live transit data, an interactive map, offline-first PWA caching, and zero reliance on GenAI APIs.

---

## Visual Direction & Design System

- **Braga Institutional Palette**: Deep granite-slate glass surfaces over full-bleed Braga photography, paired with a warm baroque gold accent (`#e2b866` / `#d4a64f`) for high contrast and civic identity.
- **Map Basemap & Contrast Hierarchy**:
  - **Carto Claro (Positron)** is the default map style (with switcher for Voyager, Dark Matter, Satellite, and OpenStreetMap).
  - **Historic Center Pedestrian Zone**: Smooth Royal Violet (`#7c3aed` / `#8b5cf6`) polygon.
  - **TUB Bus Stops**: Cyan bus pins with micro-tags (`L2`, `L23`, `L88`, `L5`, `L50`, `88/23`) for key stops, plus fast Leaflet Canvas dot layer for the full city network.
  - **Parking Distinction**: Emerald `SUB` / `0€` pins for underground/covered car parks vs. blue EUB metered streets and blue `€` pins for paid surface lots.
- **Operator Identity**: Real operator logos under `/public/logos/` with automatic icon fallback (`initLogoFallbacks`).

---

## Key Features

1. **Home Dashboard & Quick Access**:
   - Generic, clutter-free descriptions under the two main sections (*Viajar para Braga* and *Na Cidade*).
   - Global instant search bar (`homeSearch.js`) across all city mobility services, stops, landmarks, and guides.
   - Contextual Sunday/holiday "Hoje o estacionamento à superfície é gratuito!" pill (`homeDashboard.js`).
   - 1-tap quick shortcuts (*Perto de mim*, *Próximo TUB*, *Bom Jesus & Sameiro*, *Estacionar agora*, *Aeroporto OPO ↔ Braga*, *Mapa de Braga*).
2. **Real-Time TUB Urban Buses (`tubLive.js`, `tubPlanner.js`, `tubFavorites.js`)**:
   - Live/scheduled departures per stop (`Por Paragem`), route planner (`Destino`), and active circulating lines (`Linhas Ativas`).
   - Saved favorite stops in `localStorage` with quick-access strip and offline last-saved snapshot fallback.
3. **Interactive Full-Screen Braga Map (`bragaMap.js`)**:
   - 3-mode TUB stop density selector to avoid visual clutter: **Principais** (default, 14 curated stops including `Rotunda Estação I · Linha 2` outside Braga CP station, Av. da Liberdade L2 & L23, Rua do Raio L88, Estádio Municipal L5, and Mosteiro de Tibães L50), **Mais próximas** (18 closest stops to Braga GPS or map center), and **Todas** (full ~1,887-stop GTFS Braga network on Canvas).
   - Tapping any TUB stop immediately displays which bus lines pass at that stop plus the next 3 departures directly inside the bottom sheet (with 1-tap jump to full live schedules).
   - Clear separation between **Parques Subterrâneos** (11 underground/covered parks including **Parque Estação CP (Subterrâneo)** with CP passenger discount note) and **Pago à Superfície** (53 official EUB metered streets + surface lot + EUB office).
   - Smooth Historic Center pedestrian zone polygon and route polyline rendering from the TUB planner / Sanctuaries widget.
4. **Live CP Trains & Arrival Guide (`trainsLive.js`)**:
   - Live Porto ↔ Braga CP departures with direction toggle.
   - Multi-origin arrival comparator (OPO Airport, Porto, Lisboa, Vigo/Galiza) and station last-mile cards jumping directly to **Rotunda Estação I (CP)** or **Norton Matos (CCTB)**.
5. **Sanctuaries Live (`sanctuariesLive.js`)**:
   - Outbound & return live departures for **Bom Jesus** (Line 2) and **Sameiro** (Line 88 weekdays / Line 23 weekends & holidays), funicular info, and 1-tap "Ver trajeto no mapa".
6. **Tolls, Taxis/TVDE & Parking**:
   - Dedicated *Portagens e Pagamentos* guide (manual tolls, electronic ex-SCUT gantries, EasyToll, TollCard, Via Verde/Via T/Télépéage, official road signs).
   - Clear split between **Táxis** (direct `tel:` links) and **Serviços TVDE** (Bolt, POP, Uber).
   - *Parquímetros Exteriores* tariffs (`0,25€/15m`, `1,00€/1h`, `2,00€/2h`) and mobile payment apps (Via Verde Estacionar, iParque Driver).
   - Context-aware mobility alerts (`mobilityAlerts.js`) combining `/api/tub/alerts` and editable `/public/data/alerts.json`.
   - Native Web Share / clipboard helper with toast feedback (`share.js`).
   - Day trips from Braga and accessibility (PMR & strollers) guides.

---

## Architecture & Module Map

Served by Express (`server.js`) on port `3000` locally and by Vercel Serverless Functions (`/api/tub.js`, `vercel.json`) in production.

### Core & Static Data
| File | Responsibility |
| --- | --- |
| `/index.html` | Semantic HTML5 shell, all sections (`#section-home`, `#section-arrive`, `#section-around`, `#section-map`, `#section-parking`), accessible modals, bottom nav bar, and inline map controls (`#map-tub-mode-bar`, `#map-sheet-lines`). |
| `/public/css/app-shell.css` | App shell layout, full-screen map controls, `#map-tub-mode-bar`, `#map-sheet-lines`, bottom sheet, and responsive styles. |
| `/public/css/enhancements.css` | Component enhancements for live widgets, alerts, search, and accessibility. |
| `/public/data/map-zones.json` | Smooth Historic Center pedestrian perimeter polygon, pedestrian streets, and 53 official EUB paid surface parking streets. |
| `/public/data/alerts.json` | Editable static multilingual mobility alerts with optional context `scopes`. |
| `/manifest.json` | PWA Web App Manifest with `192x192`, `512x512` (`any`), and `512x512` (`maskable`) icons. |
| `/sw.js` | Service Worker (`braga-mobility-v28`) bypassing `/api/*`, serving HTML/JS/CSS/JSON network-first with offline fallback, and caching static images/logos/icons cache-first. |
| `/vercel.json` | Vercel rewrite rules routing `/api/tub/:path*` to the serverless function and preventing stale SW caching. |

### Server & API Layer
| File | Responsibility |
| --- | --- |
| `/server.js` | Express server on port `3000` mounting `/api/tub`, protecting server/config files and dotfiles, and serving the PWA. |
| `/api/tub.js` | Vercel serverless entry point mounting `createTubRouter()`. |
| `/server/tubRoutes.js` | Validated Express REST router with `logRouteCall` structured info logging for `GET /featured-stops`, `/all-stops`, `/stops`, `/places`, `/plan`, `/departures`, `/lines`, `/trip`, `/trains`, and `/alerts`. |
| `/server/tubMobilityService.js` | Upstream Transitous MOTIS / official Braga GTFS integration, Haversine sorting, bounds validation, caching, departure/trip normalization, full stop list (`getAllTubMapStops`), CP trains, alerts, and `planTubJourney`. |
| `/.env.example` | Optional server-side env vars (`TUB_MOBILITY_API_URL`, `TUB_MOBILITY_API_KEY`). |

### Client Modules (`/public/js/`)
| File | Responsibility |
| --- | --- |
| `config.js` | Centralized config: 6 supported languages, `localStorage` keys (including `braga_map_style_v2`), default map style (`light`), hash routes, TUB defaults, operator logos, PWA inventory, and external URLs. |
| `logger.js` | Structured `console.info` logger (`logCall`) stripping inline binary/data URLs. |
| `translations.js` | Core dictionary (`PT`, `EN`, `ES`, `FR`) + DOM bindings. |
| `translationsExtra.js` | Core dictionary (`DE`, `IT`). |
| `translationsTourism.js` | Tourism, live trains, sanctuaries, interactive map (`Principais / Mais próximas / Todas`, live stop lines, parking labels), day trips, accessibility, and app-shell strings across all 6 languages. |
| `i18n.js` | Language detection, persistence, DOM/meta/placeholder localization, and switcher. |
| `main.js` | Application bootstrap wiring all modules and lifecycle hooks. |
| `navigation.js` | View switching across Home, Arrive, Around, Map, and Parking with history sync. |
| `accordions.js` | Exclusive accordion toggling and live inline item counts. |
| `search.js` | Accent-insensitive filtering inside *Viajar para Braga* and *Na Cidade*. |
| `homeSearch.js` | Unified global Home search across all app sections and keywords. |
| `homeDashboard.js` | Home Sunday/holiday free surface parking notice pill. |
| `nearbyMe.js` | 1-tap GPS *Perto de mim* panel (nearest TUB stop, underground/covered car park, landmarks). |
| `bragaMap.js` | Leaflet interactive map, Carto Light default, 3-mode TUB filter, live bus lines in bottom sheet, parking distinction, pedestrian zone, GPS locate, and route polylines. |
| `tubApiClient.js` | Abortable browser API client for all `/api/tub/*` endpoints with structured info logging. |
| `tubLive.js` | Live TUB departures, active lines, trip details, GPS stop lookup, and offline snapshots. |
| `tubPlanner.js` | Point-to-point TUB route planner with autocomplete, landmark chips, swap, and map jump. |
| `tubFavorites.js` | Validated `localStorage` favorite TUB stops manager and quick-access strip. |
| `trainsLive.js` | Live CP Porto ↔ Braga departures, origin comparator, and station last-mile links. |
| `sanctuariesLive.js` | Live Bom Jesus & Sameiro outbound/return widget with funicular tips and map link. |
| `mobilityAlerts.js` | Context-scoped alerts banner merging API and editable `/public/data/alerts.json`. |
| `parkingModal.js` | Free surface parking holiday/Sunday detector and parking modal helpers. |
| `guideModal.js` | Accessible offline Quick Mobility Guide modal. |
| `privacyModal.js` | Accessible GDPR Privacy Policy modal. |
| `pwa.js` | Service Worker registration, install prompt handling, iOS instructions, offline banner. |
| `share.js` | Web Share API / clipboard fallback with toast notifications. |
| `loader.js` | Resilient background photo splash preloader. |

### Verification
| File | Responsibility |
| --- | --- |
| `/scripts/test.mjs` | Non-destructive read-only test suite (`node scripts/test.mjs`) validating 6-language parity, DOM IDs, operator logos, PWA manifest/SW/icons, TUB validators/normalizers, external HTTPS links, and security attributes. |
