/**
 * Feature: Centralized Application Configuration & Service Catalog
 *
 * This module groups all configurable parameters for the "Mobilidade em Braga"
 * web application into a single source of truth. By centralizing storage keys,
 * supported languages (PT, EN, ES, FR, DE, IT), route hashes, timing thresholds,
 * accordion behavior, operator logo assets, and external service links, updates
 * can be made safely without hunting through markup or logic.
 *
 * Use cases:
 * - Adjusting supported languages and default fallback language.
 * - Managing localized external URLs so tourists land on the right language version.
 * - Configuring loader safety timeout, view transitions, and exclusive accordions.
 * - Mapping navigation sections to URL hashes for browser Back/Forward support.
 * - Validating links, logos, and IDs programmatically in automated read-only tests.
 */

export const APP_CONFIG = {
  /** Default fallback language code */
  defaultLang: 'pt',

  /** Ordered list of supported ISO 639-1 language codes */
  supportedLangs: ['pt', 'en', 'es', 'fr', 'de', 'it'],

  /** Human-readable display labels for the language dropdown */
  languageLabels: {
    pt: 'Português',
    en: 'English',
    es: 'Español',
    fr: 'Français',
    de: 'Deutsch',
    it: 'Italiano'
  },

  /** Compact language codes rendered inside the top-right switcher button */
  languageShortCodes: {
    pt: 'PT',
    en: 'EN',
    es: 'ES',
    fr: 'FR',
    de: 'DE',
    it: 'IT'
  },

  /** LocalStorage keys used to persist user preferences */
  storageKeys: {
    language: 'braga_mobility_lang',
    favoriteTubStops: 'braga_tub_favorite_stops',
    mapStyle: 'braga_map_style_v2'
  },

  /** Background hero photo path and loader safety timeout (ms) */
  loader: {
    backgroundImageUrl: '/public/Braga_em_Fotos_018.jpg',
    fallbackTimeoutMs: 2500,
    fadeDurationMs: 600
  },

  /** Footer institutional logo paths per language */
  brandLogos: {
    pt: '/public/braga-brand-pt.svg',
    default: '/public/braga-brand.svg'
  },

  /** Verified local operator logo assets bundled inside /public/logos/ */
  operatorLogos: [
    '/public/logos/cp.webp',
    '/public/logos/cctb.webp',
    '/public/logos/redeexpressos.webp',
    '/public/logos/flixbus.webp',
    '/public/logos/getbus.webp',
    '/public/logos/cavado.jpg',
    '/public/logos/ave.jpg'
  ],

  /** Mapping between internal section identifiers and URL hash fragments */
  routes: {
    home: '',
    arrive: '#viajar',
    around: '#cidade',
    parking: '#estacionamento',
    map: '#mapa'
  },

  /** Transition duration (ms) used when switching between Home and Section views */
  viewTransitionMs: 160,

  /** Accordion UX configuration */
  accordions: {
    /** When true, opening an accordion closes sibling accordions unless searching */
    exclusiveMode: true
  },

  /** Progressive Web App configuration & required icon inventory */
  pwa: {
    serviceWorkerUrl: '/sw.js',
    manifestUrl: '/manifest.json',
    icons: [
      '/public/pwa-192x192.png',
      '/public/pwa-512x512.png',
      '/public/pwa-maskable-512x512.png',
      '/public/apple-touch-icon.png'
    ]
  },

  /** Real-time TUB Braga urban bus schedule lookup settings */
  tubLive: {
    apiBase: '/api/tub',
    defaultStopId: 'pt-Transportes-Urbanos-de-Braga_146',
    refreshIntervalMs: 30000,
    searchDebounceMs: 280,
    defaultDepartureLimit: 16,
    maxFavoriteStops: 10
  },

  /** Interactive Braga map settings (CARTO Basemaps public raster key) */
  map: {
    cartoApiKey: 'cb1_26xx_5_ac54ea418be1458f10c7dc95',
    defaultStyle: 'light'
  },

  /**
   * Localized external URLs keyed by anchor element ID.
   * Each entry provides a `default` URL and optional language-specific overrides.
   */
  localizedLinks: {
    'link-cp': {
      pt: 'https://www.cp.pt/passageiros/pt',
      en: 'https://www.cp.pt/passageiros/en',
      es: 'https://www.cp.pt/passageiros/en',
      fr: 'https://www.cp.pt/passageiros/en',
      de: 'https://www.cp.pt/passageiros/en',
      it: 'https://www.cp.pt/passageiros/en',
      default: 'https://www.cp.pt/passageiros/pt'
    },
    'link-airport-cp': {
      pt: 'https://www.cp.pt/passageiros/pt',
      en: 'https://www.cp.pt/passageiros/en',
      es: 'https://www.cp.pt/passageiros/en',
      fr: 'https://www.cp.pt/passageiros/en',
      de: 'https://www.cp.pt/passageiros/en',
      it: 'https://www.cp.pt/passageiros/en',
      default: 'https://www.cp.pt/passageiros/pt'
    },
    'link-flix': {
      pt: 'https://www.flixbus.pt/',
      en: 'https://global.flixbus.com/',
      es: 'https://www.flixbus.es/',
      fr: 'https://www.flixbus.fr/',
      de: 'https://www.flixbus.de/',
      it: 'https://www.flixbus.it/',
      default: 'https://www.flixbus.pt/'
    },
    'link-get': {
      pt: 'https://www.getbus.eu/pt/',
      en: 'https://www.getbus.eu/en/',
      es: 'https://www.getbus.eu/en/',
      fr: 'https://www.getbus.eu/en/',
      de: 'https://www.getbus.eu/en/',
      it: 'https://www.getbus.eu/en/',
      default: 'https://www.getbus.eu/pt/'
    },
    'link-airport-getbus': {
      pt: 'https://www.getbus.eu/pt/',
      en: 'https://www.getbus.eu/en/',
      es: 'https://www.getbus.eu/en/',
      fr: 'https://www.getbus.eu/en/',
      de: 'https://www.getbus.eu/en/',
      it: 'https://www.getbus.eu/en/',
      default: 'https://www.getbus.eu/pt/'
    },
    'link-viaverde': {
      pt: 'https://visitors.viaverde.pt/pt',
      en: 'https://visitors.viaverde.pt/en',
      es: 'https://visitors.viaverde.pt/es',
      fr: 'https://visitors.viaverde.pt/fr',
      de: 'https://visitors.viaverde.pt/en',
      it: 'https://visitors.viaverde.pt/en',
      default: 'https://visitors.viaverde.pt/pt'
    },
    'link-ana': {
      pt: 'https://www.aeroportoporto.pt/pt/opo/home',
      en: 'https://www.aeroportoporto.pt/en/opo/home',
      es: 'https://www.aeroportoporto.pt/es/opo/home',
      fr: 'https://www.aeroportoporto.pt/fr/opo/home',
      de: 'https://www.aeroportoporto.pt/en/opo/home',
      it: 'https://www.aeroportoporto.pt/en/opo/home',
      default: 'https://www.aeroportoporto.pt/pt/opo/home'
    },
    'link-skyscanner': {
      pt: 'https://www.skyscanner.pt/',
      en: 'https://www.skyscanner.net/',
      es: 'https://www.skyscanner.es/',
      fr: 'https://www.skyscanner.fr/',
      de: 'https://www.skyscanner.de/',
      it: 'https://www.skyscanner.it/',
      default: 'https://www.skyscanner.pt/'
    },
    'link-kayak': {
      pt: 'https://www.kayak.pt/cars',
      en: 'https://www.kayak.com/cars',
      es: 'https://www.kayak.es/cars',
      fr: 'https://www.kayak.fr/cars',
      de: 'https://www.kayak.de/cars',
      it: 'https://www.kayak.it/cars',
      default: 'https://www.kayak.pt/cars'
    },
    'link-blablacar': {
      pt: 'https://www.blablacar.pt/',
      en: 'https://www.blablacar.co.uk/',
      es: 'https://www.blablacar.es/',
      fr: 'https://www.blablacar.fr/',
      de: 'https://www.blablacar.de/',
      it: 'https://www.blablacar.it/',
      default: 'https://www.blablacar.pt/'
    },
    'link-park4night': {
      pt: 'https://park4night.com/pt/search?lat=41.5454&lng=-8.4265&z=13',
      en: 'https://park4night.com/en/search?lat=41.5454&lng=-8.4265&z=13',
      es: 'https://park4night.com/es/search?lat=41.5454&lng=-8.4265&z=13',
      fr: 'https://park4night.com/fr/search?lat=41.5454&lng=-8.4265&z=13',
      de: 'https://park4night.com/de/search?lat=41.5454&lng=-8.4265&z=13',
      it: 'https://park4night.com/it/search?lat=41.5454&lng=-8.4265&z=13',
      default: 'https://park4night.com/en/search?lat=41.5454&lng=-8.4265&z=13'
    },
    'link-uber': {
      pt: 'https://www.uber.com/pt/pt/',
      en: 'https://www.uber.com/pt/en/',
      es: 'https://www.uber.com/es/es/',
      fr: 'https://www.uber.com/fr/fr/',
      de: 'https://www.uber.com/de/de/',
      it: 'https://www.uber.com/it/it/',
      default: 'https://www.uber.com/pt/pt/'
    },
    'link-bolt': {
      pt: 'https://www.bolt.eu/pt-pt/',
      en: 'https://www.bolt.eu/en/',
      es: 'https://www.bolt.eu/es-es/',
      fr: 'https://www.bolt.eu/fr-fr/',
      de: 'https://www.bolt.eu/de-de/',
      it: 'https://www.bolt.eu/it-it/',
      default: 'https://www.bolt.eu/'
    },
    'link-mobie': {
      pt: 'https://www.mobie.pt/carregarveiculo/encontrarpostodecarregamento',
      en: 'https://www.mobie.pt/en/chargevehicle/findachargingstation',
      es: 'https://www.mobie.pt/en/chargevehicle/findachargingstation',
      fr: 'https://www.mobie.pt/en/chargevehicle/findachargingstation',
      de: 'https://www.mobie.pt/en/chargevehicle/findachargingstation',
      it: 'https://www.mobie.pt/en/chargevehicle/findachargingstation',
      default: 'https://www.mobie.pt/en/chargevehicle/findachargingstation'
    },
    'link-electromaps': {
      pt: 'https://www.electromaps.com/pt',
      en: 'https://www.electromaps.com/en',
      es: 'https://www.electromaps.com/es',
      fr: 'https://www.electromaps.com/fr',
      de: 'https://www.electromaps.com/de',
      it: 'https://www.electromaps.com/it',
      default: 'https://www.electromaps.com/pt'
    }
  }
};

/**
 * Resolves the appropriate localized URL for a configured external service link.
 *
 * @param {string} linkId - DOM id of the anchor element.
 * @param {string} lang - Active ISO 639-1 language code.
 * @returns {string | null} Resolved URL or null if linkId is not configured.
 */
export function getLocalizedUrl(linkId, lang) {
  const entry = APP_CONFIG.localizedLinks[linkId];
  if (!entry) {
    return null;
  }
  return entry[lang] || entry.default;
}
