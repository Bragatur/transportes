/**
 * Feature: Real-Time Braga Mobility Alerts Banner (API + Editable Static JSON)
 *
 * Combines runtime alerts from `/api/tub/alerts` with the editable static
 * `/public/data/alerts.json` file (so the Visit Braga team can publish event
 * notices or temporary TUB stop changes simply by updating JSON). Displays a
 * subtle, dismissible banner whenever active alerts match today's date.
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

function isAlertActiveToday(alert, now = new Date()) {
  if (!alert || alert.active === false) return false;
  const isoDay = now.toISOString().slice(0, 10);
  if (alert.startsAt && isoDay < alert.startsAt) return false;
  if (alert.endsAt && isoDay > alert.endsAt) return false;
  return true;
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

  const merged = [];
  const seen = new Set();
  const pushAlert = (item) => {
    if (!item?.id || seen.has(item.id)) return;
    seen.add(item.id);
    merged.push(item);
  };

  // Load API alerts first (higher priority: major event/runtime alerts)
  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try {
      const payload = await fetchMobilityAlerts();
      const apiAlerts = Array.isArray(payload?.alerts) ? payload.alerts : [];
      apiAlerts.forEach(pushAlert);
    } catch (error) {
      console.warn('[BragaMobility] Mobility alerts API fetch skipped:', error?.message || error);
    }
  }

  // Merge editable static alerts.json (also cached by Service Worker for offline reading)
  const staticAlerts = await fetchStaticAlertsJson();
  staticAlerts.forEach(pushAlert);

  currentAlerts = merged;
  renderAlerts();
}
