/**
 * Feature: Native Web Share API & Toast Notification Helper
 *
 * Lets tourists easily share live TUB stop schedules, routes, or links
 * (e.g., via WhatsApp) using `navigator.share` on mobile with automatic
 * clipboard fallback and subtle accessible toast feedback.
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { TRANSLATIONS } from './translations.js';

let toastTimer = null;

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
 * Displays a brief, non-blocking toast pill above the bottom navigation bar.
 *
 * @param {string} message - Plain text notification message.
 * @returns {void}
 */
export function showAppToast(message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'app-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');

  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}

/**
 * Shares transit info using Web Share API or copies it to clipboard.
 *
 * @param {{ title?: string, text?: string, url?: string }} payload - Content to share.
 * @returns {Promise<boolean>} True if shared or copied.
 */
export async function shareTransitInfo({ title = 'Visit Braga — Mobilidade', text = '', url = '' } = {}) {
  logCall('shareTransitInfo', { title });
  const dict = getDict();
  const targetUrl = url || window.location.href;
  const fullText = text ? `${text}\n${targetUrl}` : targetUrl;

  if (navigator.share) {
    try {
      await navigator.share({ title, text, url: targetUrl });
      return true;
    } catch (error) {
      if (error?.name === 'AbortError') return false;
    }
  }

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(fullText);
      showAppToast(dict.shareCopiedToast || 'Copiado!');
      return true;
    }
  } catch {
    // Fallback ignored
  }

  showAppToast(dict.shareFailedToast || targetUrl);
  return false;
}
