/**
 * Feature: Live Home Dashboard ("Agora em Braga")
 *
 * Turns the Home screen from a static link hub into a true live mobility app
 * dashboard by surfacing:
 * 1. Automatic "Free Surface Parking Today!" pill on Sundays & Braga/Portuguese
 *    holidays (reusing `isFreeSurfaceParkingDay` from `parkingModal.js`).
 * 2. Live "Next TUB Bus" card for the user's top favorite stop (or Central I by
 *    default) with countdown, exact clock time, 1-tap share (WhatsApp/Clipboard),
 *    and 1-tap jump to the full live stop board.
 *
 * Security:
 * - Strictly renders API data with `textContent` and DOM nodes (zero `innerHTML`).
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { TRANSLATIONS } from './translations.js';
import { isFreeSurfaceParkingDay } from './parkingModal.js';
import { loadFavoriteStops } from './tubFavorites.js';
import { fetchTubDepartures } from './tubApiClient.js';
import { formatCountdownLabel } from './tubLive.js';
import { shareTransitInfo } from './share.js';

let onOpenTubStopCb = null;
let onOpenParkingCb = null;
let lastPayload = null;
let activeStop = { stopId: APP_CONFIG.tubLive.defaultStopId, name: 'Central I (Av. Central)' };

function getDict() {
  const lang = (document.documentElement.lang || APP_CONFIG.defaultLang).slice(0, 2);
  return TRANSLATIONS[lang] || TRANSLATIONS[APP_CONFIG.defaultLang];
}

function getPreferredStop() {
  try {
    const favs = loadFavoriteStops();
    if (Array.isArray(favs) && favs.length > 0 && favs[0].stopId) {
      return { stopId: favs[0].stopId, name: favs[0].name || 'Favorita', isFavorite: true };
    }
  } catch {
    // Fallback to default Central I stop
  }
  return {
    stopId: APP_CONFIG.tubLive.defaultStopId,
    name: 'Central I (Av. Central)',
    isFavorite: false
  };
}

function updateFreeParkingBadge() {
  const pill = document.getElementById('home-free-parking-pill');
  if (!pill) return;
  const isFree = isFreeSurfaceParkingDay(new Date());
  pill.style.display = isFree ? 'flex' : 'none';
}

function renderLiveCardState(stateText, dep = null) {
  const stopLabelEl = document.getElementById('home-live-stop-name');
  const nextLineEl = document.getElementById('home-live-line-badge');
  const nextDestEl = document.getElementById('home-live-dest');
  const nextEtaEl = document.getElementById('home-live-eta');
  const nextClockEl = document.getElementById('home-live-clock');
  const favTagEl = document.getElementById('home-live-tag');

  const dict = getDict();
  if (stopLabelEl) stopLabelEl.textContent = activeStop.name;
  if (favTagEl) {
    favTagEl.textContent = activeStop.isFavorite
      ? (dict.homeLiveFavTag || 'Favorita')
      : (dict.homeLiveNowTag || 'Agora em Braga');
  }

  if (dep) {
    if (nextLineEl) {
      nextLineEl.textContent = dep.line || 'TUB';
      nextLineEl.style.display = 'inline-flex';
    }
    if (nextDestEl) nextDestEl.textContent = dep.headsign || dep.routeName || '';
    if (nextEtaEl) nextEtaEl.textContent = formatCountdownLabel(dep.minutesUntil, dict);
    if (nextClockEl) nextClockEl.textContent = dep.departureTime || '';
  } else {
    if (nextLineEl) nextLineEl.style.display = 'none';
    if (nextDestEl) nextDestEl.textContent = stateText;
    if (nextEtaEl) nextEtaEl.textContent = '';
    if (nextClockEl) nextClockEl.textContent = '';
  }
}

/**
 * Loads the next live TUB departure for the Home Dashboard mini-card.
 *
 * @returns {Promise<void>}
 */
export async function refreshHomeDashboard() {
  logCall('refreshHomeDashboard');
  updateFreeParkingBadge();

  const card = document.getElementById('home-live-tub-card');
  if (!card) return;

  activeStop = getPreferredStop();
  const dict = getDict();

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    renderLiveCardState(dict.tubOfflineError || 'Offline');
    return;
  }

  try {
    const payload = await fetchTubDepartures({ stopId: activeStop.stopId, limit: 3 });
    lastPayload = payload;
    const valid = Array.isArray(payload?.departures)
      ? payload.departures.filter((d) => !d.cancelled)
      : [];
    if (valid.length === 0) {
      renderLiveCardState(dict.tubNoDepartures || 'Sem partidas');
      return;
    }
    renderLiveCardState('', valid[0]);
  } catch {
    renderLiveCardState(dict.homeLiveTapToView || 'Toque para ver horários ao vivo');
  }
}

/**
 * Initializes the live Home Dashboard cards, free-parking pill, and share button.
 *
 * @param {object} [options] - Integration callbacks.
 * @param {(stopId: string, stopName: string) => void} [options.onOpenTubStop] - Open TUB Live board.
 * @param {() => void} [options.onOpenParking] - Open Parking view.
 * @returns {void}
 */
export function initHomeDashboard({ onOpenTubStop, onOpenParking } = {}) {
  logCall('initHomeDashboard');
  onOpenTubStopCb = typeof onOpenTubStop === 'function' ? onOpenTubStop : null;
  onOpenParkingCb = typeof onOpenParking === 'function' ? onOpenParking : null;

  const freePill = document.getElementById('home-free-parking-pill');
  if (freePill) {
    freePill.addEventListener('click', () => {
      if (onOpenParkingCb) onOpenParkingCb();
    });
  }

  const openBtn = document.getElementById('home-live-tub-open');
  if (openBtn) {
    openBtn.addEventListener('click', () => {
      if (onOpenTubStopCb) onOpenTubStopCb(activeStop.stopId, activeStop.name);
    });
  }

  const shareBtn = document.getElementById('home-live-tub-share');
  if (shareBtn) {
    shareBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const firstDep = Array.isArray(lastPayload?.departures)
        ? lastPayload.departures.find((d) => !d.cancelled)
        : null;
      const summary = firstDep
        ? `TUB ${activeStop.name}: L${firstDep.line} → ${firstDep.headsign || ''} (${firstDep.departureTime})`
        : `TUB ${activeStop.name} — Visit Braga`;
      shareTransitInfo({
        title: 'Mobilidade em Braga — TUB',
        text: summary,
        url: `${window.location.origin}/#cidade`
      });
    });
  }

  window.addEventListener('braga:langchange', () => {
    const firstDep = Array.isArray(lastPayload?.departures)
      ? lastPayload.departures.find((d) => !d.cancelled)
      : null;
    if (firstDep) {
      renderLiveCardState('', firstDep);
    } else {
      renderLiveCardState(getDict().homeLiveTapToView || '');
    }
  });

  refreshHomeDashboard();
}
