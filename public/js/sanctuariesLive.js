/**
 * Feature: Live TUB Departures for Bom Jesus (Line 2) & Sameiro (Line 88)
 *
 * Embeds a compact, real-time departure widget inside the "Bom Jesus & Sameiro"
 * accordion (`#sanctuaries-accordion`) displaying the next upcoming TUB buses
 * departing from Central I (Av. Central) on Line 2 (Bom Jesus) and Line 88 (Sameiro).
 *
 * Security & Resilience:
 * - Reuses `fetchTubDepartures` from `./tubApiClient.js` with request cancellation.
 * - Renders all API strings strictly via `textContent` and DOM nodes (never `innerHTML`).
 * - Throttles refreshes (25s cache) and gracefully handles offline/error states.
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { TRANSLATIONS } from './translations.js';
import { fetchTubDepartures } from './tubApiClient.js';
import { formatCountdownLabel } from './tubLive.js';

const SANCTUARY_LINES = [
  { line: '2', destKey: 'sanctuariesLine2Dest', color: '#e2b866' },
  { line: '88', destKey: 'sanctuariesLine88Dest', color: '#38bdf8' }
];

const CACHE_TTL_MS = 25000;

let activeController = null;
let lastFetchedAt = 0;
let lastResults = null;
let openTubLiveCallback = null;

/**
 * Returns the active translation dictionary based on `<html lang>`.
 *
 * @returns {Record<string, string>} Current language dictionary.
 */
function getDict() {
  const lang = (document.documentElement.lang || APP_CONFIG.defaultLang).slice(0, 2);
  return TRANSLATIONS[lang] || TRANSLATIONS[APP_CONFIG.defaultLang];
}

/**
 * Clears all child nodes from an element safely.
 *
 * @param {HTMLElement | null} el - Target container.
 * @returns {void}
 */
function clearNode(el) {
  if (!el) return;
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
}

/**
 * Renders a plain-text status banner inside `#sanctuaries-live-rows`.
 *
 * @param {string} iconClass - Font Awesome icon classes.
 * @param {string} message - Plain text message.
 * @param {boolean} [isError=false] - Whether to apply subtle error tone.
 * @returns {void}
 */
function renderStatus(iconClass, message, isError = false) {
  const container = document.getElementById('sanctuaries-live-rows');
  if (!container) return;
  clearNode(container);

  const status = document.createElement('div');
  status.className = isError
    ? 'sanctuaries-live-status sanctuaries-live-status--error'
    : 'sanctuaries-live-status';

  const icon = document.createElement('i');
  icon.className = iconClass;
  icon.setAttribute('aria-hidden', 'true');

  const text = document.createElement('span');
  text.textContent = message;

  status.appendChild(icon);
  status.appendChild(text);
  container.appendChild(status);
}

/**
 * Renders Line 2 and Line 88 departure rows using strictly safe DOM nodes.
 *
 * @param {Array<{ line: string, destKey: string, departures: Array<object> }>} rows - Fetched line departure lists.
 * @returns {void}
 */
function renderRows(rows) {
  const container = document.getElementById('sanctuaries-live-rows');
  if (!container) return;
  clearNode(container);

  const dict = getDict();

  rows.forEach(({ line, destKey, departures }) => {
    const row = document.createElement('div');
    row.className = 'sanctuaries-live-row';

    const left = document.createElement('div');
    left.className = 'sanctuaries-live-line-info';

    const badge = document.createElement('span');
    badge.className = line === '2'
      ? 'sanctuaries-line-badge sanctuaries-line-badge--gold'
      : 'sanctuaries-line-badge sanctuaries-line-badge--sky';
    badge.textContent = line;

    const dest = document.createElement('span');
    dest.className = 'sanctuaries-live-dest';
    dest.textContent = dict[destKey] || `Linha ${line}`;

    left.appendChild(badge);
    left.appendChild(dest);

    const timesWrap = document.createElement('div');
    timesWrap.className = 'sanctuaries-live-times';

    const validDepartures = Array.isArray(departures)
      ? departures.filter((item) => !item.cancelled).slice(0, 3)
      : [];

    if (validDepartures.length === 0) {
      const noneEl = document.createElement('span');
      noneEl.className = 'sanctuaries-live-none';
      noneEl.textContent = dict.sanctuariesLiveNone;
      timesWrap.appendChild(noneEl);
    } else {
      validDepartures.forEach((dep, index) => {
        const slot = document.createElement('span');
        slot.className = index === 0
          ? 'sanctuaries-time-chip sanctuaries-time-chip--next'
          : 'sanctuaries-time-chip';

        const countdown = document.createElement('strong');
        countdown.textContent = formatCountdownLabel(dep.minutesUntil, dict);

        slot.appendChild(countdown);

        if (dep.departureTime) {
          const clock = document.createElement('span');
          clock.className = 'sanctuaries-time-clock';
          clock.textContent = dep.departureTime;
          slot.appendChild(clock);
        }

        timesWrap.appendChild(slot);
      });
    }

    row.appendChild(left);
    row.appendChild(timesWrap);
    container.appendChild(row);
  });
}

/**
 * Fetches live/scheduled departures for Lines 2 and 88 from Av. Central (Central I).
 *
 * @param {boolean} [force=false] - Bypass the 25-second cache window.
 * @returns {Promise<void>}
 */
export async function loadSanctuariesLive(force = false) {
  logCall('loadSanctuariesLive', { force });
  const container = document.getElementById('sanctuaries-live-rows');
  if (!container) return;

  const dict = getDict();

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    renderStatus('fa-solid fa-wifi', dict.tubOfflineError, true);
    return;
  }

  const now = Date.now();
  if (!force && lastResults && now - lastFetchedAt < CACHE_TTL_MS) {
    renderRows(lastResults);
    return;
  }

  if (activeController) {
    activeController.abort();
  }
  activeController = new AbortController();
  const { signal } = activeController;

  const refreshBtn = document.getElementById('sanctuaries-live-refresh');
  if (refreshBtn) refreshBtn.classList.add('is-spinning');

  if (!lastResults) {
    renderStatus('fa-solid fa-spinner fa-spin', dict.sanctuariesLiveLoading, false);
  }

  try {
    const stopId = APP_CONFIG.tubLive.defaultStopId;
    const responses = await Promise.all(
      SANCTUARY_LINES.map(async (entry) => {
        const payload = await fetchTubDepartures({
          stopId,
          line: entry.line,
          limit: 3,
          signal
        });
        return {
          line: entry.line,
          destKey: entry.destKey,
          departures: Array.isArray(payload?.departures) ? payload.departures : []
        };
      })
    );

    if (signal.aborted) return;

    lastResults = responses;
    lastFetchedAt = Date.now();
    renderRows(responses);
  } catch (error) {
    if (error?.name === 'AbortError') return;
    console.warn('[BragaMobility] Sanctuaries live fetch failed:', error);
    renderStatus('fa-solid fa-circle-exclamation', getDict().sanctuariesLiveError, true);
  } finally {
    if (refreshBtn) refreshBtn.classList.remove('is-spinning');
  }
}

/**
 * Initializes the live Line 2 & Line 88 widget inside `#sanctuaries-accordion`.
 *
 * @param {object} [options] - Integration callbacks.
 * @param {() => void} [options.onOpenTubLive] - Opens the full TUB Live accordion in "Na Cidade".
 * @returns {void}
 */
export function initSanctuariesLive({ onOpenTubLive } = {}) {
  logCall('initSanctuariesLive');
  openTubLiveCallback = typeof onOpenTubLive === 'function' ? onOpenTubLive : null;

  const accordion = document.getElementById('sanctuaries-accordion');
  const refreshBtn = document.getElementById('sanctuaries-live-refresh');
  const openTubBtn = document.getElementById('sanctuaries-live-open-tub');

  if (accordion) {
    accordion.addEventListener('toggle', () => {
      if (accordion.open) {
        loadSanctuariesLive(false);
      }
    });
  }

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      loadSanctuariesLive(true);
    });
  }

  if (openTubBtn) {
    openTubBtn.addEventListener('click', () => {
      if (openTubLiveCallback) {
        openTubLiveCallback();
      }
    });
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('braga:langchange', () => {
      if (lastResults) {
        renderRows(lastResults);
      }
    });
  }
}
