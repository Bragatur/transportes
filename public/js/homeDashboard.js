/**
 * Feature: Home Screen Contextual Notices (Parking Holiday Pill)
 *
 * Keeps the Home screen focused on user-initiated navigation without displaying
 * unsolicited TUB bus schedules before the visitor selects a bus/transit feature.
 * Surfaces the automatic "Free Surface Parking Today!" pill on Sundays and
 * Portuguese / Braga municipal holidays (reusing `isFreeSurfaceParkingDay`).
 */

import { logCall } from './logger.js';
import { isFreeSurfaceParkingDay } from './parkingModal.js';

/**
 * Toggles the Home "Free Surface Parking Today" pill on Sundays and Braga holidays.
 *
 * @returns {void}
 */
function updateFreeParkingBadge() {
  const dashboard = document.getElementById('home-live-dashboard');
  const pill = document.getElementById('home-free-parking-pill');
  const isFree = isFreeSurfaceParkingDay(new Date());

  if (pill) {
    pill.style.display = isFree ? 'flex' : 'none';
  }
  if (dashboard) {
    dashboard.style.display = isFree ? 'flex' : 'none';
  }
}

/**
 * Refreshes contextual Home notices (without fetching TUB schedules on Home).
 *
 * @returns {void}
 */
export function refreshHomeDashboard() {
  logCall('refreshHomeDashboard');
  updateFreeParkingBadge();
}

/**
 * Initializes the Home screen contextual parking-holiday pill.
 *
 * @param {object} [options] - Integration callbacks.
 * @param {() => void} [options.onOpenParking] - Open Parking view.
 * @returns {void}
 */
export function initHomeDashboard({ onOpenParking } = {}) {
  logCall('initHomeDashboard');
  const freePill = document.getElementById('home-free-parking-pill');
  if (freePill && typeof onOpenParking === 'function') {
    freePill.addEventListener('click', () => onOpenParking());
  }

  refreshHomeDashboard();
}
