/**
 * Feature: Integrated Car Parking in Braga View (Schedules, Parks & Payment Apps)
 *
 * Replaces the external link to parkingbraga.vercel.app with a native, in-app
 * section rendered inside the main Visit Braga glass panel over the exact same
 * background photo (/public/Braga_em_Fotos_018.jpg). Displays real-time free
 * surface parking notices on Sundays and Portuguese / Braga municipal holidays
 * (including São João on June 24 and movable Christian holidays), surface vs.
 * underground parking rules, direct maps/EUB links, and mobile payment apps
 * (iParque, Via Verde, EasyPark).
 *
 * Use cases:
 * - Navigating seamlessly from "Estacionamento (Automóvel)" to #estacionamento.
 * - Automatically alerting visitors when on-street surface parking is free today.
 * - Returning cleanly to "Na Cidade" with the parking accordion expanded.
 */

import { logCall } from './logger.js';

/**
 * Formats a Date object as MM-DD in local time.
 *
 * @param {Date} date - Date instance to format.
 * @returns {string} Zero-padded month-day string (e.g., "06-24").
 */
function formatMonthDay(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}-${day}`;
}

/**
 * Computes Easter Sunday for a given Gregorian year using the Anonymous Gregorian algorithm.
 *
 * @param {number} year - Four-digit Gregorian calendar year.
 * @returns {Date} Local Date set to Easter Sunday of that year.
 */
export function computeEasterSunday(year) {
  const f = Math.floor;
  const g = year % 19;
  const c = f(year / 100);
  const h = (c - f(c / 4) - f((8 * c + 13) / 25) + 19 * g + 15) % 30;
  const i = h - f(h / 28) * (1 - f(29 / (h + 1)) * f((21 - g) / 11));
  const j = (year + f(year / 4) + i + 2 - c + f(c / 4)) % 7;
  const l = i - j;
  const month = 3 + f((l + 40) / 44);
  const day = l + 28 - 31 * f(month / 4);
  return new Date(year, month - 1, day);
}

/**
 * Returns the list of Portuguese national holidays and Braga's municipal holiday
 * (São João — June 24), plus movable feasts (Good Friday, Easter Sunday, Corpus Christi),
 * formatted as MM-DD strings for the given year.
 *
 * @param {number} year - Four-digit Gregorian year.
 * @returns {string[]} Array of MM-DD holiday strings.
 */
export function getBragaParkingHolidays(year) {
  const easter = computeEasterSunday(year);

  const goodFriday = new Date(easter);
  goodFriday.setDate(easter.getDate() - 2);

  const corpusChristi = new Date(easter);
  corpusChristi.setDate(easter.getDate() + 60);

  return [
    '01-01', // Ano Novo
    '04-25', // Dia da Liberdade
    '05-01', // Dia do Trabalhador
    '06-10', // Dia de Portugal
    '06-24', // São João (Feriado Municipal de Braga)
    '08-15', // Assunção de Nossa Senhora
    '10-05', // Implantação da República
    '11-01', // Dia de Todos os Santos
    '12-01', // Restauração da Independência
    '12-08', // Imaculada Conceição
    '12-25', // Natal
    formatMonthDay(goodFriday),
    formatMonthDay(easter),
    formatMonthDay(corpusChristi)
  ];
}

/**
 * Determines whether on-street surface parking in Braga is free on the given date
 * (Sundays, Portuguese national holidays, or Braga's São João municipal holiday).
 *
 * @param {Date} [date=new Date()] - Date to evaluate.
 * @returns {boolean} True when surface parking is free all day.
 */
export function isFreeSurfaceParkingDay(date = new Date()) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return false;
  }
  if (date.getDay() === 0) {
    return true;
  }
  const holidays = getBragaParkingHolidays(date.getFullYear());
  return holidays.includes(formatMonthDay(date));
}

/**
 * Updates the visibility of the "Free Surface Parking Today!" banner inside #section-parking.
 *
 * @param {Date} [date=new Date()] - Reference date to evaluate.
 * @returns {boolean} True if the banner is visible.
 */
export function updateParkingFreeBanner(date = new Date()) {
  const banner = document.getElementById('parking-holiday-banner');
  const isFree = isFreeSurfaceParkingDay(date);
  if (banner) {
    banner.style.display = isFree ? 'flex' : 'none';
  }
  return isFree;
}

/**
 * Wires up navigation triggers and holiday banner detection for the integrated
 * Car Parking in Braga in-app view.
 *
 * @param {object} [options={}] - Integration callbacks with the navigation module.
 * @param {() => void} [options.onOpenParking] - Invoked when the parking card is clicked.
 * @param {() => void} [options.onBackToCity] - Invoked when returning to "Na Cidade".
 * @returns {void}
 */
export function initParkingModal({ onOpenParking, onBackToCity } = {}) {
  logCall('initParkingModal');
  const openBtn = document.getElementById('open-parking-car-btn');
  const backBtn = document.getElementById('parking-back-btn');

  updateParkingFreeBanner(new Date());

  if (openBtn && typeof onOpenParking === 'function') {
    openBtn.addEventListener('click', () => {
      updateParkingFreeBanner(new Date());
      onOpenParking();
    });
  }

  if (backBtn && typeof onBackToCity === 'function') {
    backBtn.addEventListener('click', () => {
      onBackToCity();
    });
  }
}
