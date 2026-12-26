/**
 * Feature: Real-Time Braga Mobility Alerts Banner
 *
 * Queries `/api/tub/alerts` on startup and renders a subtle, dismissible
 * institutional alert banner whenever Braga has active traffic restrictions,
 * TUB route adjustments, or major civic event advisories (São João, Noite
 * Branca, or runtime alerts configured via BRAGA_MOBILITY_ALERTS_JSON).
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { fetchMobilityAlerts } from './tubApiClient.js';

let currentAlerts = [];
const dismissedIds = new Set();

function getLang() {
  const lang = (document.documentElement.lang || APP_CONFIG.defaultLang).slice(0, 2);
  return APP_CONFIG.supportedLangs.includes(lang) ? lang : APP_CONFIG.defaultLang;
}

function renderAlerts() {
  const banner = document.getElementById('mobility-alerts-banner');
  const textEl = document.getElementById('mobility-alerts-text');
  if (!banner || !textEl) return;

  const visible = currentAlerts.filter((a) => !dismissedIds.has(a.id));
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
 * Initializes the mobility alerts banner and loads active notices from the backend.
 *
 * @returns {Promise<void>}
 */
export async function initMobilityAlerts() {
  logCall('initMobilityAlerts');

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

  window.addEventListener('braga:langchange', () => {
    renderAlerts();
  });

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return;
  }

  try {
    const payload = await fetchMobilityAlerts();
    currentAlerts = Array.isArray(payload?.alerts) ? payload.alerts : [];
    renderAlerts();
  } catch (error) {
    console.warn('[BragaMobility] Mobility alerts fetch skipped:', error?.message || error);
  }
}
