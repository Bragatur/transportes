/**
 * Feature: Integrated Full-Screen Braga Mobility Map (Leaflet + CartoDB Positron Light default)
 *
 * Powers the dedicated `#section-map` full-screen app tab (accessible directly
 * from the bottom navigation bar, Home shortcut, or "Ver trajeto no mapa" inside
 * the TUB planner & sanctuaries widget):
 * - CartoDB Light (Positron) default basemap with Voyager, Dark, Satellite & OSM switcher
 * - Interactive slide-up Bottom Sheet when tapping any stop, landmark, or car park
 * - Tapping ANY TUB stop immediately loads & displays which bus lines serve that stop
 *   plus the next live departures (and 1-tap jump to full TUB live timetables)
 * - 3-mode TUB stop density selector to avoid visual clutter:
 *     1) `tourist` (default): 14 key tourist & hub stops with bus icon + line tag
 *     2) `nearby`: nearest TUB stops around user's Braga GPS position or map center
 *     3) `all`: complete Braga TUB bus network (~1,887 GTFS stops via fast Leaflet Canvas)
 * - Clear visual & semantic separation between Underground Car Parks (emerald `SUB`/`0€` pins)
 *   and Paid Surface Parking (53 official blue EUB metered streets + surface paid lots)
 * - Smooth Historic Center pedestrian zone polygon highlighted in high-contrast Royal Violet
 * - User's live GPS position ("Onde estou") & planned TUB bus route polyline visualization
 *
 * Security & Accessibility:
 * - Zero `innerHTML` on dynamic data (bottom sheet & bus line pills use `textContent`).
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { TRANSLATIONS } from './translations.js';
import { shareTransitInfo } from './share.js';
import { isFreeSurfaceParkingDay } from './parkingModal.js';
import { fetchAllBragaTubStops, fetchTubDepartures } from './tubApiClient.js';

const BRAGA_CENTER = [41.5512, -8.4229];
const BRAGA_BOUNDS = { minLat: 41.4, maxLat: 41.7, minLon: -8.65, maxLon: -8.25 };
const STOP_LINES_CACHE_TTL_MS = 90000;
const NEARBY_STOPS_LIMIT = 18;

const MAP_POINTS = {
  tub: [
    { id: 'pt-Transportes-Urbanos-de-Braga_146', name: 'Central I (Av. Central)', lat: 41.55187, lon: -8.419851, infoKey: 'tubSpotCentral', knownLines: ['2', '7', '43'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_144', name: 'Central III (Av. Central · L5 / L2 / L23)', lat: 41.551865, lon: -8.421146, infoKey: 'tubSpotCentralEstadio', tag: 'L5·L2', knownLines: ['2', '5', '23', '94'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_110', name: 'Liberdade (25 de Abril · Linha 2)', lat: 41.547802, lon: -8.421009, infoKey: 'tubSpotLiberdade2', tag: 'L2', knownLines: ['2', '45', '95'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_111', name: 'Liberdade (Igreja S. Lázaro · Linha 23)', lat: 41.546856, lon: -8.42046, infoKey: 'tubSpotLiberdade23', tag: 'L23', knownLines: ['23', '7', '18', '20', '41', '74', '89'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_286', name: 'Raio (João Penha · Linha 88)', lat: 41.549164, lon: -8.421299, infoKey: 'tubSpotRaio88', tag: 'L88', knownLines: ['88', '7', '18', '20', '58', '59'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_185', name: 'Conde Agrolongo II (Tibães L50 / Estádio L5)', lat: 41.55282, lon: -8.426919, infoKey: 'tubSpotAgrolongoTibaes', tag: 'L50', knownLines: ['50', '5', '2'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_41', name: 'Rotunda Estação I (Estação CP · Linha 2)', lat: 41.5491, lon: -8.43406, infoKey: 'tubSpotEstacao2', tag: 'L2', knownLines: ['2', '87', '89', '90', '91', '93', '95', '96'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_1975', name: 'Norton Matos (CCTB)', lat: 41.55526, lon: -8.42485, infoKey: 'tubSpotBusTerminal' },
    { id: 'pt-Transportes-Urbanos-de-Braga_1', name: 'Bom Jesus (Linha 2)', lat: 41.5546, lon: -8.3775, infoKey: 'tubSpotBomJesus', tag: 'L2', knownLines: ['2'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_1051', name: 'Santuário Sameiro (L88 / L23)', lat: 41.54026, lon: -8.36829, infoKey: 'tubSpotSameiro', tag: '88/23', knownLines: ['88', '23'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_193', name: 'S. Martinho · Estádio Municipal (Linha 5)', lat: 41.564133, lon: -8.432605, infoKey: 'tubSpotEstadioStop', tag: 'L5', knownLines: ['5'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_1310', name: 'Mosteiro IV · Mosteiro de Tibães (Linha 50)', lat: 41.55837, lon: -8.478361, infoKey: 'tubSpotTibaesStop', tag: 'L50', knownLines: ['50'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_370', name: 'Universidade do Minho', lat: 41.55758, lon: -8.39757, infoKey: 'tubSpotUminho', knownLines: ['7', '43'] },
    { id: 'pt-Transportes-Urbanos-de-Braga_2029', name: 'Hospital de Braga', lat: 41.5688, lon: -8.40166, infoKey: 'tubSpotHospital', knownLines: ['7', '43', '90'] }
  ],
  spots: [
    { name: 'Posto de Turismo (Visit Braga)', lat: 41.55132, lon: -8.42321, infoKey: 'spotTouristOfficeSub' },
    { name: 'Sé de Braga (Catedral)', lat: 41.54994, lon: -8.42694, infoKey: 'spotHistoricCenterSub' },
    { name: 'Arco da Porta Nova', lat: 41.55046, lon: -8.42937, infoKey: 'spotHistoricCenterSub' },
    { name: 'Jardim de Santa Bárbara', lat: 41.5511, lon: -8.42595, infoKey: 'spotHistoricCenterSub' },
    { name: 'Forum Braga (Altice Forum)', lat: 41.54075, lon: -8.42275, infoKey: 'tubSpotForum' },
    { name: 'Mosteiro de Tibães', lat: 41.55595, lon: -8.47892, infoKey: 'tubSpotTibaes' }
  ],
  undergroundParking: [
    {
      name: 'Parque Avenida Central',
      address: 'Av. Central 72–76 · Centro Histórico',
      lat: 41.55172,
      lon: -8.42183,
      freeCommercial: false
    },
    {
      name: 'Parque Campo da Vinha',
      address: 'Praça Conde de Agrolongo 83 · Centro',
      lat: 41.55219,
      lon: -8.42753,
      freeCommercial: false
    },
    {
      name: 'Parque Praça do Município',
      address: 'Praça do Município · Centro Histórico',
      lat: 41.5506,
      lon: -8.4285,
      freeCommercial: false
    },
    {
      name: 'Parque Liberdade Street Fashion',
      address: 'Av. da Liberdade / Rua do Raio',
      lat: 41.54874,
      lon: -8.42224,
      freeCommercial: false
    },
    {
      name: 'Parque São Lázaro',
      address: 'Largo de São Lázaro · Av. da Liberdade',
      lat: 41.54794,
      lon: -8.42234,
      freeCommercial: false
    },
    {
      name: 'Parque São Marcos',
      address: 'Largo de Carlos Amarante · São Marcos',
      lat: 41.54852,
      lon: -8.42392,
      freeCommercial: false
    },
    {
      name: 'Parque Visconde do Raio',
      address: 'Rua do Raio 209 · Palácio do Raio',
      lat: 41.5495,
      lon: -8.41907,
      freeCommercial: false
    },
    {
      name: 'Parque Praça da Galiza',
      address: 'Praça da Galiza · Junto à Central de Camionagem (CCTB)',
      lat: 41.55525,
      lon: -8.42494,
      freeCommercial: false
    },
    {
      name: 'Parque Sotto Mayor',
      address: 'Av. 31 de Janeiro / Sotto Mayor',
      lat: 41.54883,
      lon: -8.41206,
      freeCommercial: false
    },
    {
      name: 'Parque Estação CP (Subterrâneo)',
      address: 'Largo da Estação · Edifício da Estação (Piso -1) · Tarifa reduzida utentes CP',
      lat: 41.54815,
      lon: -8.43475,
      freeCommercial: false
    },
    {
      name: 'Parque Braga Parque',
      address: 'Quinta dos Congregados · Centro Comercial',
      lat: 41.5567,
      lon: -8.4046,
      freeCommercial: true
    }
  ],
  paidSurfaceLots: [
    {
      name: 'Parque Estação CP (Superfície)',
      address: 'Largo da Estação · Junto aos Comboios CP',
      lat: 41.54855,
      lon: -8.43365
    }
  ]
};

const FEATURED_TUB_IDS = new Set(MAP_POINTS.tub.map((pt) => pt.id));

/** Fallback perimeter if /public/data/map-zones.json has not loaded yet */
const FALLBACK_PEDESTRIAN_PERIMETER = [
  [41.55021, -8.42967],
  [41.55115, -8.42876],
  [41.55272, -8.42879],
  [41.55283, -8.42833],
  [41.5524, -8.42565],
  [41.5522, -8.42357],
  [41.5516, -8.41825],
  [41.55125, -8.41825],
  [41.55088, -8.42175],
  [41.54912, -8.42138],
  [41.54888, -8.42188],
  [41.54918, -8.42317],
  [41.54945, -8.42505],
  [41.54791, -8.42641],
  [41.54852, -8.42748],
  [41.54953, -8.42893]
];

const EUB_OFFICE = {
  lat: 41.55265,
  lon: -8.42825,
  url: 'https://eub.pt/'
};

let mapInstance = null;
let currentBasemapLayer = null;
let activeStyleKey = APP_CONFIG.map?.defaultStyle || 'light';
let layers = { tub: null, tubNearby: null, tubAll: null, spots: null, parking: null, paidParking: null, pedestrian: null, route: null, user: null };
let activeLayers = { tub: true, spots: true, parking: true, paidParking: true, pedestrian: true };
let tubStopMode = 'tourist'; // 'tourist' | 'nearby' | 'all'
let userCoords = null; // { lat, lon } when inside Braga
let mapZonesData = null;
let mapZonesPromise = null;
let allTubStopsData = null;
let allTubStopsPromise = null;
let tubCanvasRenderer = null;
let tubDotMarkers = [];
let selectedPin = null;
let stopLinesAbortController = null;
const stopLinesCache = new Map();
let onSelectTubStopCb = null;
let onNavigateToMapCb = null;

/**
 * Returns the midpoint coordinate of a polyline or polygon coordinate array.
 *
 * @param {Array<[number, number]>} coords - Coordinate array.
 * @returns {[number, number]} Midpoint [lat, lon].
 */
function getCoordsMidpoint(coords) {
  if (!Array.isArray(coords) || coords.length === 0) return BRAGA_CENTER;
  const mid = coords[Math.floor(coords.length / 2)];
  return Array.isArray(mid) && mid.length >= 2 ? [mid[0], mid[1]] : BRAGA_CENTER;
}

/**
 * Checks whether a coordinate pair falls within Braga municipality bounds.
 *
 * @param {number} lat - Latitude.
 * @param {number} lon - Longitude.
 * @returns {boolean} True when inside Braga bounds.
 */
function isInBraga(lat, lon) {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lon) &&
    lat >= BRAGA_BOUNDS.minLat &&
    lat <= BRAGA_BOUNDS.maxLat &&
    lon >= BRAGA_BOUNDS.minLon &&
    lon <= BRAGA_BOUNDS.maxLon
  );
}

/**
 * Computes approximate Haversine distance in whole meters between two coordinates.
 *
 * @param {number} lat1 - Origin latitude.
 * @param {number} lon1 - Origin longitude.
 * @param {number} lat2 - Target latitude.
 * @param {number} lon2 - Target longitude.
 * @returns {number} Distance in meters.
 */
function distanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

/**
 * Formats a distance in meters as a short human-readable string (e.g., "140 m", "1,2 km").
 *
 * @param {number} meters - Distance in meters.
 * @returns {string} Formatted distance.
 */
function formatDistance(meters) {
  if (!Number.isFinite(meters)) return '';
  if (meters < 1000) return `${meters} m`;
  return `${(meters / 1000).toFixed(1).replace('.', ',')} km`;
}

/**
 * Computes an appropriate canvas circleMarker radius for TUB stops at a given zoom level.
 *
 * @param {number} zoom - Current Leaflet map zoom level.
 * @returns {number} Circle radius in pixels.
 */
function getTubDotRadius(zoom) {
  if (zoom <= 11) return 2;
  if (zoom === 12) return 2.6;
  if (zoom === 13) return 3.6;
  if (zoom === 14) return 4.6;
  if (zoom === 15) return 5.8;
  return 7;
}

/**
 * Dynamically scales all canvas-rendered TUB stop dots when the user zooms in or out.
 *
 * @returns {void}
 */
function updateTubDotSizes() {
  if (!mapInstance || tubDotMarkers.length === 0) return;
  const radius = getTubDotRadius(mapInstance.getZoom());
  for (let i = 0; i < tubDotMarkers.length; i += 1) {
    tubDotMarkers[i].setRadius(radius);
  }
}

/**
 * Loads official EUB paid streets and Historic Center pedestrian zone geometry.
 *
 * @returns {Promise<object | null>} Loaded map zones data.
 */
function loadMapZonesData() {
  if (mapZonesData) return Promise.resolve(mapZonesData);
  if (mapZonesPromise) return mapZonesPromise;
  mapZonesPromise = fetch('/public/data/map-zones.json')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && Array.isArray(data.eubPaidStreets)) {
        mapZonesData = data;
        if (mapInstance) {
          populateLayers();
        }
      }
      return mapZonesData;
    })
    .catch(() => null);
  return mapZonesPromise;
}

/**
 * Loads the complete Braga TUB bus stops index (~1,887 stops) from `/api/tub/all-stops`
 * and populates whichever stop layer (`nearby` or `all`) is currently selected.
 *
 * @returns {Promise<Array<object> | null>} Loaded stops list.
 */
function loadAllTubStops() {
  if (Array.isArray(allTubStopsData) && allTubStopsData.length > 0) {
    if (tubStopMode === 'all') renderAllTubStopsLayer();
    if (tubStopMode === 'nearby') renderNearbyTubStopsLayer();
    return Promise.resolve(allTubStopsData);
  }
  if (allTubStopsPromise) return allTubStopsPromise;

  allTubStopsPromise = fetchAllBragaTubStops()
    .then((payload) => {
      if (Array.isArray(payload?.stops) && payload.stops.length > 0) {
        allTubStopsData = payload.stops;
        if (mapInstance) {
          if (tubStopMode === 'all') renderAllTubStopsLayer();
          if (tubStopMode === 'nearby') renderNearbyTubStopsLayer();
        }
      }
      return allTubStopsData;
    })
    .catch((err) => {
      logCall('loadAllTubStops:error', { message: err?.message || 'failed' });
      allTubStopsPromise = null;
      return null;
    });
  return allTubStopsPromise;
}

/**
 * Builds tile layer configurations for Light (default), Voyager, Dark, Satellite, and OSM basemaps.
 *
 * @returns {Record<string, { url: string, options: object }>} Basemap configs keyed by style name.
 */
function buildBasemapConfigs() {
  const key = APP_CONFIG.map?.cartoApiKey
    ? `?key=${encodeURIComponent(APP_CONFIG.map.cartoApiKey)}`
    : '';
  return {
    dark: {
      url: `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png${key}`,
      options: {
        maxZoom: 20,
        subdomains: 'abcd',
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }
    },
    voyager: {
      url: `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png${key}`,
      options: {
        maxZoom: 20,
        subdomains: 'abcd',
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }
    },
    light: {
      url: `https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png${key}`,
      options: {
        maxZoom: 20,
        subdomains: 'abcd',
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }
    },
    satellite: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      options: {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics'
      }
    },
    osm: {
      url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      options: {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
      }
    }
  };
}

/**
 * Loads the persisted map basemap style from `localStorage`, defaulting to `light`.
 *
 * @returns {string} Valid basemap style key.
 */
function loadSavedMapStyle() {
  try {
    const saved = window.localStorage.getItem(APP_CONFIG.storageKeys.mapStyle);
    if (saved && ['dark', 'voyager', 'light', 'satellite', 'osm'].includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return APP_CONFIG.map?.defaultStyle || 'light';
}

/**
 * Saves the selected map basemap style to `localStorage`.
 *
 * @param {string} styleKey - Basemap style key.
 * @returns {void}
 */
function saveMapStyle(styleKey) {
  try {
    window.localStorage.setItem(APP_CONFIG.storageKeys.mapStyle, styleKey);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Updates active visual and ARIA states on basemap switcher buttons.
 *
 * @returns {void}
 */
function syncStyleButtons() {
  const btns = document.querySelectorAll('.map-style-option[data-map-style]');
  btns.forEach((btn) => {
    const isActive = btn.dataset.mapStyle === activeStyleKey;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

/**
 * Applies the requested Leaflet basemap layer and optionally persists the choice.
 *
 * @param {string} styleKey - Basemap style key.
 * @param {{ persist?: boolean }} [options] - Persistence options.
 * @returns {void}
 */
function applyBasemap(styleKey, { persist = false } = {}) {
  const configs = buildBasemapConfigs();
  const target = configs[styleKey] ? styleKey : 'light';
  activeStyleKey = target;
  if (persist) {
    saveMapStyle(target);
  }
  syncStyleButtons();

  if (!mapInstance || !window.L) return;
  if (currentBasemapLayer) {
    mapInstance.removeLayer(currentBasemapLayer);
  }
  const cfg = configs[target];
  currentBasemapLayer = window.L.tileLayer(cfg.url, cfg.options).addTo(mapInstance);
  if (currentBasemapLayer.bringToBack) {
    currentBasemapLayer.bringToBack();
  }
}

/**
 * Returns the active language translation dictionary.
 *
 * @returns {Record<string, string>} Active translation map.
 */
function getDict() {
  const lang = (document.documentElement.lang || APP_CONFIG.defaultLang).slice(0, 2);
  return TRANSLATIONS[lang] || TRANSLATIONS[APP_CONFIG.defaultLang];
}

/**
 * Creates a circular Font Awesome Leaflet `divIcon` marker pin.
 *
 * @param {string} color - Background hex color.
 * @param {string} iconClass - Font Awesome icon class.
 * @returns {object | undefined} Leaflet icon instance.
 */
function createPinIcon(color, iconClass) {
  const L = window.L;
  if (!L) return undefined;
  return L.divIcon({
    className: 'braga-map-pin-wrap',
    html: `<span class="braga-map-pin" style="--pin-bg:${color}"><i class="${iconClass}" aria-hidden="true"></i></span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
}

/**
 * Creates a pin icon with a compact micro-tag (e.g., "SUB", "€", "L2", "L88")
 * so stop routes and parking types are distinguishable at a glance.
 *
 * @param {string} color - Background hex color.
 * @param {string} iconClass - Font Awesome icon class.
 * @param {string} microTag - Short static tag.
 * @returns {import('leaflet').DivIcon | undefined} Leaflet DivIcon instance.
 */
function createTaggedPinIcon(color, iconClass, microTag) {
  const L = window.L;
  if (!L) return undefined;
  return L.divIcon({
    className: 'braga-map-pin-wrap',
    html: `<span class="braga-map-pin braga-map-pin--tagged" style="--pin-bg:${color}"><i class="${iconClass}" aria-hidden="true"></i><span class="braga-map-pin-tag">${microTag}</span></span>`,
    iconSize: [32, 34],
    iconAnchor: [16, 17]
  });
}

/**
 * Safely renders the bus lines and next upcoming departures inside `#map-sheet-lines`
 * using `textContent` only (zero `innerHTML`).
 *
 * @param {HTMLElement} container - The `#map-sheet-lines` element.
 * @param {{ lines: string[], departures: Array<object>, loading?: boolean, error?: boolean }} state - Render state.
 * @returns {void}
 */
function renderStopLinesContent(container, { lines = [], departures = [], loading = false, error = false }) {
  const dict = getDict();
  container.replaceChildren();

  const sortedLines = [...new Set(lines.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true })
  );

  if (sortedLines.length > 0) {
    const heading = document.createElement('div');
    heading.className = 'map-sheet-lines-title';
    heading.textContent = dict.mapSheetLinesHeading;
    container.appendChild(heading);

    const badgesWrap = document.createElement('div');
    badgesWrap.className = 'map-sheet-lines-badges';
    sortedLines.forEach((line) => {
      const pill = document.createElement('span');
      pill.className = 'map-sheet-line-pill';
      pill.textContent = line;
      badgesWrap.appendChild(pill);
    });
    container.appendChild(badgesWrap);
  }

  if (loading) {
    const note = document.createElement('div');
    note.className = 'map-sheet-lines-note';
    note.textContent = dict.mapSheetLinesLoading;
    container.appendChild(note);
    return;
  }

  if (departures.length > 0) {
    const nextList = document.createElement('div');
    nextList.className = 'map-sheet-next-list';
    departures.slice(0, 3).forEach((dep) => {
      const row = document.createElement('div');
      row.className = 'map-sheet-next-row';

      const left = document.createElement('span');
      left.className = 'map-sheet-next-left';

      const lineTag = document.createElement('span');
      lineTag.className = 'map-sheet-line-pill';
      lineTag.textContent = dep.line || '?';

      const dest = document.createElement('span');
      dest.className = 'map-sheet-next-dest';
      dest.textContent = dep.headsign || dep.destination || dep.routeName || 'TUB';

      left.appendChild(lineTag);
      left.appendChild(dest);

      const eta = document.createElement('span');
      eta.className = 'map-sheet-next-eta';
      const minsText = Number.isFinite(dep.minutesUntil)
        ? dep.minutesUntil <= 0
          ? dict.tubNow || 'Agora'
          : `${dep.minutesUntil} min`
        : '';
      eta.textContent = minsText ? `${dep.departureTime} · ${minsText}` : dep.departureTime || '';

      row.appendChild(left);
      row.appendChild(eta);
      nextList.appendChild(row);
    });
    container.appendChild(nextList);
    return;
  }

  if (error && sortedLines.length === 0) {
    const note = document.createElement('div');
    note.className = 'map-sheet-lines-note';
    note.textContent = dict.mapSheetLinesError;
    container.appendChild(note);
    return;
  }

  if (!error && departures.length === 0) {
    const note = document.createElement('div');
    note.className = 'map-sheet-lines-note';
    note.textContent = dict.mapSheetLinesEmpty;
    container.appendChild(note);
  }
}

/**
 * Fetches live TUB bus lines & upcoming departures for a tapped map stop
 * and populates `#map-sheet-lines` with abort handling and short-lived caching.
 *
 * @param {string} stopId - Validated Braga TUB GTFS stopId.
 * @param {string[]} [knownLines=[]] - Known key routes for featured tourist stops.
 * @returns {void}
 */
function loadStopLinesForSheet(stopId, knownLines = []) {
  const container = document.getElementById('map-sheet-lines');
  if (!container) return;

  if (stopLinesAbortController) {
    stopLinesAbortController.abort();
    stopLinesAbortController = null;
  }

  if (!stopId) {
    container.style.display = 'none';
    container.replaceChildren();
    return;
  }

  container.style.display = 'block';

  const cached = stopLinesCache.get(stopId);
  if (cached && cached.expiresAt > Date.now()) {
    const mergedLines = [...knownLines, ...(cached.availableLines || [])];
    renderStopLinesContent(container, { lines: mergedLines, departures: cached.departures || [] });
    return;
  }

  renderStopLinesContent(container, { lines: knownLines, loading: true });

  const controller = new AbortController();
  stopLinesAbortController = controller;

  fetchTubDepartures({ stopId, limit: 24, signal: controller.signal })
    .then((payload) => {
      const availableLines = Array.isArray(payload?.availableLines) ? payload.availableLines : [];
      const departures = Array.isArray(payload?.departures) ? payload.departures : [];
      stopLinesCache.set(stopId, {
        availableLines,
        departures,
        expiresAt: Date.now() + STOP_LINES_CACHE_TTL_MS
      });

      if (selectedPin?.tubStopId !== stopId) return;
      const mergedLines = [...knownLines, ...availableLines];
      renderStopLinesContent(container, { lines: mergedLines, departures });
    })
    .catch((err) => {
      if (err?.name === 'AbortError') return;
      if (selectedPin?.tubStopId !== stopId) return;
      renderStopLinesContent(container, { lines: knownLines, error: true });
    });
}

/**
 * Closes the map bottom sheet, aborts any in-flight stop lines request, and clears state.
 *
 * @returns {void}
 */
function closeMapSheet() {
  const sheet = document.getElementById('map-bottom-sheet');
  if (sheet) sheet.classList.remove('is-open');
  if (stopLinesAbortController) {
    stopLinesAbortController.abort();
    stopLinesAbortController = null;
  }
  const linesEl = document.getElementById('map-sheet-lines');
  if (linesEl) {
    linesEl.style.display = 'none';
    linesEl.replaceChildren();
  }
  selectedPin = null;
}

/**
 * Opens the map bottom sheet populated with details, badge, actions, and live bus lines for TUB stops.
 *
 * @param {object} pin - Selected marker metadata.
 * @returns {void}
 */
function openMapSheet({ title, subtitle, category, lat, lon, tubStopId, knownLines, badgeText, badgeTone, infoUrl, infoLabel }) {
  const sheet = document.getElementById('map-bottom-sheet');
  const titleEl = document.getElementById('map-sheet-title');
  const subEl = document.getElementById('map-sheet-sub');
  const catEl = document.getElementById('map-sheet-category');
  const badgeEl = document.getElementById('map-sheet-badge');
  const liveBtn = document.getElementById('map-sheet-live-btn');
  const infoLink = document.getElementById('map-sheet-info-link');
  const infoLabelEl = document.getElementById('map-sheet-info-label');
  const walkLink = document.getElementById('map-sheet-walk-link');
  const liveLabel = document.getElementById('map-sheet-live-label');
  const walkLabel = document.getElementById('map-sheet-walk-label');

  if (!sheet) return;
  const dict = getDict();
  selectedPin = { title, subtitle, lat, lon, tubStopId };

  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = subtitle || '';
  if (catEl) catEl.textContent = category || 'Braga';
  if (liveLabel) liveLabel.textContent = dict.mapOpenTubLive;
  if (walkLabel) walkLabel.textContent = dict.mapWalkHere;

  if (badgeEl) {
    if (badgeText) {
      badgeEl.textContent = badgeText;
      const toneMap = {
        free: 'map-sheet-badge--free',
        paid: 'map-sheet-badge--paid',
        underground: 'map-sheet-badge--underground',
        tub: 'map-sheet-badge--tub'
      };
      const toneClass = toneMap[badgeTone] || 'map-sheet-badge--paid';
      badgeEl.className = `map-sheet-badge ${toneClass}`;
      badgeEl.style.display = 'inline-flex';
    } else {
      badgeEl.style.display = 'none';
      badgeEl.textContent = '';
    }
  }

  if (liveBtn) {
    liveBtn.style.display = tubStopId ? 'inline-flex' : 'none';
  }
  if (infoLink) {
    if (infoUrl) {
      infoLink.href = infoUrl;
      if (infoLabelEl) infoLabelEl.textContent = infoLabel || dict.mapPaidZoneLinkLabel || 'Info';
      infoLink.style.display = 'inline-flex';
    } else {
      infoLink.style.display = 'none';
    }
  }
  if (walkLink) {
    walkLink.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${lat},${lon}`)}&travelmode=walking`;
  }

  loadStopLinesForSheet(tubStopId, Array.isArray(knownLines) ? knownLines : []);
  sheet.classList.add('is-open');
}

/**
 * Renders all ~1,887 real Braga TUB bus stops on a single fast Leaflet Canvas layer
 * (used only when the user selects the "Todas" stop density mode).
 *
 * @returns {void}
 */
function renderAllTubStopsLayer() {
  const L = window.L;
  if (!mapInstance || !L || !layers.tubAll || !Array.isArray(allTubStopsData)) return;

  layers.tubAll.clearLayers();
  tubDotMarkers = [];

  if (!tubCanvasRenderer) {
    tubCanvasRenderer = L.canvas({ padding: 0.5 });
  }

  const dict = getDict();
  const radius = getTubDotRadius(mapInstance.getZoom());

  for (let i = 0; i < allTubStopsData.length; i += 1) {
    const stop = allTubStopsData[i];
    if (!stop || FEATURED_TUB_IDS.has(stop.stopId)) continue;
    if (!Number.isFinite(stop.lat) || !Number.isFinite(stop.lon)) continue;

    const dot = L.circleMarker([stop.lat, stop.lon], {
      renderer: tubCanvasRenderer,
      radius,
      color: '#0f172a',
      weight: 1.4,
      fillColor: '#38bdf8',
      fillOpacity: 0.92
    });

    dot.bindTooltip(`${stop.name} · TUB`, { direction: 'top', offset: [0, -6] });
    dot.on('click', (event) => {
      L.DomEvent.stopPropagation(event);
      openMapSheet({
        title: stop.name,
        subtitle: dict.mapTubStopSub || 'TUB Braga',
        category: dict.mapLayerTub,
        lat: stop.lat,
        lon: stop.lon,
        tubStopId: stop.stopId,
        badgeText: dict.mapTubStopBadge,
        badgeTone: 'tub'
      });
      mapInstance.panTo([stop.lat, stop.lon], { animate: true });
    });

    dot.addTo(layers.tubAll);
    tubDotMarkers.push(dot);
  }
}

/**
 * Renders the nearest TUB bus stops around the user's Braga GPS location (if available)
 * or around the current map center (used when "Mais próximas" mode is active).
 *
 * @returns {void}
 */
function renderNearbyTubStopsLayer() {
  const L = window.L;
  if (!mapInstance || !L || !layers.tubNearby || !Array.isArray(allTubStopsData)) return;

  layers.tubNearby.clearLayers();
  const dict = getDict();

  const refPoint =
    userCoords && isInBraga(userCoords.lat, userCoords.lon)
      ? userCoords
      : (() => {
          const center = mapInstance.getCenter();
          return { lat: center.lat, lon: center.lng };
        })();

  const ranked = allTubStopsData
    .filter((s) => s && !FEATURED_TUB_IDS.has(s.stopId) && Number.isFinite(s.lat) && Number.isFinite(s.lon))
    .map((s) => ({
      stop: s,
      dist: distanceMeters(refPoint.lat, refPoint.lon, s.lat, s.lon)
    }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, NEARBY_STOPS_LIMIT);

  ranked.forEach(({ stop, dist }) => {
    const distLabel = formatDistance(dist);
    const marker = L.circleMarker([stop.lat, stop.lon], {
      radius: 7,
      color: '#ffffff',
      weight: 2,
      fillColor: '#0284c7',
      fillOpacity: 0.96
    });

    marker.bindTooltip(`${stop.name} · ${distLabel} · TUB`, { direction: 'top', offset: [0, -8] });
    marker.on('click', (event) => {
      L.DomEvent.stopPropagation(event);
      openMapSheet({
        title: stop.name,
        subtitle: `${distLabel} · ${dict.mapTubStopSub || 'TUB Braga'}`,
        category: dict.mapLayerTub,
        lat: stop.lat,
        lon: stop.lon,
        tubStopId: stop.stopId,
        badgeText: dict.mapTubStopBadge,
        badgeTone: 'tub'
      });
      mapInstance.panTo([stop.lat, stop.lon], { animate: true });
    });

    marker.addTo(layers.tubNearby);
  });
}

/**
 * Populates all interactive Leaflet overlay layers (paid surface parking, TUB stops, sights, underground parks, pedestrian zone).
 *
 * @returns {void}
 */
function populateLayers() {
  const L = window.L;
  if (!mapInstance || !L) return;
  const dict = getDict();

  if (layers.tub) layers.tub.clearLayers();
  if (layers.spots) layers.spots.clearLayers();
  if (layers.parking) layers.parking.clearLayers();
  if (layers.paidParking) layers.paidParking.clearLayers();
  if (layers.pedestrian) layers.pedestrian.clearLayers();

  // 1. Paid Surface Parking: 53 official EUB metered streets + surface paid lots + EUB office
  const paidStreets = mapZonesData?.eubPaidStreets || [];
  paidStreets.forEach((street) => {
    if (!Array.isArray(street.coords) || street.coords.length < 2) return;
    const midpoint = getCoordsMidpoint(street.coords);
    const openPaidStreetSheet = (event) => {
      L.DomEvent.stopPropagation(event);
      const freeToday = isFreeSurfaceParkingDay(new Date());
      const subtitle = [
        dict.mapPaidZoneTariff || '',
        dict.mapPaidZoneNote || ''
      ].filter(Boolean).join('\n');
      openMapSheet({
        title: street.name,
        subtitle,
        category: dict.mapPaidZoneCategory,
        lat: midpoint[0],
        lon: midpoint[1],
        badgeText: freeToday ? dict.mapPaidZoneFreeToday : dict.mapPaidZonePaidToday,
        badgeTone: freeToday ? 'free' : 'paid',
        infoUrl: EUB_OFFICE.url,
        infoLabel: dict.mapPaidZoneLinkLabel
      });
      mapInstance.panTo(midpoint, { animate: true });
    };

    L.polyline(street.coords, {
      color: '#60a5fa',
      weight: 11,
      opacity: 0.24,
      lineCap: 'round',
      lineJoin: 'round'
    })
      .on('click', openPaidStreetSheet)
      .addTo(layers.paidParking);

    L.polyline(street.coords, {
      color: '#2563eb',
      weight: 4.5,
      opacity: 0.94,
      lineCap: 'round',
      lineJoin: 'round'
    })
      .bindTooltip(`${street.name} · ${dict.mapPaidZoneTooltip}`, { sticky: true })
      .on('click', openPaidStreetSheet)
      .addTo(layers.paidParking);
  });

  const surfacePaidIcon = createTaggedPinIcon('#2563eb', 'fa-solid fa-coins', '€');
  MAP_POINTS.paidSurfaceLots.forEach((lot) => {
    L.marker([lot.lat, lot.lon], { icon: surfacePaidIcon, zIndexOffset: 120 })
      .bindTooltip(`${lot.name} · ${dict.mapParkingSurfacePaidBadge}`, { direction: 'top', offset: [0, -14] })
      .on('click', () => {
        const freeToday = isFreeSurfaceParkingDay(new Date());
        const subtitle = [
          lot.address,
          dict.mapPaidZoneTariff || dict.mapParkingSurface
        ].filter(Boolean).join('\n');
        openMapSheet({
          title: lot.name,
          subtitle,
          category: dict.mapPaidZoneCategory,
          lat: lot.lat,
          lon: lot.lon,
          badgeText: freeToday ? dict.mapPaidZoneFreeToday : dict.mapParkingSurfacePaidBadge,
          badgeTone: freeToday ? 'free' : 'paid',
          infoUrl: EUB_OFFICE.url,
          infoLabel: dict.mapPaidZoneLinkLabel
        });
        mapInstance.panTo([lot.lat, lot.lon], { animate: true });
      })
      .addTo(layers.paidParking);
  });

  const eubIcon = createPinIcon('#1d4ed8', 'fa-solid fa-circle-info');
  L.marker([EUB_OFFICE.lat, EUB_OFFICE.lon], { icon: eubIcon, zIndexOffset: 110 })
    .bindTooltip(`${dict.mapEubOfficeName}`, { direction: 'top', offset: [0, -14] })
    .on('click', () => {
      const freeToday = isFreeSurfaceParkingDay(new Date());
      openMapSheet({
        title: dict.mapEubOfficeName,
        subtitle: dict.mapEubOfficeSub,
        category: dict.mapPaidZoneCategory,
        lat: EUB_OFFICE.lat,
        lon: EUB_OFFICE.lon,
        badgeText: freeToday ? dict.mapPaidZoneFreeToday : dict.mapPaidZonePaidToday,
        badgeTone: freeToday ? 'free' : 'paid',
        infoUrl: EUB_OFFICE.url,
        infoLabel: dict.mapPaidZoneLinkLabel
      });
      mapInstance.panTo([EUB_OFFICE.lat, EUB_OFFICE.lon], { animate: true });
    })
    .addTo(layers.paidParking);

  // 2. Featured Tourist & Key Hub TUB Stops (prominent bus pins with route micro-tags)
  const tubIcon = createPinIcon('#0284c7', 'fa-solid fa-bus-simple');
  MAP_POINTS.tub.forEach((pt) => {
    const icon = pt.tag
      ? createTaggedPinIcon('#0284c7', 'fa-solid fa-bus-simple', pt.tag)
      : tubIcon;
    L.marker([pt.lat, pt.lon], { icon, zIndexOffset: 240 })
      .bindTooltip(`${pt.name} · TUB`, { direction: 'top', offset: [0, -14] })
      .on('click', () => {
        openMapSheet({
          title: pt.name,
          subtitle: dict[pt.infoKey] || dict.mapTubStopSub || 'TUB Braga',
          category: dict.mapLayerTub,
          lat: pt.lat,
          lon: pt.lon,
          tubStopId: pt.id,
          knownLines: pt.knownLines,
          badgeText: dict.mapTubStopBadge,
          badgeTone: 'tub'
        });
        mapInstance.panTo([pt.lat, pt.lon], { animate: true });
      })
      .addTo(layers.tub);
  });

  if (Array.isArray(allTubStopsData) && allTubStopsData.length > 0) {
    if (tubStopMode === 'all') renderAllTubStopsLayer();
    if (tubStopMode === 'nearby') renderNearbyTubStopsLayer();
  }

  // 3. Key Tourist Landmarks
  const spotIcon = createPinIcon('#d4a64f', 'fa-solid fa-landmark');
  MAP_POINTS.spots.forEach((pt) => {
    L.marker([pt.lat, pt.lon], { icon: spotIcon, zIndexOffset: 160 })
      .bindTooltip(pt.name, { direction: 'top', offset: [0, -14] })
      .on('click', () => {
        openMapSheet({
          title: pt.name,
          subtitle: dict[pt.infoKey] || '',
          category: dict.mapLayerSpots,
          lat: pt.lat,
          lon: pt.lon
        });
        mapInstance.panTo([pt.lat, pt.lon], { animate: true });
      })
      .addTo(layers.spots);
  });

  // 4. Underground Car Parks (distinct emerald SUB pins + free covered commercial badge)
  const undergroundIcon = createTaggedPinIcon('#059669', 'fa-solid fa-square-parking', 'SUB');
  const undergroundFreeIcon = createTaggedPinIcon('#10b981', 'fa-solid fa-square-parking', '0€');
  MAP_POINTS.undergroundParking.forEach((pt) => {
    const badgeText = pt.freeCommercial
      ? dict.mapParkingUndergroundFreeBadge
      : dict.mapParkingUndergroundBadge;
    const detailLine = pt.freeCommercial
      ? dict.mapParkingUndergroundFreeSub
      : dict.mapParkingUnderground;
    L.marker([pt.lat, pt.lon], {
      icon: pt.freeCommercial ? undergroundFreeIcon : undergroundIcon,
      zIndexOffset: 180
    })
      .bindTooltip(`${pt.name} · ${badgeText}`, { direction: 'top', offset: [0, -14] })
      .on('click', () => {
        openMapSheet({
          title: pt.name,
          subtitle: [pt.address, detailLine].filter(Boolean).join('\n'),
          category: dict.mapParkingUndergroundCategory,
          lat: pt.lat,
          lon: pt.lon,
          badgeText,
          badgeTone: pt.freeCommercial ? 'free' : 'underground'
        });
        mapInstance.panTo([pt.lat, pt.lon], { animate: true });
      })
      .addTo(layers.parking);
  });

  // 5. Historic Center Pedestrian Zone (high-contrast Royal Violet)
  const openPedestrianSheet = (event, title, coords) => {
    L.DomEvent.stopPropagation(event);
    const midpoint = getCoordsMidpoint(coords);
    openMapSheet({
      title: title || dict.mapLayerPedestrian,
      subtitle: dict.mapPedestrianAccessInfo || dict.mapPedestrianZoneTooltip,
      category: dict.mapLayerPedestrian,
      lat: midpoint[0],
      lon: midpoint[1]
    });
    mapInstance.panTo(midpoint, { animate: true });
  };

  const perimeterCoords = mapZonesData?.pedestrianPerimeter || FALLBACK_PEDESTRIAN_PERIMETER;
  L.polygon(perimeterCoords, {
    color: '#7c3aed',
    weight: 2.6,
    dashArray: '7, 5',
    opacity: 0.94,
    fillColor: '#8b5cf6',
    fillOpacity: 0.16,
    lineJoin: 'round'
  })
    .bindTooltip(dict.mapPedestrianZoneTooltip, { sticky: true })
    .on('click', (event) => openPedestrianSheet(event, dict.mapLayerPedestrian, perimeterCoords))
    .addTo(layers.pedestrian);

  const pedAreas = mapZonesData?.pedestrianAreas || [];
  pedAreas.forEach((area) => {
    if (!Array.isArray(area.coords) || area.coords.length < 3) return;
    L.polygon(area.coords, {
      color: '#6d28d9',
      weight: 1.5,
      opacity: 0.85,
      fillColor: '#8b5cf6',
      fillOpacity: 0.32
    })
      .bindTooltip(`${area.name} · ${dict.mapLayerPedestrian}`, { sticky: true })
      .on('click', (event) => openPedestrianSheet(event, area.name, area.coords))
      .addTo(layers.pedestrian);
  });

  const pedStreets = mapZonesData?.pedestrianStreets || [];
  pedStreets.forEach((street) => {
    if (!Array.isArray(street.coords) || street.coords.length < 2) return;
    L.polyline(street.coords, {
      color: '#7c3aed',
      weight: 4.5,
      opacity: 0.88,
      lineCap: 'round',
      lineJoin: 'round'
    })
      .bindTooltip(`${street.name} · ${dict.mapLayerPedestrian}`, { sticky: true })
      .on('click', (event) => openPedestrianSheet(event, street.name, street.coords))
      .addTo(layers.pedestrian);
  });
}

/**
 * Syncs visibility and active toggle state of the 3-mode TUB stops filter bar.
 *
 * @returns {void}
 */
function syncTubModeButtons() {
  const modeBar = document.getElementById('map-tub-mode-bar');
  if (modeBar) {
    modeBar.classList.toggle('is-hidden', !activeLayers.tub);
  }
  const btns = document.querySelectorAll('.map-tub-mode-btn[data-tub-mode]');
  btns.forEach((btn) => {
    const isActive = btn.dataset.tubMode === tubStopMode;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

/**
 * Attaches or removes each overlay layer on the Leaflet map according to active layer toggles and TUB stop mode.
 *
 * @returns {void}
 */
function syncLayerVisibility() {
  syncTubModeButtons();
  if (!mapInstance) return;

  const setLayer = (layer, visible) => {
    if (!layer) return;
    if (visible) {
      if (!mapInstance.hasLayer(layer)) layer.addTo(mapInstance);
    } else if (mapInstance.hasLayer(layer)) {
      mapInstance.removeLayer(layer);
    }
  };

  setLayer(layers.paidParking, activeLayers.paidParking);
  setLayer(layers.pedestrian, activeLayers.pedestrian);
  setLayer(layers.tubAll, activeLayers.tub && tubStopMode === 'all');
  setLayer(layers.tubNearby, activeLayers.tub && tubStopMode === 'nearby');
  setLayer(layers.tub, activeLayers.tub);
  setLayer(layers.spots, activeLayers.spots);
  setLayer(layers.parking, activeLayers.parking);
}

/**
 * Sets the TUB stop density mode (`tourist`, `nearby`, or `all`), loads the full
 * Braga stop index on demand, and provides a clear status hint for nearby mode.
 *
 * @param {'tourist' | 'nearby' | 'all'} mode - Target stop display mode.
 * @returns {void}
 */
function setTubStopMode(mode) {
  if (!['tourist', 'nearby', 'all'].includes(mode)) return;
  logCall('setTubStopMode', { mode });
  tubStopMode = mode;

  // Ensure TUB layer is active if user explicitly picked a TUB stop mode
  if (!activeLayers.tub) {
    activeLayers.tub = true;
    const tubChip = document.querySelector('.map-layer-chip[data-layer="tub"]');
    if (tubChip) {
      tubChip.classList.add('is-active');
      tubChip.setAttribute('aria-pressed', 'true');
    }
  }

  const statusEl = document.getElementById('braga-map-status');
  const dict = getDict();

  if (mode === 'tourist') {
    if (statusEl) statusEl.textContent = '';
    syncLayerVisibility();
    return;
  }

  if (mode === 'all') {
    if (statusEl) statusEl.textContent = '';
    loadAllTubStops().then(() => {
      syncLayerVisibility();
    });
    syncLayerVisibility();
    return;
  }

  // mode === 'nearby'
  loadAllTubStops().then(() => {
    renderNearbyTubStopsLayer();
    syncLayerVisibility();
  });
  syncLayerVisibility();

  if (userCoords && isInBraga(userCoords.lat, userCoords.lon)) {
    if (statusEl) statusEl.textContent = dict.mapTubNearbyGpsHint;
    return;
  }

  if (statusEl) statusEl.textContent = dict.mapTubNearbyCenterHint;

  // Optionally try a non-intrusive GPS lookup to refine nearby stops around the visitor
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude);
        const lon = Number(pos.coords.longitude);
        if (isInBraga(lat, lon)) {
          userCoords = { lat, lon };
          if (layers.user && window.L) {
            layers.user.clearLayers();
            window.L.circleMarker([lat, lon], {
              radius: 8,
              color: '#ffffff',
              weight: 2.5,
              fillColor: '#38bdf8',
              fillOpacity: 1
            })
              .bindTooltip(dict.tubPlanMyLocation)
              .addTo(layers.user);
          }
          if (tubStopMode === 'nearby' && mapInstance) {
            mapInstance.setView([lat, lon], 15);
            renderNearbyTubStopsLayer();
            if (statusEl) statusEl.textContent = getDict().mapTubNearbyGpsHint;
          }
        }
      },
      () => {
        // Keep map-center nearby stops silently when GPS is unavailable or declined
      },
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
    );
  }
}

/**
 * Ensures the full-screen Leaflet map is initialized once `#section-map` is visible.
 *
 * @returns {boolean} True if map is ready.
 */
export function ensureBragaMap() {
  const container = document.getElementById('braga-interactive-map');
  const fallbackEl = document.getElementById('braga-map-fallback');
  if (!container) return false;

  const L = window.L;
  if (!L) {
    if (fallbackEl) fallbackEl.style.display = 'flex';
    return false;
  }
  if (fallbackEl) fallbackEl.style.display = 'none';

  if (mapInstance) {
    window.setTimeout(() => mapInstance.invalidateSize(), 120);
    return true;
  }

  logCall('ensureBragaMap');
  activeStyleKey = loadSavedMapStyle();
  mapInstance = L.map(container, {
    center: BRAGA_CENTER,
    zoom: 14,
    zoomControl: false
  });

  L.control.zoom({ position: 'topright' }).addTo(mapInstance);

  applyBasemap(activeStyleKey);

  mapInstance.on('click', () => {
    closeMapSheet();
    const styleMenu = document.getElementById('map-style-menu');
    const styleToggle = document.getElementById('map-style-toggle');
    if (styleMenu) styleMenu.classList.remove('is-open');
    if (styleToggle) styleToggle.setAttribute('aria-expanded', 'false');
  });

  mapInstance.on('zoomend', updateTubDotSizes);
  mapInstance.on('moveend', () => {
    if (tubStopMode === 'nearby' && !(userCoords && isInBraga(userCoords.lat, userCoords.lon))) {
      renderNearbyTubStopsLayer();
    }
  });

  tubCanvasRenderer = L.canvas({ padding: 0.5 });

  layers.paidParking = L.layerGroup();
  layers.pedestrian = L.layerGroup();
  layers.tubAll = L.layerGroup();
  layers.tubNearby = L.layerGroup();
  layers.tub = L.layerGroup();
  layers.spots = L.layerGroup();
  layers.parking = L.layerGroup();
  layers.route = L.layerGroup().addTo(mapInstance);
  layers.user = L.layerGroup().addTo(mapInstance);

  populateLayers();
  syncLayerVisibility();
  loadMapZonesData();

  window.setTimeout(() => mapInstance.invalidateSize(), 180);
  return true;
}

/**
 * Opens the full-screen Map tab and draws a planned TUB itinerary (walk + bus legs).
 *
 * @param {object} itinerary - Normalized itinerary from `tubMobilityService.js`.
 * @returns {void}
 */
export function showRouteOnBragaMap(itinerary) {
  logCall('showRouteOnBragaMap');
  if (typeof onNavigateToMapCb === 'function') {
    onNavigateToMapCb();
  }

  window.setTimeout(() => {
    if (!ensureBragaMap() || !window.L || !layers.route) return;
    const L = window.L;
    layers.route.clearLayers();

    const boundsPoints = [];
    const legs = Array.isArray(itinerary?.legs) ? itinerary.legs : [];

    legs.forEach((leg) => {
      const pts = [];
      if (Number.isFinite(leg.fromLat) && Number.isFinite(leg.fromLon)) {
        pts.push([leg.fromLat, leg.fromLon]);
      }
      if (Array.isArray(leg.intermediateStops)) {
        leg.intermediateStops.forEach((st) => {
          if (Number.isFinite(st.lat) && Number.isFinite(st.lon)) {
            pts.push([st.lat, st.lon]);
          }
        });
      }
      if (Number.isFinite(leg.toLat) && Number.isFinite(leg.toLon)) {
        pts.push([leg.toLat, leg.toLon]);
      }

      if (pts.length >= 2) {
        const isBus = leg.mode === 'BUS';
        L.polyline(pts, {
          color: isBus ? '#e2b866' : '#38bdf8',
          weight: isBus ? 5 : 3.5,
          dashArray: isBus ? null : '6, 6',
          opacity: 0.95
        }).addTo(layers.route);

        pts.forEach((p) => boundsPoints.push(p));

        if (isBus) {
          L.circleMarker(pts[0], {
            radius: 7,
            color: '#0e1015',
            weight: 2,
            fillColor: '#e2b866',
            fillOpacity: 1
          })
            .bindTooltip(`${leg.line}: ${leg.fromName}`)
            .addTo(layers.route);

          L.circleMarker(pts[pts.length - 1], {
            radius: 7,
            color: '#0e1015',
            weight: 2,
            fillColor: '#10b981',
            fillOpacity: 1
          })
            .bindTooltip(`${leg.line}: ${leg.toName}`)
            .addTo(layers.route);
        }
      }
    });

    if (boundsPoints.length >= 2) {
      mapInstance.fitBounds(boundsPoints, { padding: [52, 52] });
    }
  }, 220);
}

/**
 * Locates the user via browser GPS, centers the map when inside Braga, and refreshes nearby TUB stops if active.
 *
 * @returns {void}
 */
function handleLocateOnMap() {
  const statusEl = document.getElementById('braga-map-status');
  const dict = getDict();
  if (!navigator.geolocation) {
    if (statusEl) statusEl.textContent = dict.tubGeoUnavailable;
    return;
  }

  if (statusEl) statusEl.textContent = dict.mapLocating;
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = Number(pos.coords.latitude);
      const lon = Number(pos.coords.longitude);
      if (isInBraga(lat, lon)) {
        userCoords = { lat, lon };
      }
      if (statusEl) statusEl.textContent = '';
      if (!ensureBragaMap() || !window.L || !layers.user) return;
      layers.user.clearLayers();
      window.L.circleMarker([lat, lon], {
        radius: 8,
        color: '#ffffff',
        weight: 2.5,
        fillColor: '#38bdf8',
        fillOpacity: 1
      })
        .bindTooltip(dict.tubPlanMyLocation)
        .addTo(layers.user);
      mapInstance.setView([lat, lon], 15);
      if (tubStopMode === 'nearby') {
        loadAllTubStops().then(() => {
          renderNearbyTubStopsLayer();
          syncLayerVisibility();
        });
      }
    },
    () => {
      if (statusEl) statusEl.textContent = dict.tubGeoDenied;
    },
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
  );
}

/**
 * Initializes the full-screen map view, floating layer chips, TUB stop density bar,
 * GPS button, and Bottom Sheet.
 *
 * @param {object} [options] - Integration callbacks.
 * @param {(stopId: string, stopName: string) => void} [options.onSelectTubStop] - Jump to TUB live departures.
 * @param {() => void} [options.onNavigateToMap] - Open the `#section-map` view.
 * @returns {void}
 */
export function initBragaMap({ onSelectTubStop, onNavigateToMap } = {}) {
  logCall('initBragaMap');
  onSelectTubStopCb = typeof onSelectTubStop === 'function' ? onSelectTubStop : null;
  onNavigateToMapCb = typeof onNavigateToMap === 'function' ? onNavigateToMap : null;

  const filterBtns = document.querySelectorAll('.map-layer-chip');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const layerKey = btn.dataset.layer;
      if (!layerKey || !(layerKey in activeLayers)) return;
      activeLayers[layerKey] = !activeLayers[layerKey];
      btn.classList.toggle('is-active', activeLayers[layerKey]);
      btn.setAttribute('aria-pressed', String(activeLayers[layerKey]));
      syncLayerVisibility();
    });
  });

  const tubModeBtns = document.querySelectorAll('.map-tub-mode-btn[data-tub-mode]');
  tubModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.tubMode;
      if (mode) setTubStopMode(mode);
    });
  });
  syncTubModeButtons();

  const locateBtn = document.getElementById('braga-map-locate-btn');
  if (locateBtn) {
    locateBtn.addEventListener('click', handleLocateOnMap);
  }

  const styleToggle = document.getElementById('map-style-toggle');
  const styleMenu = document.getElementById('map-style-menu');
  activeStyleKey = loadSavedMapStyle();
  syncStyleButtons();

  if (styleToggle && styleMenu) {
    styleToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = styleMenu.classList.toggle('is-open');
      styleToggle.setAttribute('aria-expanded', String(isOpen));
    });

    const styleBtns = styleMenu.querySelectorAll('.map-style-option[data-map-style]');
    styleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const styleKey = btn.dataset.mapStyle;
        if (styleKey) {
          applyBasemap(styleKey, { persist: true });
        }
        styleMenu.classList.remove('is-open');
        styleToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && styleMenu.classList.contains('is-open')) {
        styleMenu.classList.remove('is-open');
        styleToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const sheetClose = document.getElementById('map-sheet-close');
  if (sheetClose) {
    sheetClose.addEventListener('click', closeMapSheet);
  }

  const sheetLiveBtn = document.getElementById('map-sheet-live-btn');
  if (sheetLiveBtn) {
    sheetLiveBtn.addEventListener('click', () => {
      if (selectedPin?.tubStopId && typeof onSelectTubStopCb === 'function') {
        const { tubStopId, title } = selectedPin;
        closeMapSheet();
        onSelectTubStopCb(tubStopId, title);
      }
    });
  }

  const sheetShareBtn = document.getElementById('map-sheet-share-btn');
  if (sheetShareBtn) {
    sheetShareBtn.addEventListener('click', () => {
      if (!selectedPin) return;
      shareTransitInfo({
        title: selectedPin.title,
        text: `${selectedPin.title}${selectedPin.subtitle ? ` — ${selectedPin.subtitle}` : ''}`,
        url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selectedPin.lat},${selectedPin.lon}`)}`
      });
    });
  }

  window.addEventListener('braga:langchange', () => {
    if (mapInstance) {
      populateLayers();
    }
  });
}
