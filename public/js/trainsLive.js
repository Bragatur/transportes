/**
 * Feature: Live CP Trains (Porto <-> Braga), Multi-Origin Comparator & Station Last-Mile
 *
 * Powers three arrival-focused enhancements inside `#section-arrive`:
 * 1. Live CP train departures between Porto (São Bento / Campanhã) and Braga with
 *    one-tap direction toggle (`porto-braga` / `braga-porto`).
 * 2. Multi-origin arrival comparator (Aeroporto OPO, Porto, Lisboa, Vigo/Galiza)
 *    with indicative fares (€), frequency, and last-service practical notes.
 * 3. "Just Arrived" Last-Mile quick cards for Braga CP Train Station and Central de
 *    Camionagem (CCTB) with walking times and 1-tap jump to live TUB departures at
 *    each station's boarding stop.
 *
 * Security & Accessibility:
 * - Renders all API and dynamic strings strictly via `textContent` and DOM nodes.
 * - Uses abortable fetches and 45s client cache to avoid redundant network requests.
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { TRANSLATIONS } from './translations.js';
import { fetchCpTrains } from './tubApiClient.js';
import { formatCountdownLabel } from './tubLive.js';

const CACHE_TTL_MS = 45000;

let activeDirection = 'porto-braga';
let activeController = null;
const cacheByDirection = new Map();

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
 * Displays a loading, empty, or error status row inside `#cp-trains-live-list`.
 *
 * @param {string} iconClass - Font Awesome icon class.
 * @param {string} message - Status message text.
 * @param {boolean} [isError=false] - Whether to style as an error.
 * @returns {void}
 */
function renderTrainsStatus(iconClass, message, isError = false) {
  const container = document.getElementById('cp-trains-live-list');
  if (!container) return;
  clearNode(container);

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
  container.appendChild(row);
}

/**
 * Renders up to 5 upcoming CP train departures safely via DOM nodes.
 *
 * @param {Array<object>} trains - Normalized CP train departures.
 * @returns {void}
 */
function renderTrains(trains) {
  const container = document.getElementById('cp-trains-live-list');
  if (!container) return;
  clearNode(container);

  const dict = getDict();
  const valid = Array.isArray(trains) ? trains.filter((t) => !t.cancelled).slice(0, 5) : [];

  if (valid.length === 0) {
    renderTrainsStatus('fa-solid fa-train', dict.cpTrainsEmpty, false);
    return;
  }

  valid.forEach((train, index) => {
    const row = document.createElement('div');
    row.className = index === 0 ? 'cp-train-row cp-train-row--next' : 'cp-train-row';

    const left = document.createElement('div');
    left.className = 'cp-train-left';

    const badge = document.createElement('span');
    badge.className = 'cp-train-badge';
    badge.textContent = train.service || 'CP';

    const times = document.createElement('div');
    times.className = 'cp-train-times';

    const clock = document.createElement('strong');
    clock.textContent = `${train.departureTime} → ${train.arrivalTime}`;

    const meta = document.createElement('span');
    meta.className = 'cp-train-meta';
    const transferLabel =
      train.transfers > 0
        ? ` · ${train.transfers} ${dict.cpTrainsTransfer}`
        : ` · ${dict.cpTrainsDirect}`;
    meta.textContent = `${train.durationMinutes} min${transferLabel}`;

    times.appendChild(clock);
    times.appendChild(meta);
    left.appendChild(badge);
    left.appendChild(times);

    const right = document.createElement('div');
    right.className = 'cp-train-countdown';
    right.textContent = formatCountdownLabel(train.minutesUntil, dict);

    row.appendChild(left);
    row.appendChild(right);
    container.appendChild(row);
  });
}

/**
 * Loads live/scheduled CP train departures for the currently selected direction.
 *
 * @param {boolean} [force=false] - Bypass the short cache window.
 * @returns {Promise<void>}
 */
export async function loadCpTrainsLive(force = false) {
  logCall('loadCpTrainsLive', { direction: activeDirection, force });
  const container = document.getElementById('cp-trains-live-list');
  if (!container) return;

  const dict = getDict();

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    renderTrainsStatus('fa-solid fa-wifi', dict.tubOfflineError, true);
    return;
  }

  const cached = cacheByDirection.get(activeDirection);
  if (!force && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    renderTrains(cached.trains);
    return;
  }

  if (activeController) {
    activeController.abort();
  }
  activeController = new AbortController();
  const { signal } = activeController;

  const refreshBtn = document.getElementById('cp-trains-refresh');
  if (refreshBtn) refreshBtn.classList.add('is-spinning');

  if (!cached) {
    renderTrainsStatus('fa-solid fa-spinner fa-spin', dict.cpTrainsLoading, false);
  }

  try {
    const payload = await fetchCpTrains({ direction: activeDirection, limit: 5, signal });
    if (signal.aborted) return;

    const trains = Array.isArray(payload?.trains) ? payload.trains : [];
    cacheByDirection.set(activeDirection, { trains, fetchedAt: Date.now() });
    renderTrains(trains);
  } catch (error) {
    if (error?.name === 'AbortError') return;
    console.warn('[BragaMobility] CP trains fetch failed:', error);
    renderTrainsStatus('fa-solid fa-circle-exclamation', getDict().cpTrainsError, true);
  } finally {
    if (refreshBtn) refreshBtn.classList.remove('is-spinning');
  }
}

/**
 * Initializes the CP Trains live board, Multi-Origin Comparator tabs, and Last-Mile station triggers.
 *
 * @param {object} [options] - Integration callbacks.
 * @param {(stopId: string, stopName: string) => void} [options.onOpenTubStop] - Opens TUB Live on a specific stop.
 * @returns {void}
 */
export function initTrainsAndArrival({ onOpenTubStop } = {}) {
  logCall('initTrainsAndArrival');

  // 1. Live CP Trains inside #trains-accordion
  const trainsAccordion = document.getElementById('trains-accordion');
  const dirPortoBtn = document.getElementById('cp-dir-porto-braga');
  const dirBragaBtn = document.getElementById('cp-dir-braga-porto');
  const refreshBtn = document.getElementById('cp-trains-refresh');

  const updateDirButtons = () => {
    if (dirPortoBtn) {
      const active = activeDirection === 'porto-braga';
      dirPortoBtn.classList.toggle('is-active', active);
      dirPortoBtn.setAttribute('aria-pressed', String(active));
    }
    if (dirBragaBtn) {
      const active = activeDirection === 'braga-porto';
      dirBragaBtn.classList.toggle('is-active', active);
      dirBragaBtn.setAttribute('aria-pressed', String(active));
    }
  };

  if (trainsAccordion) {
    trainsAccordion.addEventListener('toggle', () => {
      if (trainsAccordion.open) {
        loadCpTrainsLive(false);
      }
    });
  }

  if (dirPortoBtn) {
    dirPortoBtn.addEventListener('click', () => {
      activeDirection = 'porto-braga';
      updateDirButtons();
      loadCpTrainsLive(false);
    });
  }

  if (dirBragaBtn) {
    dirBragaBtn.addEventListener('click', () => {
      activeDirection = 'braga-porto';
      updateDirButtons();
      loadCpTrainsLive(false);
    });
  }

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => loadCpTrainsLive(true));
  }

  // 2. Multi-Origin Arrival Comparator tabs (OPO / Porto / Lisboa / Vigo)
  const originTabs = document.querySelectorAll('.origin-compare-tab');
  const originPanels = document.querySelectorAll('.origin-compare-panel');
  originTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.origin;
      originTabs.forEach((t) => {
        const isActive = t.dataset.origin === target;
        t.classList.toggle('is-active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      originPanels.forEach((panel) => {
        panel.classList.toggle('is-hidden', panel.dataset.originPanel !== target);
      });
    });
  });

  // 3. Last-Mile Station buttons -> jump directly to live TUB stop departures
  const cpTubBtn = document.getElementById('lastmile-cp-tub-btn');
  if (cpTubBtn && typeof onOpenTubStop === 'function') {
    cpTubBtn.addEventListener('click', () => {
      onOpenTubStop('pt-Transportes-Urbanos-de-Braga_41', 'Rotunda Estação I (CP)');
    });
  }

  const cctbTubBtn = document.getElementById('lastmile-cctb-tub-btn');
  if (cctbTubBtn && typeof onOpenTubStop === 'function') {
    cctbTubBtn.addEventListener('click', () => {
      onOpenTubStop('pt-Transportes-Urbanos-de-Braga_1975', 'Norton Matos (C. Camionagem)');
    });
  }

  // Re-render live trains labels on language change
  window.addEventListener('braga:langchange', () => {
    const cached = cacheByDirection.get(activeDirection);
    if (cached) {
      renderTrains(cached.trains);
    }
  });
}
