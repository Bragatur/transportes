/**
 * Feature: Context-Aware Braga Mobility Alerts Banner (API + Editable Static JSON)
 *
 * Combines runtime alerts from `/api/tub/alerts` with the editable static
 * `/public/data/alerts.json` file. Respects optional `scopes` on each alert so
 * TUB-specific or sanctuary-specific notices (such as Line 2 stop changes at
 * Bom Jesus) only appear when the visitor has opened a related section or
 * accordion — never unconditionally on the Home screen or unrelated views.
 *
 * Supported scopes:
 * - omitted / `['global']`: city-wide notices (e.g., São João, Noite Branca).
 * - `'tub'`: shown only in "Na Cidade" when `#tub-live-accordion` is open.
 * - `'sanctuaries'`: shown only in "Na Cidade" when `#sanctuaries-accordion` is open.
 * - `'trains'`: shown only in "Viajar para Braga" when `#trains-accordion` is open.
 * - `'parking'`: shown only in the Parking view or when `#parking-accordion` is open.
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { fetchMobilityAlerts } from './tubApiClient.js';

let currentAlerts = [];
let currentView = 'home';
const dismissedIds = new Set();

/**
 * Resolves the active supported two-letter UI language code.
 *
 * @returns {string} Active language code.
 */
function getLang() {
  const lang = (document.documentElement.lang || APP_CONFIG.defaultLang).slice(0, 2);
  return APP_CONFIG.supportedLangs.includes(lang) ? lang : APP_CONFIG.defaultLang;
}

/**
 * Checks whether an alert is active on the given calendar date.
 *
 * @param {object} alert - Alert record.
 * @param {Date} [now=new Date()] - Reference date.
 * @returns {boolean} True when active today.
 */
function isAlertActiveToday(alert, now = new Date()) {
  if (!alert || alert.active === false) return false;
  const isoDay = now.toISOString().slice(0, 10);
  if (alert.startsAt && isoDay < alert.startsAt) return false;
  if (alert.endsAt && isoDay > alert.endsAt) return false;
  return true;
}

/**
 * Computes the set of active context scopes for the current view and open accordions.
 *
 * @param {string} viewId - Current view identifier.
 * @returns {Set<string>} Enabled alert scopes.
 */
function getActiveScopes(viewId) {
  const scopes = new Set(['global']);
  const tubAcc = document.getElementById('tub-live-accordion');
  const sancAcc = document.getElementById('sanctuaries-accordion');
  const trainsAcc = document.getElementById('trains-accordion');
  const parkAcc = document.getElementById('parking-accordion');

  if (viewId === 'around') {
    if (tubAcc && tubAcc.open) scopes.add('tub');
    if (sancAcc && sancAcc.open) scopes.add('sanctuaries');
    if (parkAcc && parkAcc.open) scopes.add('parking');
  } else if (viewId === 'arrive') {
    if (trainsAcc && trainsAcc.open) scopes.add('trains');
  } else if (viewId === 'parking') {
    scopes.add('parking');
  }

  return scopes;
}

/**
 * Determines whether an alert matches at least one active context scope.
 *
 * @param {object} alert - Alert record.
 * @param {Set<string>} activeScopes - Scopes currently visible in the UI.
 * @returns {boolean} True when the alert should be displayed.
 */
export function isAlertVisibleInContext(alert, activeScopes) {
  if (!alert) return false;
  const alertScopes = Array.isArray(alert.scopes) && alert.scopes.length > 0
    ? alert.scopes
    : ['global'];
  return alertScopes.some((scope) => activeScopes.has(scope));
}

/**
 * Renders the highest-priority visible mobility alert into `#mobility-alerts-banner`.
 *
 * @returns {void}
 */
function renderAlerts() {
  const banner = document.getElementById('mobility-alerts-banner');
  const textEl = document.getElementById('mobility-alerts-text');
  if (!banner || !textEl) return;

  if (currentView === 'map') {
    banner.style.display = 'none';
    return;
  }

  const activeScopes = getActiveScopes(currentView);
  const visible = currentAlerts.filter(
    (a) => !dismissedIds.has(a.id) && isAlertVisibleInContext(a, activeScopes)
  );
  if (visible.length === 0) {
    banner.style.display = 'none';
    return;
  }

  const lang = getLang();
  const active = visible[0];
  const msg = active.messages?.[lang] || active.messages?.pt || active.messages?.en || '';
  if (!msg) {
    banner.style.display = 'none';
    return;
  }

  textEl.textContent = msg;
  banner.dataset.alertId = active.id;
  banner.classList.toggle('is-warning', active.severity === 'warning');
  banner.style.display = 'flex';
}

/**
 * Updates alert banner visibility when the user switches views or toggles accordions.
 *
 * @param {string} [viewId] - Active navigation view identifier.
 * @returns {void}
 */
export function syncMobilityAlertsVisibility(viewId) {
  if (typeof viewId === 'string' && viewId.length > 0) {
    currentView = viewId;
  }
  renderAlerts();
}

/**
 * Fetches editable static mobility alerts from `/public/data/alerts.json`.
 *
 * @returns {Promise<Array<object>>} Active static alert records.
 */
async function fetchStaticAlertsJson() {
  try {
    const res = await fetch('/public/data/alerts.json', { cache: 'no-cache' });
    if (!res.ok) return [];
    const payload = await res.json();
    const list = Array.isArray(payload?.alerts) ? payload.alerts : [];
    const now = new Date();
    return list.filter((a) => isAlertActiveToday(a, now) && a.id && a.messages);
  } catch {
    return [];
  }
}

/**
 * Initializes the mobility alerts banner and loads active notices from API and editable JSON.
 *
 * @param {object} [options] - Optional configuration.
 * @param {() => string} [options.getActiveView] - Returns current active view ID.
 * @returns {Promise<void>}
 */
export async function initMobilityAlerts({ getActiveView } = {}) {
  logCall('initMobilityAlerts');

  if (typeof getActiveView === 'function') {
    currentView = getActiveView() || 'home';
  }

  const dismissBtn = document.getElementById('mobility-alerts-dismiss');
  if (dismissBtn) {
    dismissBtn.addEventListener('click', () => {
      const banner = document.getElementById('mobility-alerts-banner');
      if (banner?.dataset.alertId) {
        dismissedIds.add(banner.dataset.alertId);
      }
      renderAlerts();
    });
  }

  ['tub-live-accordion', 'sanctuaries-accordion', 'trains-accordion', 'parking-accordion'].forEach((id) => {
    const acc = document.getElementById(id);
    if (acc) {
      acc.addEventListener('toggle', () => renderAlerts());
    }
  });

  window.addEventListener('braga:langchange', () => {
    renderAlerts();
  });

  const merged = [];
  const seen = new Set();
  const pushAlert = (item) => {
    if (!item?.id || seen.has(item.id)) return;
    seen.add(item.id);
    merged.push(item);
  };

  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try {
      const payload = await fetchMobilityAlerts();
      const apiAlerts = Array.isArray(payload?.alerts) ? payload.alerts : [];
      apiAlerts.forEach(pushAlert);
    } catch (error) {
      console.warn('[BragaMobility] Mobility alerts API fetch skipped:', error?.message || error);
    }
  }

  const staticAlerts = await fetchStaticAlertsJson();
  staticAlerts.forEach(pushAlert);

  currentAlerts = merged;
  renderAlerts();
}
