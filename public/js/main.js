/**
 * Feature: Application Bootstrap Entry Point
 *
 * Coordinates initialization of all feature modules for the "Mobilidade em
 * Braga" portal once the DOM is ready: internationalization (with persisted
 * language), exclusive accordions with item counts, smooth segmented navigation
 * with history sync, instant service search, accessible privacy modal, and
 * resilient background preloader.
 *
 * Use cases:
 * - Bootstrapping the static frontend cleanly via ES modules.
 * - Keeping search filter state synchronized when switching between tabs or home.
 */

import { logCall } from './logger.js';
import { initI18n } from './i18n.js';
import { initAccordions } from './accordions.js';
import { initNavigation, getActiveView, showSection } from './navigation.js';
import { initSearch, applyServiceSearch, clearServiceSearch } from './search.js';
import { initPrivacyModal } from './privacyModal.js';
import { initGuideModal } from './guideModal.js';
import { initParkingModal } from './parkingModal.js';
import { initTubLive, activateTubLive, deactivateTubLive, openTubLiveInCity } from './tubLive.js';
import { initSanctuariesLive, loadSanctuariesLive } from './sanctuariesLive.js';
import { initTrainsAndArrival, loadCpTrainsLive } from './trainsLive.js';
import { initBragaMap, ensureBragaMap, showRouteOnBragaMap } from './bragaMap.js';
import { initNearbyMe } from './nearbyMe.js';
import { initMobilityAlerts, syncMobilityAlertsVisibility } from './mobilityAlerts.js';
import { initHomeDashboard, refreshHomeDashboard } from './homeDashboard.js';
import { initHomeSearch, clearHomeSearch } from './homeSearch.js';
import { initPwa } from './pwa.js';
import { initLoader } from './loader.js';

/**
 * Attaches safe image fallback handlers to operator logos so broken images
 * gracefully reveal their paired icon fallback instead of an empty frame.
 *
 * @returns {void}
 */
export function initLogoFallbacks() {
  logCall('initLogoFallbacks');
  const logoImages = document.querySelectorAll('img.operator-logo');
  logoImages.forEach((img) => {
    img.addEventListener('error', () => {
      const wrapper = img.closest('.logo-wrapper');
      if (wrapper) {
        wrapper.classList.add('logo-fallback-active');
      }
    });
  });
}

/**
 * Bootstraps all frontend modules for the Braga Mobility portal.
 *
 * @returns {void}
 */
export function bootstrapApp() {
  logCall('bootstrapApp');
  initI18n();
  initLogoFallbacks();
  initAccordions();

  let pendingAccordionToOpen = null;

  const navigateAndOpenAccordion = (sectionId, accordionId) => {
    pendingAccordionToOpen = accordionId || null;
    if (getActiveView() === sectionId && accordionId) {
      pendingAccordionToOpen = null;
      const targetAcc = document.getElementById(accordionId);
      if (targetAcc) {
        targetAcc.open = true;
        targetAcc.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (accordionId === 'tub-live-accordion') activateTubLive();
      if (accordionId === 'sanctuaries-accordion') loadSanctuariesLive(false);
      if (accordionId === 'trains-accordion') loadCpTrainsLive(false);
      syncMobilityAlertsVisibility(sectionId);
      return;
    }
    showSection(sectionId, true);
  };

  initSearch({
    getActiveSection: () => {
      const view = getActiveView();
      return view === 'around' ? 'around' : 'arrive';
    },
    onSwitchSection: (targetSection) => {
      showSection(targetSection, true);
    }
  });

  initTubLive({
    onNavigateToCity: () => {
      showSection('around', true);
    },
    onShowMap: (itinerary) => {
      showRouteOnBragaMap(itinerary);
    }
  });

  initSanctuariesLive({
    onOpenTubLive: () => {
      navigateAndOpenAccordion('around', 'tub-live-accordion');
    },
    onShowMap: (itinerary) => {
      showRouteOnBragaMap(itinerary);
    }
  });

  initTrainsAndArrival({
    onOpenTubStop: (stopId, stopName) => {
      openTubLiveInCity({ stopId, stopName, tab: 'stops' });
    }
  });

  initBragaMap({
    onSelectTubStop: (stopId, stopName) => {
      openTubLiveInCity({ stopId, stopName, tab: 'stops' });
    },
    onNavigateToMap: () => {
      showSection('map', true);
    }
  });

  initNearbyMe({
    onOpenTubStop: (stopId, stopName) => {
      clearHomeSearch(false);
      openTubLiveInCity({ stopId, stopName, tab: 'stops' });
    },
    onOpenParking: () => {
      clearHomeSearch(false);
      showSection('parking', true);
    }
  });

  initHomeDashboard({
    onOpenParking: () => {
      clearHomeSearch(false);
      showSection('parking', true);
    }
  });

  initMobilityAlerts({
    getActiveView: () => getActiveView()
  });

  initHomeSearch({
    onNavigateToSection: (sectionId, accordionId) => {
      navigateAndOpenAccordion(sectionId, accordionId);
    },
    onNavigateToParking: () => {
      showSection('parking', true);
    }
  });

  // Wire 1-tap Home Quick Shortcuts
  const quickTubBtn = document.getElementById('quick-btn-tub');
  if (quickTubBtn) {
    quickTubBtn.addEventListener('click', () => {
      clearHomeSearch(false);
      navigateAndOpenAccordion('around', 'tub-live-accordion');
    });
  }

  const quickBomJesusBtn = document.getElementById('quick-btn-bomjesus');
  if (quickBomJesusBtn) {
    quickBomJesusBtn.addEventListener('click', () => {
      clearHomeSearch(false);
      navigateAndOpenAccordion('around', 'sanctuaries-accordion');
    });
  }

  const quickParkingBtn = document.getElementById('quick-btn-parking');
  if (quickParkingBtn) {
    quickParkingBtn.addEventListener('click', () => {
      clearHomeSearch(false);
      showSection('parking', true);
    });
  }

  const quickAirportBtn = document.getElementById('quick-btn-airport');
  if (quickAirportBtn) {
    quickAirportBtn.addEventListener('click', () => {
      clearHomeSearch(false);
      navigateAndOpenAccordion('arrive', 'plane-accordion');
    });
  }

  const quickMapBtn = document.getElementById('quick-btn-map');
  if (quickMapBtn) {
    quickMapBtn.addEventListener('click', () => {
      clearHomeSearch(false);
      showSection('map', true);
    });
  }

  const openFullscreenMapBtn = document.getElementById('open-fullscreen-map-btn');
  if (openFullscreenMapBtn) {
    openFullscreenMapBtn.addEventListener('click', () => {
      showSection('map', true);
    });
  }

  initNavigation({
    onViewChanged: (viewId) => {
      if (viewId === 'home') {
        pendingAccordionToOpen = null;
        clearServiceSearch(false);
        deactivateTubLive();
        refreshHomeDashboard();
      } else if (viewId === 'parking') {
        pendingAccordionToOpen = null;
        deactivateTubLive();
      } else if (viewId === 'map') {
        pendingAccordionToOpen = null;
        deactivateTubLive();
        ensureBragaMap();
      } else {
        applyServiceSearch();
        const targetAccId = pendingAccordionToOpen;
        pendingAccordionToOpen = null;

        if (targetAccId) {
          const targetAcc = document.getElementById(targetAccId);
          if (targetAcc) {
            targetAcc.open = true;
          }
          if (targetAccId === 'sanctuaries-accordion') {
            loadSanctuariesLive(false);
          }
          if (targetAccId === 'trains-accordion') {
            loadCpTrainsLive(false);
          }
        }

        if (viewId === 'around') {
          activateTubLive();
        } else {
          deactivateTubLive();
        }
      }
      syncMobilityAlertsVisibility(viewId);
    }
  });

  initPrivacyModal();
  initGuideModal();
  initParkingModal({
    onOpenParking: () => {
      showSection('parking', true);
    },
    onBackToCity: () => {
      navigateAndOpenAccordion('around', 'parking-accordion');
    }
  });
  initPwa();
  initLoader();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapApp);
} else {
  bootstrapApp();
}
