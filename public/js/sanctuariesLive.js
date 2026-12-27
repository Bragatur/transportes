/**
 * Feature: Dynamic Live TUB Departures for Bom Jesus & Sameiro (Weekday & Weekend Aware)
 *
 * Embeds a real-time departure widget inside the "Bom Jesus & Sameiro" accordion
 * (`#sanctuaries-accordion`) that automatically adapts to Braga's weekday vs.
 * weekend/holiday TUB network (e.g., Line 88 on weekdays vs. Line 23 on Saturdays,
 * Sundays, and holidays for Sameiro; Line 2 for Bom Jesus):
 *
 * - Outbound ("Ida"): queries `/api/tub/plan` from Braga City Center (Praça da República /
 *   Av. Central) to Bom Jesus and to Sameiro so it always picks whichever TUB line is
 *   operating today and shows the exact boarding stop (Central I, Raio, Norton Matos, etc.).
 * - Return ("Volta"): queries unfiltered `/api/tub/departures` directly at the Bom Jesus
 *   and Sameiro stops so the real active return line badge (`2`, `88`, `23`, etc.) is shown
 *   without ever hardcoding a weekday-only line.
 *
 * Security & Resilience:
 * - Renders all API strings strictly via `textContent` and DOM nodes (never `innerHTML`).
 * - Throttles refreshes (25s cache) and gracefully handles offline/error states.
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { TRANSLATIONS } from './translations.js';
import { fetchTubDepartures, planTubBusRoute } from './tubApiClient.js';
import { formatCountdownLabel } from './tubLive.js';

const BRAGA_CENTER_COORD = '41.551250,-8.422700';
const BOM_JESUS_STOP_ID = 'pt-Transportes-Urbanos-de-Braga_1';
const SAMEIRO_STOP_ID = 'pt-Transportes-Urbanos-de-Braga_1051';

const SANCTUARY_TARGETS = [
  {
    key: 'bom-jesus',
    stopId: BOM_JESUS_STOP_ID,
    outDestKey: 'sanctuariesLine2Dest',
    retDestKey: 'sanctuariesReturnLine2Dest',
    fallbackLine: '2',
    tone: 'gold'
  },
  {
    key: 'sameiro',
    stopId: SAMEIRO_STOP_ID,
    outDestKey: 'sanctuariesLine88Dest',
    retDestKey: 'sanctuariesReturnLine88Dest',
    fallbackLine: '88/23',
    tone: 'sky'
  }
];

const CACHE_TTL_MS = 25000;

let activeDirection = 'outbound';
let activeController = null;
const cacheByDir = new Map();
let openTubLiveCallback = null;
let showMapCallback = null;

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
 * Displays a loading, empty, or error status row inside `#sanctuaries-live-rows`.
 *
 * @param {string} iconClass - Font Awesome icon class.
 * @param {string} message - Status text.
 * @param {boolean} [isError=false] - Whether to apply error styling.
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
 * Syncs title, subtitle, and toggle button states for outbound vs. return direction.
 *
 * @returns {void}
 */
function updateDirectionHeader() {
  const dict = getDict();
  const titleEl = document.getElementById('sanctuaries-live-title');
  const fromEl = document.getElementById('sanctuaries-live-from');
  const outBtn = document.getElementById('sanctuaries-dir-outbound');
  const retBtn = document.getElementById('sanctuaries-dir-return');

  const isReturn = activeDirection === 'return';
  if (titleEl) {
    titleEl.textContent = isReturn ? dict.sanctuariesLiveTitleReturn : dict.sanctuariesLiveTitle;
  }
  if (fromEl) {
    fromEl.textContent = isReturn ? dict.sanctuariesLiveFromReturn : dict.sanctuariesLiveFrom;
  }
  if (outBtn) {
    outBtn.classList.toggle('is-active', !isReturn);
    outBtn.setAttribute('aria-pressed', String(!isReturn));
  }
  if (retBtn) {
    retBtn.classList.toggle('is-active', isReturn);
    retBtn.setAttribute('aria-pressed', String(isReturn));
  }
}

/**
 * Renders live Bom Jesus and Sameiro departure rows using safe DOM nodes.
 *
 * @param {Array<object>} rows - Normalized sanctuary rows.
 * @returns {void}
 */
function renderRows(rows) {
  const container = document.getElementById('sanctuaries-live-rows');
  if (!container) return;
  clearNode(container);

  const dict = getDict();

  rows.forEach(({ destKey, fallbackLine, tone, boardingStop, departures, sampleItinerary }) => {
    const row = document.createElement('div');
    row.className = 'sanctuaries-live-row';

    const validDepartures = Array.isArray(departures)
      ? departures.filter((item) => !item.cancelled).slice(0, 3)
      : [];

    const primaryLine = validDepartures[0]?.line || fallbackLine;

    const left = document.createElement('div');
    left.className = 'sanctuaries-live-line-info';

    const badge = document.createElement('span');
    badge.className = tone === 'gold'
      ? 'sanctuaries-line-badge sanctuaries-line-badge--gold'
      : 'sanctuaries-line-badge sanctuaries-line-badge--sky';
    badge.textContent = primaryLine;

    const destWrap = document.createElement('div');
    destWrap.className = 'sanctuaries-live-dest-wrap';

    const dest = document.createElement('span');
    dest.className = 'sanctuaries-live-dest';
    dest.textContent = dict[destKey] || `Linha ${primaryLine}`;
    destWrap.appendChild(dest);

    if (boardingStop) {
      const stopHint = document.createElement('span');
      stopHint.className = 'sanctuaries-live-stop-hint';
      stopHint.textContent = boardingStop;
      destWrap.appendChild(stopHint);
    }

    // Highlight last remaining departure of the day on return trips
    if (activeDirection === 'return' && validDepartures.length === 1 && validDepartures[0].departureTime) {
      const lastBadge = document.createElement('span');
      lastBadge.className = 'sanctuaries-last-badge';
      lastBadge.textContent = `${dict.sanctuariesLastBusLabel || 'Último hoje'}: ${validDepartures[0].departureTime}`;
      destWrap.appendChild(lastBadge);
    }

    // Allow jumping straight to the dark full-screen map with the outbound route drawn
    if (activeDirection === 'outbound' && sampleItinerary && typeof showMapCallback === 'function') {
      const mapBtn = document.createElement('button');
      mapBtn.type = 'button';
      mapBtn.className = 'sanctuaries-map-btn';
      const ic = document.createElement('i');
      ic.className = 'fa-solid fa-map-location-dot';
      ic.setAttribute('aria-hidden', 'true');
      const txt = document.createElement('span');
      txt.textContent = dict.tubPlanShowOnMap || 'Ver no mapa';
      mapBtn.appendChild(ic);
      mapBtn.appendChild(txt);
      mapBtn.addEventListener('click', () => {
        showMapCallback(sampleItinerary);
      });
      destWrap.appendChild(mapBtn);
    }

    left.appendChild(badge);
    left.appendChild(destWrap);

    const timesWrap = document.createElement('div');
    timesWrap.className = 'sanctuaries-live-times';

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
        const lineTag = dep.line && dep.line !== primaryLine ? `L${dep.line} · ` : '';
        countdown.textContent = `${lineTag}${formatCountdownLabel(dep.minutesUntil, dict)}`;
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
 * Extracts upcoming outbound bus legs and boarding stop from a route planner response.
 *
 * @param {object} planPayload - `/api/tub/plan` response payload.
 * @returns {{ boardingStop: string, departures: Array<object>, sampleItinerary: object | null }} Parsed departures.
 */
function extractOutboundFromPlan(planPayload) {
  const itineraries = Array.isArray(planPayload?.itineraries) ? planPayload.itineraries : [];
  const departures = [];
  const seen = new Set();
  let boardingStop = '';
  let sampleItinerary = null;

  for (const it of itineraries) {
    if (it.cancelled) continue;
    const busLeg = Array.isArray(it.legs) ? it.legs.find((l) => l.mode === 'BUS') : null;
    if (!busLeg) continue;

    if (!sampleItinerary) {
      sampleItinerary = it;
    }

    const depClock = busLeg.startTime || it.startTime || '';
    const line = String(busLeg.line || '').trim();
    const key = `${line}|${depClock}`;
    if (seen.has(key)) continue;
    seen.add(key);

    if (!boardingStop && busLeg.fromName) {
      boardingStop = busLeg.fromName;
    }

    departures.push({
      line,
      departureTime: depClock,
      minutesUntil: it.minutesUntilStart,
      cancelled: Boolean(busLeg.cancelled)
    });

    if (departures.length >= 3) break;
  }

  return { boardingStop, departures, sampleItinerary };
}

/**
 * Loads live outbound or return TUB departures for Bom Jesus and Sameiro.
 *
 * @param {boolean} [force=false] - Bypass the client cache when true.
 * @returns {Promise<void>}
 */
export async function loadSanctuariesLive(force = false) {
  logCall('loadSanctuariesLive', { direction: activeDirection, force });
  const container = document.getElementById('sanctuaries-live-rows');
  if (!container) return;

  updateDirectionHeader();
  const dict = getDict();

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    renderStatus('fa-solid fa-wifi', dict.tubOfflineError, true);
    return;
  }

  const cached = cacheByDir.get(activeDirection);
  const now = Date.now();
  if (!force && cached && now - cached.fetchedAt < CACHE_TTL_MS) {
    renderRows(cached.rows);
    return;
  }

  if (activeController) {
    activeController.abort();
  }
  activeController = new AbortController();
  const { signal } = activeController;

  const refreshBtn = document.getElementById('sanctuaries-live-refresh');
  if (refreshBtn) refreshBtn.classList.add('is-spinning');

  if (!cached) {
    renderStatus('fa-solid fa-spinner fa-spin', dict.sanctuariesLiveLoading, false);
  }

  const isReturn = activeDirection === 'return';

  try {
    const responses = await Promise.all(
      SANCTUARY_TARGETS.map(async (target) => {
        if (isReturn) {
          const payload = await fetchTubDepartures({
            stopId: target.stopId,
            limit: 6,
            signal
          });
          return {
            destKey: target.retDestKey,
            fallbackLine: target.fallbackLine,
            tone: target.tone,
            boardingStop: payload?.stopName || '',
            departures: Array.isArray(payload?.departures) ? payload.departures : [],
            sampleItinerary: null
          };
        }

        const planPayload = await planTubBusRoute({
          from: BRAGA_CENTER_COORD,
          to: target.stopId,
          signal
        });
        const { boardingStop, departures, sampleItinerary } = extractOutboundFromPlan(planPayload);
        return {
          destKey: target.outDestKey,
          fallbackLine: target.fallbackLine,
          tone: target.tone,
          boardingStop,
          departures,
          sampleItinerary
        };
      })
    );

    if (signal.aborted) return;

    cacheByDir.set(activeDirection, { rows: responses, fetchedAt: Date.now() });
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
 * Initializes the Sanctuaries live panel controls, accordion listener, and callbacks.
 *
 * @param {object} [options] - Integration callbacks.
 * @param {(stopId: string, name?: string) => void} [options.onOpenTubLive] - Jump to TUB Live.
 * @param {(itinerary: object) => void} [options.onShowMap] - Open route on map.
 * @returns {void}
 */
export function initSanctuariesLive({ onOpenTubLive, onShowMap } = {}) {
  logCall('initSanctuariesLive');
  openTubLiveCallback = typeof onOpenTubLive === 'function' ? onOpenTubLive : null;
  showMapCallback = typeof onShowMap === 'function' ? onShowMap : null;

  const accordion = document.getElementById('sanctuaries-accordion');
  const refreshBtn = document.getElementById('sanctuaries-live-refresh');
  const openTubBtn = document.getElementById('sanctuaries-live-open-tub');
  const outBtn = document.getElementById('sanctuaries-dir-outbound');
  const retBtn = document.getElementById('sanctuaries-dir-return');

  if (accordion) {
    accordion.addEventListener('toggle', () => {
      if (accordion.open) {
        loadSanctuariesLive(false);
      }
    });
  }

  if (outBtn) {
    outBtn.addEventListener('click', () => {
      activeDirection = 'outbound';
      loadSanctuariesLive(false);
    });
  }

  if (retBtn) {
    retBtn.addEventListener('click', () => {
      activeDirection = 'return';
      loadSanctuariesLive(false);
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
      updateDirectionHeader();
      const cached = cacheByDir.get(activeDirection);
      if (cached) {
        renderRows(cached.rows);
      }
    });
  }
}
