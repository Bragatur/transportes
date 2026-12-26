/**
 * Feature: Integrated Full-Screen Dark Braga Mobility Map (Leaflet + CartoDB Dark Matter)
 *
 * Powers the dedicated `#section-map` full-screen app tab (accessible directly
 * from the bottom navigation bar, Home shortcut, or "Ver trajeto no mapa" inside
 * the TUB planner & sanctuaries widget):
 * - Dark CartoDB basemap matching the granite-slate + baroque gold UI theme
 * - Interactive slide-up Bottom Sheet when tapping any stop, landmark, or car park
 *   (no cramped light popup boxes!)
 * - Featured TUB bus stops (1-tap jump to live schedules + share stop)
 * - Key tourist landmarks (Sé, Arco da Porta Nova, Posto de Turismo, Bom Jesus, Sameiro, Forum, Tibães)
 * - Main underground & surface car parks
 * - Historic Center pedestrian zone highlight
 * - User's live GPS position ("Onde estou")
 * - Planned TUB bus route polyline visualization
 *
 * Security & Accessibility:
 * - Zero `innerHTML` on dynamic data (bottom sheet uses `textContent`).
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { TRANSLATIONS } from './translations.js';
import { shareTransitInfo } from './share.js';
import { isFreeSurfaceParkingDay } from './parkingModal.js';

const BRAGA_CENTER = [41.5512, -8.4229];

const MAP_POINTS = {
  tub: [
    { id: 'pt-Transportes-Urbanos-de-Braga_146', name: 'Central I (Av. Central)', lat: 41.55187, lon: -8.41985, infoKey: 'tubSpotCentral' },
    { id: 'pt-Transportes-Urbanos-de-Braga_17', name: 'Nova Estação I (CP)', lat: 41.54925, lon: -8.43485, infoKey: 'tubSpotTrain' },
    { id: 'pt-Transportes-Urbanos-de-Braga_1975', name: 'Norton Matos (CCTB)', lat: 41.55526, lon: -8.42485, infoKey: 'tubSpotBusTerminal' },
    { id: 'pt-Transportes-Urbanos-de-Braga_1', name: 'Bom Jesus (Linha 2)', lat: 41.5546, lon: -8.3775, infoKey: 'tubSpotBomJesus' },
    { id: 'pt-Transportes-Urbanos-de-Braga_1051', name: 'Santuário Sameiro (L88 / L23)', lat: 41.54026, lon: -8.36829, infoKey: 'tubSpotSameiro' },
    { id: 'pt-Transportes-Urbanos-de-Braga_370', name: 'Universidade do Minho', lat: 41.55758, lon: -8.39757, infoKey: 'tubSpotUminho' },
    { id: 'pt-Transportes-Urbanos-de-Braga_2029', name: 'Hospital de Braga', lat: 41.5688, lon: -8.40166, infoKey: 'tubSpotHospital' },
    { id: 'pt-Transportes-Urbanos-de-Braga_2117', name: 'Estádio Municipal (Pedreira)', lat: 41.5623, lon: -8.4314, infoKey: 'tubSpotStadium' }
  ],
  spots: [
    { name: 'Posto de Turismo (Visit Braga)', lat: 41.55132, lon: -8.42321, infoKey: 'spotTouristOfficeSub' },
    { name: 'Sé de Braga (Catedral)', lat: 41.54994, lon: -8.42694, infoKey: 'spotHistoricCenterSub' },
    { name: 'Arco da Porta Nova', lat: 41.55046, lon: -8.42937, infoKey: 'spotHistoricCenterSub' },
    { name: 'Jardim de Santa Bárbara', lat: 41.5511, lon: -8.42595, infoKey: 'spotHistoricCenterSub' },
    { name: 'Forum Braga (Altice Forum)', lat: 41.54075, lon: -8.42275, infoKey: 'tubSpotForum' },
    { name: 'Mosteiro de Tibães', lat: 41.55595, lon: -8.47892, infoKey: 'tubSpotTibaes' }
  ],
  parking: [
    { name: 'Parque Av. Central (Subterrâneo)', lat: 41.5515, lon: -8.4214, infoKey: 'mapParkingUnderground' },
    { name: 'Parque Campo da Vinha (Subterrâneo)', lat: 41.5529, lon: -8.4281, infoKey: 'mapParkingUnderground' },
    { name: 'Parque Praça do Município', lat: 41.5506, lon: -8.4285, infoKey: 'mapParkingUnderground' },
    { name: 'Parque Estação CP (Superfície)', lat: 41.5484, lon: -8.4342, infoKey: 'mapParkingSurface' },
    { name: 'Parque Braga Parque', lat: 41.5567, lon: -8.4046, infoKey: 'mapParkingSurface' }
  ]
};

/** Approximate polygon of Braga's Historic Center pedestrian-restricted core */
const PEDESTRIAN_ZONE_COORDS = [
  [41.5523, -8.4296],
  [41.5526, -8.4242],
  [41.5518, -8.4226],
  [41.5492, -8.4234],
  [41.5488, -8.4285],
  [41.5503, -8.4301]
];

/**
 * Approximate corridor polygons for Braga's EUB paid surface parking zones
 * ("Zona de Estacionamento de Duração Limitada" — https://eub.pt/).
 * Grouped around the official EUB street listings outside the pedestrian core.
 */
const PAID_PARKING_ZONES = [
  {
    nameKey: 'mapPaidZoneCentralName',
    streetsKey: 'mapPaidZoneCentralStreets',
    center: [41.5522, -8.4212],
    coords: [
      [41.5538, -8.4241],
      [41.5534, -8.4192],
      [41.5512, -8.4188],
      [41.5507, -8.4222],
      [41.5520, -8.4226],
      [41.5527, -8.4241]
    ]
  },
  {
    nameKey: 'mapPaidZoneHortasName',
    streetsKey: 'mapPaidZoneHortasStreets',
    center: [41.5485, -8.4316],
    coords: [
      [41.5507, -8.4302],
      [41.5501, -8.4335],
      [41.5473, -8.4334],
      [41.5469, -8.4293],
      [41.5486, -8.4287]
    ]
  },
  {
    nameKey: 'mapPaidZoneRaioName',
    streetsKey: 'mapPaidZoneRaioStreets',
    center: [41.5482, -8.4202],
    coords: [
      [41.5505, -8.4228],
      [41.5505, -8.4178],
      [41.5458, -8.4175],
      [41.5456, -8.4224],
      [41.5488, -8.4232]
    ]
  },
  {
    nameKey: 'mapPaidZoneJoaoName',
    streetsKey: 'mapPaidZoneJoaoStreets',
    center: [41.5474, -8.4135],
    coords: [
      [41.5514, -8.4169],
      [41.5508, -8.4106],
      [41.5446, -8.4112],
      [41.5448, -8.4169]
    ]
  },
  {
    nameKey: 'mapPaidZoneComercioName',
    streetsKey: 'mapPaidZoneComercioStreets',
    center: [41.5542, -8.4267],
    coords: [
      [41.5553, -8.4292],
      [41.5554, -8.4244],
      [41.5528, -8.4243],
      [41.5525, -8.4296]
    ]
  }
];

const EUB_OFFICE = {
  lat: 41.55265,
  lon: -8.42825,
  url: 'https://eub.pt/'
};

let mapInstance = null;
let currentBasemapLayer = null;
let activeStyleKey = APP_CONFIG.map?.defaultStyle || 'dark';
let layers = { tub: null, spots: null, parking: null, paidParking: null, pedestrian: null, route: null, user: null };
let activeLayers = { tub: true, spots: true, parking: true, paidParking: true, pedestrian: true };
let selectedPin = null;
let onSelectTubStopCb = null;
let onNavigateToMapCb = null;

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

function loadSavedMapStyle() {
  try {
    const saved = window.localStorage.getItem(APP_CONFIG.storageKeys.mapStyle);
    if (saved && ['dark', 'voyager', 'light', 'satellite', 'osm'].includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return APP_CONFIG.map?.defaultStyle || 'dark';
}

function saveMapStyle(styleKey) {
  try {
    window.localStorage.setItem(APP_CONFIG.storageKeys.mapStyle, styleKey);
  } catch {
    // Ignore storage errors
  }
}

function syncStyleButtons() {
  const btns = document.querySelectorAll('.map-style-option[data-map-style]');
  btns.forEach((btn) => {
    const isActive = btn.dataset.mapStyle === activeStyleKey;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function applyBasemap(styleKey) {
  const configs = buildBasemapConfigs();
  const target = configs[styleKey] ? styleKey : 'dark';
  activeStyleKey = target;
  saveMapStyle(target);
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

function getDict() {
  const lang = (document.documentElement.lang || APP_CONFIG.defaultLang).slice(0, 2);
  return TRANSLATIONS[lang] || TRANSLATIONS[APP_CONFIG.defaultLang];
}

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

function closeMapSheet() {
  const sheet = document.getElementById('map-bottom-sheet');
  if (sheet) sheet.classList.remove('is-open');
  selectedPin = null;
}

function openMapSheet({ title, subtitle, category, lat, lon, tubStopId, badgeText, badgeTone, infoUrl, infoLabel }) {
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
      badgeEl.className = `map-sheet-badge ${badgeTone === 'free' ? 'map-sheet-badge--free' : 'map-sheet-badge--paid'}`;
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

  sheet.classList.add('is-open');
}

function populateLayers() {
  const L = window.L;
  if (!mapInstance || !L) return;
  const dict = getDict();

  if (layers.tub) layers.tub.clearLayers();
  if (layers.spots) layers.spots.clearLayers();
  if (layers.parking) layers.parking.clearLayers();
  if (layers.paidParking) layers.paidParking.clearLayers();
  if (layers.pedestrian) layers.pedestrian.clearLayers();

  PAID_PARKING_ZONES.forEach((zone) => {
    L.polygon(zone.coords, {
      color: '#3b82f6',
      weight: 2,
      fillColor: '#3b82f6',
      fillOpacity: 0.2
    })
      .bindTooltip(dict.mapPaidZoneTooltip, { sticky: true })
      .on('click', (event) => {
        L.DomEvent.stopPropagation(event);
        const freeToday = isFreeSurfaceParkingDay(new Date());
        const subtitle = [
          dict[zone.streetsKey] || '',
          dict.mapPaidZoneTariff || '',
          dict.mapPaidZoneNote || ''
        ].filter(Boolean).join('\n');
        openMapSheet({
          title: dict[zone.nameKey] || 'EUB',
          subtitle,
          category: dict.mapPaidZoneCategory,
          lat: zone.center[0],
          lon: zone.center[1],
          badgeText: freeToday ? dict.mapPaidZoneFreeToday : dict.mapPaidZonePaidToday,
          badgeTone: freeToday ? 'free' : 'paid',
          infoUrl: EUB_OFFICE.url,
          infoLabel: dict.mapPaidZoneLinkLabel
        });
        mapInstance.panTo(zone.center, { animate: true });
      })
      .addTo(layers.paidParking);
  });

  const eubIcon = createPinIcon('#2563eb', 'fa-solid fa-coins');
  L.marker([EUB_OFFICE.lat, EUB_OFFICE.lon], { icon: eubIcon })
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

  const tubIcon = createPinIcon('#38bdf8', 'fa-solid fa-bus-simple');
  MAP_POINTS.tub.forEach((pt) => {
    L.marker([pt.lat, pt.lon], { icon: tubIcon })
      .on('click', () => {
        openMapSheet({
          title: pt.name,
          subtitle: dict[pt.infoKey] || 'TUB Braga',
          category: dict.mapLayerTub,
          lat: pt.lat,
          lon: pt.lon,
          tubStopId: pt.id
        });
        mapInstance.panTo([pt.lat, pt.lon], { animate: true });
      })
      .addTo(layers.tub);
  });

  const spotIcon = createPinIcon('#e2b866', 'fa-solid fa-landmark');
  MAP_POINTS.spots.forEach((pt) => {
    L.marker([pt.lat, pt.lon], { icon: spotIcon })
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

  const parkIcon = createPinIcon('#10b981', 'fa-solid fa-square-parking');
  MAP_POINTS.parking.forEach((pt) => {
    L.marker([pt.lat, pt.lon], { icon: parkIcon })
      .on('click', () => {
        openMapSheet({
          title: pt.name,
          subtitle: dict[pt.infoKey] || '',
          category: dict.mapLayerParking,
          lat: pt.lat,
          lon: pt.lon
        });
        mapInstance.panTo([pt.lat, pt.lon], { animate: true });
      })
      .addTo(layers.parking);
  });

  L.polygon(PEDESTRIAN_ZONE_COORDS, {
    color: '#e2b866',
    weight: 2,
    dashArray: '5, 5',
    fillColor: '#e2b866',
    fillOpacity: 0.14
  })
    .bindTooltip(dict.mapPedestrianZoneTooltip, { sticky: true })
    .addTo(layers.pedestrian);
}

function syncLayerVisibility() {
  if (!mapInstance) return;
  ['paidParking', 'pedestrian', 'tub', 'spots', 'parking'].forEach((key) => {
    const layer = layers[key];
    if (!layer) return;
    if (activeLayers[key]) {
      if (!mapInstance.hasLayer(layer)) layer.addTo(mapInstance);
    } else if (mapInstance.hasLayer(layer)) {
      mapInstance.removeLayer(layer);
    }
  });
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

  layers.paidParking = L.layerGroup();
  layers.pedestrian = L.layerGroup();
  layers.tub = L.layerGroup();
  layers.spots = L.layerGroup();
  layers.parking = L.layerGroup();
  layers.route = L.layerGroup().addTo(mapInstance);
  layers.user = L.layerGroup().addTo(mapInstance);

  populateLayers();
  syncLayerVisibility();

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
    },
    () => {
      if (statusEl) statusEl.textContent = dict.tubGeoDenied;
    },
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
  );
}

/**
 * Initializes the full-screen dark map view, floating layer chips, GPS button, and Bottom Sheet.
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
          applyBasemap(styleKey);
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
