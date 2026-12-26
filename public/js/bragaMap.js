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

let mapInstance = null;
let layers = { tub: null, spots: null, parking: null, pedestrian: null, route: null, user: null };
let activeLayers = { tub: true, spots: true, parking: true, pedestrian: true };
let selectedPin = null;
let onSelectTubStopCb = null;
let onNavigateToMapCb = null;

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

function openMapSheet({ title, subtitle, category, lat, lon, tubStopId }) {
  const sheet = document.getElementById('map-bottom-sheet');
  const titleEl = document.getElementById('map-sheet-title');
  const subEl = document.getElementById('map-sheet-sub');
  const catEl = document.getElementById('map-sheet-category');
  const liveBtn = document.getElementById('map-sheet-live-btn');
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

  if (liveBtn) {
    liveBtn.style.display = tubStopId ? 'inline-flex' : 'none';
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
  if (layers.pedestrian) layers.pedestrian.clearLayers();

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
  ['tub', 'spots', 'parking', 'pedestrian'].forEach((key) => {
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
 * Ensures the full-screen dark Leaflet map is initialized once `#section-map` is visible.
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
  mapInstance = L.map(container, {
    center: BRAGA_CENTER,
    zoom: 14,
    zoomControl: false
  });

  L.control.zoom({ position: 'topright' }).addTo(mapInstance);

  // Dark CartoDB tiles matching Visit Braga granite-slate + baroque gold aesthetic
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
    subdomains: 'abcd',
    attribution: '&copy; OpenStreetMap &copy; CARTO'
  }).addTo(mapInstance);

  mapInstance.on('click', () => {
    closeMapSheet();
  });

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
