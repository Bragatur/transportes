/**
 * Feature: Home Screen "Perto de Mim" (Near Me) Instant GPS Mobility Assistant
 *
 * Gives tourists on the street in Braga a 1-tap GPS lookup right from the Home
 * screen showing:
 * 1. Nearest TUB bus stop (distance + next live departure + 1-tap open in TUB Live).
 * 2. Nearest Braga car park (distance + walking directions).
 * 3. Walking distance & time to Posto de Turismo (Praça da República) and Sé de Braga.
 *
 * Security & Accessibility:
 * - Renders all dynamic strings strictly via `textContent` and DOM nodes.
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { TRANSLATIONS } from './translations.js';
import { fetchNearbyTubStops, fetchTubDepartures } from './tubApiClient.js';
import { formatCountdownLabel } from './tubLive.js';

const KEY_LANDMARKS = [
  { nameKey: 'nearbyTouristOffice', lat: 41.55132, lon: -8.42321 },
  { nameKey: 'nearbyCathedral', lat: 41.54994, lon: -8.42694 }
];

const PARKING_SPOTS = [
  { name: 'Parque Av. Central (Subterrâneo)', lat: 41.5515, lon: -8.4214 },
  { name: 'Parque Campo da Vinha (Subterrâneo)', lat: 41.5529, lon: -8.4281 },
  { name: 'Parque Praça do Município', lat: 41.5506, lon: -8.4285 },
  { name: 'Parque Estação CP (Subterrâneo)', lat: 41.54815, lon: -8.43475 },
  { name: 'Parque Braga Parque', lat: 41.5567, lon: -8.4046 }
];

let onOpenTubStopCb = null;
let onOpenParkingCb = null;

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
 * Removes all child DOM nodes from a container element.
 *
 * @param {Element | null} el - Target element.
 * @returns {void}
 */
function clearNode(el) {
  if (!el) return;
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
}

/**
 * Computes approximate Haversine distance in meters between two coordinates.
 *
 * @param {number} lat1 - Origin latitude.
 * @param {number} lon1 - Origin longitude.
 * @param {number} lat2 - Target latitude.
 * @param {number} lon2 - Target longitude.
 * @returns {number} Distance in whole meters.
 */
function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

/**
 * Formats a distance and estimated walking time label.
 *
 * @param {number} meters - Distance in meters.
 * @param {Record<string, string>} dict - Active translation dictionary.
 * @returns {string} Localized walking summary.
 */
function formatWalkInfo(meters, dict) {
  const distStr = meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${meters} m`;
  const walkMin = Math.max(1, Math.round(meters / 75));
  return `${distStr} · ~${walkMin} min ${dict.nearbyWalkUnit}`;
}

/**
 * Displays a loading or error status row inside `#nearby-me-body`.
 *
 * @param {string} iconClass - Font Awesome icon class.
 * @param {string} message - Plain-text status message.
 * @param {boolean} [isError=false] - Whether to apply error styling.
 * @returns {void}
 */
function renderStatus(iconClass, message, isError = false) {
  const body = document.getElementById('nearby-me-body');
  if (!body) return;
  clearNode(body);

  const row = document.createElement('div');
  row.className = isError
    ? 'sanctuaries-live-status sanctuaries-live-status--error'
    : 'sanctuaries-live-status';

  const icon = document.createElement('i');
  icon.className = iconClass;
  icon.setAttribute('aria-hidden', 'true');

  const text = document.createElement('span');
  text.textContent = message;

  row.appendChild(icon);
  row.appendChild(text);
  body.appendChild(row);
}

/**
 * Requests user GPS position and renders nearest TUB stop, car park, and landmarks.
 *
 * @returns {Promise<void>}
 */
async function locateAndRender() {
  logCall('nearbyMe.locateAndRender');
  const panel = document.getElementById('nearby-me-panel');
  const body = document.getElementById('nearby-me-body');
  if (!panel || !body) return;

  panel.classList.remove('is-hidden');
  const dict = getDict();

  if (!navigator.geolocation) {
    renderStatus('fa-solid fa-location-crosshairs', dict.tubGeoUnavailable, true);
    return;
  }

  renderStatus('fa-solid fa-spinner fa-spin', dict.nearbyLocating, false);

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = Number(pos.coords.latitude);
      const lon = Number(pos.coords.longitude);
      const insideBraga = lat >= 41.4 && lat <= 41.7 && lon >= -8.65 && lon <= -8.25;

      if (!insideBraga) {
        renderStatus('fa-solid fa-location-crosshairs', dict.tubGeoOutsideBraga, true);
        return;
      }

      clearNode(body);
      const list = document.createElement('div');
      list.className = 'nearby-me-grid';

      // 1. Nearest TUB Stop + live next bus
      try {
        const stopsRes = await fetchNearbyTubStops(lat, lon);
        const nearest = Array.isArray(stopsRes?.stops) ? stopsRes.stops[0] : null;
        if (nearest) {
          let nextBusStr = '';
          try {
            const depRes = await fetchTubDepartures({ stopId: nearest.stopId, limit: 2 });
            const firstDep = Array.isArray(depRes?.departures)
              ? depRes.departures.find((d) => !d.cancelled)
              : null;
            if (firstDep) {
              nextBusStr = ` · ${dict.tubLinePrefix} ${firstDep.line} (${formatCountdownLabel(firstDep.minutesUntil, dict)})`;
            }
          } catch {
            // Optional next departure preview
          }

          const tubCard = document.createElement('button');
          tubCard.type = 'button';
          tubCard.className = 'nearby-me-item';
          tubCard.addEventListener('click', () => {
            if (typeof onOpenTubStopCb === 'function') {
              onOpenTubStopCb(nearest.stopId, nearest.name);
            }
          });

          const icon = document.createElement('i');
          icon.className = 'fa-solid fa-bus-simple nearby-me-icon tone-sky';
          icon.setAttribute('aria-hidden', 'true');

          const info = document.createElement('div');
          info.className = 'nearby-me-info';

          const title = document.createElement('strong');
          title.textContent = `${dict.nearbyNearestTub}: ${nearest.name}`;

          const sub = document.createElement('span');
          const dist = Number.isFinite(nearest.distanceMeters)
            ? formatWalkInfo(nearest.distanceMeters, dict)
            : '';
          sub.textContent = `${dist}${nextBusStr}`;

          info.appendChild(title);
          info.appendChild(sub);
          tubCard.appendChild(icon);
          tubCard.appendChild(info);
          list.appendChild(tubCard);
        }
      } catch {
        // Fallback silently if offline
      }

      // 2. Nearest Parking
      const sortedParking = PARKING_SPOTS.map((p) => ({
        ...p,
        dist: haversineMeters(lat, lon, p.lat, p.lon)
      })).sort((a, b) => a.dist - b.dist);
      const nearestPark = sortedParking[0];
      if (nearestPark) {
        const parkBtn = document.createElement('button');
        parkBtn.type = 'button';
        parkBtn.className = 'nearby-me-item';
        parkBtn.addEventListener('click', () => {
          if (typeof onOpenParkingCb === 'function') {
            onOpenParkingCb();
          }
        });

        const icon = document.createElement('i');
        icon.className = 'fa-solid fa-square-parking nearby-me-icon tone-emerald';
        icon.setAttribute('aria-hidden', 'true');

        const info = document.createElement('div');
        info.className = 'nearby-me-info';

        const title = document.createElement('strong');
        title.textContent = `${dict.nearbyNearestParking}: ${nearestPark.name}`;

        const sub = document.createElement('span');
        sub.textContent = formatWalkInfo(nearestPark.dist, dict);

        info.appendChild(title);
        info.appendChild(sub);
        parkBtn.appendChild(icon);
        parkBtn.appendChild(info);
        list.appendChild(parkBtn);
      }

      // 3. Key Landmarks (Posto de Turismo & Sé)
      KEY_LANDMARKS.forEach((lm) => {
        const dist = haversineMeters(lat, lon, lm.lat, lm.lon);
        const link = document.createElement('a');
        link.className = 'nearby-me-item';
        link.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${lm.lat},${lm.lon}`)}&travelmode=walking`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        const icon = document.createElement('i');
        icon.className = 'fa-solid fa-landmark nearby-me-icon tone-gold';
        icon.setAttribute('aria-hidden', 'true');

        const info = document.createElement('div');
        info.className = 'nearby-me-info';

        const title = document.createElement('strong');
        title.textContent = dict[lm.nameKey];

        const sub = document.createElement('span');
        sub.textContent = formatWalkInfo(dist, dict);

        info.appendChild(title);
        info.appendChild(sub);
        link.appendChild(icon);
        link.appendChild(info);
        list.appendChild(link);
      });

      body.appendChild(list);
    },
    () => {
      renderStatus('fa-solid fa-location-crosshairs', dict.tubGeoDenied, true);
    },
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
  );
}

/**
 * Initializes the Home screen "Perto de Mim" button and collapsible GPS results sheet.
 *
 * @param {object} [options] - Integration callbacks.
 * @param {(stopId: string, stopName: string) => void} [options.onOpenTubStop] - Jump to TUB Live stop.
 * @param {() => void} [options.onOpenParking] - Open Parking view.
 * @returns {void}
 */
export function initNearbyMe({ onOpenTubStop, onOpenParking } = {}) {
  logCall('initNearbyMe');
  onOpenTubStopCb = typeof onOpenTubStop === 'function' ? onOpenTubStop : null;
  onOpenParkingCb = typeof onOpenParking === 'function' ? onOpenParking : null;

  const triggerBtn = document.getElementById('quick-btn-nearby');
  const closeBtn = document.getElementById('nearby-me-close');
  const panel = document.getElementById('nearby-me-panel');

  if (triggerBtn) {
    triggerBtn.addEventListener('click', () => {
      locateAndRender();
    });
  }

  if (closeBtn && panel) {
    closeBtn.addEventListener('click', () => {
      panel.classList.add('is-hidden');
    });
  }
}
