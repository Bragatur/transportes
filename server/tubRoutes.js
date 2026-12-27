/**
 * Feature: Express REST Proxy Routes for TUB Real-Time Bus Schedules
 *
 * Exposes validated, cache-controlled JSON endpoints under `/api/tub/*` that
 * proxy Braga's live TUB transit data to the browser without exposing any
 * upstream credentials or accepting arbitrary URLs.
 *
 * Use cases:
 * - `GET /api/tub/featured-stops`: Key tourist & hub stops in Braga.
 * - `GET /api/tub/all-stops`: Complete GTFS Braga TUB network stops for the interactive map.
 * - `GET /api/tub/stops?q=...` or `?lat=...&lon=...`: Search stops by name or GPS proximity.
 * - `GET /api/tub/places?q=...`: Search Braga stops and landmarks for route planning.
 * - `GET /api/tub/plan?from=...&to=...&time=...`: Point-to-point TUB route planning.
 * - `GET /api/tub/departures?stopId=...&line=...&n=...`: Upcoming live/scheduled departures.
 * - `GET /api/tub/lines`: All currently active TUB urban bus lines across Braga.
 * - `GET /api/tub/trip?tripId=...`: Full stop-by-stop schedule for a selected bus trip.
 * - `GET /api/tub/trains?direction=...&n=...`: Live CP trains between Porto and Braga.
 * - `GET /api/tub/alerts`: Active Braga mobility alerts.
 */

import express from 'express';
import {
  getFeaturedStops,
  getAllTubMapStops,
  searchTubStops,
  searchBragaPlaces,
  getStopDepartures,
  getActiveTubLines,
  getTubTripSchedule,
  planTubJourney,
  getCpTrainDepartures,
  getMobilityAlerts,
  isValidTubStopId,
  isValidTubTripId,
  isValidLineFilter,
  isValidPlanPlace,
  isValidPlanTime,
  isWithinBragaBounds
} from './tubMobilityService.js';

/**
 * Logs an incoming API route invocation with structured info parameters.
 *
 * @param {string} routeName - Endpoint path suffix under `/api/tub`.
 * @param {Record<string, unknown>} [params={}] - Sanitized request parameters.
 * @returns {void}
 */
function logRouteCall(routeName, params = {}) {
  console.info(`[BragaMobility:Route] ${routeName}`, params);
}

/**
 * Builds and returns the Express router handling `/api/tub/*` endpoints.
 *
 * @returns {import('express').Router} Configured Express router.
 */
export function createTubRouter() {
  const router = express.Router();

  // Never cache live transit responses in proxies or browser HTTP cache
  router.use((_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  router.get('/featured-stops', (_req, res) => {
    logRouteCall('GET /featured-stops');
    res.json({ stops: getFeaturedStops() });
  });

  router.get('/all-stops', async (_req, res) => {
    logRouteCall('GET /all-stops');
    try {
      const result = await getAllTubMapStops();
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.json(result);
    } catch (error) {
      console.error('[BragaMobility:TUB] /all-stops failed:', error.message);
      return res.status(502).json({ error: 'Unable to fetch all TUB stops right now.', code: 'UPSTREAM_ERROR' });
    }
  });

  router.get('/stops', async (req, res) => {
    logRouteCall('GET /stops', { q: req.query.q || null, lat: req.query.lat || null, lon: req.query.lon || null });
    try {
      const hasCoords = req.query.lat !== undefined || req.query.lon !== undefined;
      if (hasCoords) {
        const lat = Number(req.query.lat);
        const lon = Number(req.query.lon);
        if (!isWithinBragaBounds(lat, lon)) {
          return res.status(400).json({
            error: 'Coordinates are outside Braga municipality bounds.',
            code: 'OUT_OF_BOUNDS'
          });
        }
        const result = await searchTubStops({ lat, lon });
        return res.json(result);
      }

      const query = typeof req.query.q === 'string' ? req.query.q : '';
      const result = await searchTubStops({ query });
      return res.json(result);
    } catch (error) {
      console.error('[BragaMobility:TUB] /stops failed:', error.message);
      return res.status(502).json({ error: 'Unable to fetch TUB stops right now.', code: 'UPSTREAM_ERROR' });
    }
  });

  router.get('/places', async (req, res) => {
    logRouteCall('GET /places', { q: req.query.q || null });
    try {
      const query = typeof req.query.q === 'string' ? req.query.q : '';
      const result = await searchBragaPlaces({ query });
      return res.json(result);
    } catch (error) {
      console.error('[BragaMobility:TUB] /places failed:', error.message);
      return res.status(502).json({ error: 'Unable to search Braga places right now.', code: 'UPSTREAM_ERROR' });
    }
  });

  router.get('/plan', async (req, res) => {
    const from = typeof req.query.from === 'string' ? req.query.from.trim() : '';
    const to = typeof req.query.to === 'string' ? req.query.to.trim() : '';
    const time = typeof req.query.time === 'string' ? req.query.time.trim() : '';
    logRouteCall('GET /plan', { from, to, time: time || null });
    try {
      if (!isValidPlanPlace(from) || !isValidPlanPlace(to)) {
        return res.status(400).json({
          error: 'Origin and destination must be valid Braga TUB stops or coordinates inside Braga.',
          code: 'INVALID_PLACE'
        });
      }

      if (!isValidPlanTime(time)) {
        return res.status(400).json({
          error: 'Invalid departure time format. Use HH:MM or ISO-8601.',
          code: 'INVALID_TIME'
        });
      }

      if (from === to) {
        return res.status(400).json({
          error: 'Origin and destination cannot be identical.',
          code: 'SAME_ORIGIN_DESTINATION'
        });
      }

      const result = await planTubJourney({ from, to, time });
      return res.json(result);
    } catch (error) {
      console.error('[BragaMobility:TUB] /plan failed:', error.message);
      return res.status(502).json({ error: 'Unable to plan TUB route right now.', code: 'UPSTREAM_ERROR' });
    }
  });

  router.get('/departures', async (req, res) => {
    const stopId = req.query.stopId;
    const line = typeof req.query.line === 'string' ? req.query.line.trim() : '';
    const limit = req.query.n !== undefined ? Number(req.query.n) : 16;
    logRouteCall('GET /departures', { stopId, line: line || null, limit });
    try {
      if (!isValidTubStopId(stopId)) {
        return res.status(400).json({ error: 'Invalid TUB stopId.', code: 'INVALID_STOP_ID' });
      }

      if (line && !isValidLineFilter(line)) {
        return res.status(400).json({ error: 'Invalid TUB line filter.', code: 'INVALID_LINE' });
      }

      const result = await getStopDepartures({ stopId, limit, line });
      return res.json(result);
    } catch (error) {
      console.error('[BragaMobility:TUB] /departures failed:', error.message);
      return res.status(502).json({ error: 'Unable to fetch TUB departures right now.', code: 'UPSTREAM_ERROR' });
    }
  });

  router.get('/lines', async (_req, res) => {
    logRouteCall('GET /lines');
    try {
      const result = await getActiveTubLines();
      return res.json(result);
    } catch (error) {
      console.error('[BragaMobility:TUB] /lines failed:', error.message);
      return res.status(502).json({ error: 'Unable to fetch active TUB lines right now.', code: 'UPSTREAM_ERROR' });
    }
  });

  router.get('/trip', async (req, res) => {
    const tripId = req.query.tripId;
    logRouteCall('GET /trip', { tripId });
    try {
      if (!isValidTubTripId(tripId)) {
        return res.status(400).json({ error: 'Invalid TUB tripId.', code: 'INVALID_TRIP_ID' });
      }
      const result = await getTubTripSchedule(tripId);
      return res.json(result);
    } catch (error) {
      console.error('[BragaMobility:TUB] /trip failed:', error.message);
      return res.status(502).json({ error: 'Unable to fetch TUB trip schedule right now.', code: 'UPSTREAM_ERROR' });
    }
  });

  router.get('/trains', async (req, res) => {
    const direction = req.query.direction === 'braga-porto' ? 'braga-porto' : 'porto-braga';
    const limit = req.query.n !== undefined ? Number(req.query.n) : 6;
    logRouteCall('GET /trains', { direction, limit });
    try {
      const result = await getCpTrainDepartures({ direction, limit });
      return res.json(result);
    } catch (error) {
      console.error('[BragaMobility:TUB] /trains failed:', error.message);
      return res.status(502).json({ error: 'Unable to fetch CP train schedules right now.', code: 'UPSTREAM_ERROR' });
    }
  });

  router.get('/alerts', (_req, res) => {
    logRouteCall('GET /alerts');
    res.json(getMobilityAlerts());
  });

  return router;
}
