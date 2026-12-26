/**
 * Feature: Unified Global Search from the Home Screen
 *
 * Allows visitors to search across every mobility service in both "Viajar para
 * Braga" (`#section-arrive`), "Na Cidade" (`#section-around`), and the
 * integrated "Estacionamentos em Braga" view directly from `#home-menu`.
 *
 * Results are grouped by section and rendered strictly via DOM nodes (`textContent`).
 * External services open safely in a new tab (`rel="noopener noreferrer"`);
 * built-in views and live panels jump straight to their destination inside the app.
 */

import { APP_CONFIG } from './config.js';
import { logCall } from './logger.js';
import { TRANSLATIONS } from './translations.js';
import { normalizeSearchText } from './search.js';

const MAX_RESULTS_PER_GROUP = 5;

let onNavigateToSectionCb = null;
let onNavigateToParkingCb = null;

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
 * Clears all child nodes safely from an element.
 *
 * @param {HTMLElement | null} el - Element to clear.
 * @returns {void}
 */
function clearNode(el) {
  if (!el) return;
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
}

/**
 * Collects searchable entries live from the DOM so localized text and URLs stay in sync.
 *
 * @param {string} sectionKey - 'arrive' or 'around'.
 * @returns {Array<{
 *   title: string,
 *   subtitle: string,
 *   category: string,
 *   searchable: string,
 *   href: string | null,
 *   targetView: 'parking' | null,
 *   sectionKey: 'arrive' | 'around',
 *   accordionId: string | null
 * }>} Search index entries for the section.
 */
function collectSectionEntries(sectionKey) {
  const section = document.getElementById(`section-${sectionKey}`);
  if (!section) return [];

  const entries = [];
  const accordions = section.querySelectorAll('details.service-accordion');

  accordions.forEach((accordion) => {
    const category = (accordion.querySelector('.summary-left')?.textContent || '').trim();
    const accordionId = accordion.id || null;
    const cards = accordion.querySelectorAll('.card');

    const lastMileCards = accordion.querySelectorAll('.lastmile-card');
    if (cards.length === 0 && lastMileCards.length > 0) {
      lastMileCards.forEach((lm) => {
        const title = (lm.querySelector('.lastmile-card-head')?.textContent || '').trim();
        const subtitle = (lm.querySelector('.lastmile-card-meta')?.textContent || '').trim();
        if (!title) return;
        entries.push({
          title,
          subtitle,
          category,
          searchable: normalizeSearchText(`${category} ${title} ${subtitle} ${accordion.dataset.searchKeywords || ''}`),
          href: null,
          targetView: null,
          sectionKey,
          accordionId
        });
      });
      return;
    }

    const accCards = accordion.querySelectorAll('.acc-info-card');
    if (cards.length === 0 && accCards.length > 0) {
      accCards.forEach((ac) => {
        const title = (ac.querySelector('h4')?.textContent || '').trim();
        const subtitle = (ac.querySelector('p')?.textContent || '').trim();
        if (!title) return;
        entries.push({
          title,
          subtitle,
          category,
          searchable: normalizeSearchText(`${category} ${title} ${subtitle} ${accordion.dataset.searchKeywords || ''}`),
          href: null,
          targetView: null,
          sectionKey,
          accordionId
        });
      });
      return;
    }

    if (cards.length === 0 && accordion.dataset.searchKeywords) {
      entries.push({
        title: category,
        subtitle: getDict().homeSearchOpenView,
        category,
        searchable: normalizeSearchText(`${category} ${accordion.dataset.searchKeywords}`),
        href: null,
        targetView: null,
        sectionKey,
        accordionId
      });
      return;
    }

    cards.forEach((card) => {
      const title = (card.querySelector('.card-text')?.textContent || '').trim();
      const subtitle = (card.querySelector('.card-subtitle')?.textContent || '').trim();
      const keywords = card.dataset.keywords || '';
      const isParkingTrigger = card.id === 'open-parking-car-btn';
      const anchorEl = card.tagName === 'A' ? card : card.querySelector('a.card-main-link');
      const href = anchorEl && anchorEl.getAttribute('href') ? anchorEl.getAttribute('href') : null;

      if (!title) return;

      entries.push({
        title,
        subtitle,
        category,
        searchable: normalizeSearchText(`${category} ${title} ${subtitle} ${keywords}`),
        href,
        targetView: isParkingTrigger ? 'parking' : null,
        sectionKey,
        accordionId
      });
    });
  });

  return entries;
}

/**
 * Scores a searchable entry against a normalized query so exact/prefix title matches rank first.
 *
 * @param {object} entry - Index entry.
 * @param {string} query - Normalized search query.
 * @returns {number} Relevance score (0 means no match).
 */
function scoreEntry(entry, query) {
  const tokens = query.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return 0;

  for (const token of tokens) {
    if (!entry.searchable.includes(token)) {
      return 0;
    }
  }

  const normTitle = normalizeSearchText(entry.title);
  if (normTitle.startsWith(query)) return 4;
  if (normTitle.includes(query)) return 3;
  if (normalizeSearchText(entry.category).includes(query)) return 2;
  return 1;
}

/**
 * Renders grouped global search results inside `#home-search-results`.
 *
 * @returns {void}
 */
export function renderHomeSearchResults() {
  const input = document.getElementById('home-search-input');
  const clearBtn = document.getElementById('home-search-clear');
  const resultsEl = document.getElementById('home-search-results');
  if (!input || !resultsEl) return;

  const rawQuery = input.value;
  const query = normalizeSearchText(rawQuery);

  if (clearBtn) {
    clearBtn.style.display = rawQuery.length > 0 ? 'flex' : 'none';
  }

  if (!query) {
    clearNode(resultsEl);
    resultsEl.classList.add('is-hidden');
    return;
  }

  const dict = getDict();
  const groups = [
    { key: 'arrive', label: dict.homeSearchGroupArrive },
    { key: 'around', label: dict.homeSearchGroupAround }
  ];

  clearNode(resultsEl);
  let totalRendered = 0;

  groups.forEach(({ key, label }) => {
    const matches = collectSectionEntries(key)
      .map((entry) => ({ entry, score: scoreEntry(entry, query) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_RESULTS_PER_GROUP)
      .map((item) => item.entry);

    if (matches.length === 0) return;

    const groupTitle = document.createElement('div');
    groupTitle.className = 'home-search-group-title';
    groupTitle.textContent = label;
    resultsEl.appendChild(groupTitle);

    const list = document.createElement('div');
    list.className = 'home-search-list';

    matches.forEach((entry) => {
      totalRendered += 1;
      const isExternal = Boolean(entry.href);
      const item = document.createElement(isExternal ? 'a' : 'button');
      item.className = 'home-search-item';

      if (isExternal) {
        item.setAttribute('href', entry.href);
        item.setAttribute('target', '_blank');
        item.setAttribute('rel', 'noopener noreferrer');
      } else {
        item.setAttribute('type', 'button');
        item.addEventListener('click', () => {
          clearHomeSearch(false);
          if (entry.targetView === 'parking' && onNavigateToParkingCb) {
            onNavigateToParkingCb();
          } else if (onNavigateToSectionCb) {
            onNavigateToSectionCb(entry.sectionKey, entry.accordionId);
          }
        });
      }

      const textCol = document.createElement('span');
      textCol.className = 'home-search-item-text';

      const titleEl = document.createElement('span');
      titleEl.className = 'home-search-item-title';
      titleEl.textContent = entry.title;

      const subEl = document.createElement('span');
      subEl.className = 'home-search-item-sub';
      subEl.textContent = entry.subtitle || entry.category;

      textCol.appendChild(titleEl);
      textCol.appendChild(subEl);

      const actionIcon = document.createElement('i');
      actionIcon.className = isExternal
        ? 'fa-solid fa-arrow-up-right-from-square home-search-item-icon'
        : 'fa-solid fa-chevron-right home-search-item-icon';
      actionIcon.setAttribute('aria-hidden', 'true');

      item.appendChild(textCol);
      item.appendChild(actionIcon);
      list.appendChild(item);
    });

    resultsEl.appendChild(list);
  });

  if (totalRendered === 0) {
    const empty = document.createElement('div');
    empty.className = 'home-search-empty';

    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-magnifying-glass';
    icon.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.textContent = dict.homeSearchEmpty;

    empty.appendChild(icon);
    empty.appendChild(text);
    resultsEl.appendChild(empty);
  }

  resultsEl.classList.remove('is-hidden');
}

/**
 * Clears the home global search bar and hides the inline results list.
 *
 * @param {boolean} [focusInput=false] - Whether to refocus the search input.
 * @returns {void}
 */
export function clearHomeSearch(focusInput = false) {
  logCall('clearHomeSearch', { focusInput });
  const input = document.getElementById('home-search-input');
  if (!input) return;
  input.value = '';
  renderHomeSearchResults();
  if (focusInput) {
    input.focus();
  }
}

/**
 * Initializes the Home screen global search input and navigation callbacks.
 *
 * @param {object} options - Navigation handlers.
 * @param {(sectionKey: 'arrive' | 'around', accordionId: string | null) => void} options.onNavigateToSection
 * @param {() => void} options.onNavigateToParking
 * @returns {void}
 */
export function initHomeSearch({ onNavigateToSection, onNavigateToParking } = {}) {
  logCall('initHomeSearch');
  onNavigateToSectionCb = typeof onNavigateToSection === 'function' ? onNavigateToSection : null;
  onNavigateToParkingCb = typeof onNavigateToParking === 'function' ? onNavigateToParking : null;

  const input = document.getElementById('home-search-input');
  const clearBtn = document.getElementById('home-search-clear');

  if (input) {
    input.addEventListener('input', () => {
      renderHomeSearchResults();
    });

    input.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && input.value.length > 0) {
        event.stopPropagation();
        clearHomeSearch(true);
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      clearHomeSearch(true);
    });
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('braga:langchange', () => {
      if (input && input.value.trim().length > 0) {
        renderHomeSearchResults();
      }
    });
  }
}
