/**
 * TMDb API Configuration
 * Handles all communication with The Movie Database API
 */

require('dotenv').config();
const axios = require('axios');
const { db } = require('./db');

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const CACHE_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

/**
 * Fetch data from TMDb API
 * @param {string} endpoint - API endpoint
 * @param {Object} params - Query parameters
 * @returns {Promise<Object>} API response data
 */
const fetchFromTmdb = async (endpoint, params = {}) => {
  try {
    if (!TMDB_API_KEY) {
      throw new Error('TMDb API key is not configured');
    }

    const response = await axios.get(`${TMDB_BASE_URL}${endpoint}`, {
      params: {
        api_key: TMDB_API_KEY,
        language: params.language || 'en-US',
        ...params
      },
      timeout: 10000 // 10 second timeout
    });

    return response.data;
  } catch (error) {
    console.error('TMDb API Error:', error.message);
    if (error.response) {
      throw new Error(`TMDb API Error: ${error.response.status} - ${error.response.statusText}`);
    }
    throw new Error('Failed to fetch from TMDb API');
  }
};

/**
 * Get cached movie data from database
 * @param {string|number} tmdbId - TMDb movie ID
 * @returns {Promise<Object|null>} Cached movie data or null
 */
const getFromCache = async (tmdbId) => {
  return new Promise((resolve, reject) => {
    db.get(
      'SELECT data, lastFetched FROM movie_cache WHERE tmdbId = ?',
      [tmdbId],
      (err, row) => {
        if (err) return reject(err);
        if (!row) return resolve(null);

        const cacheAge = new Date() - new Date(row.lastFetched);
        const isCacheValid = cacheAge < CACHE_DURATION;

        if (isCacheValid) {
          try {
            resolve(JSON.parse(row.data));
          } catch (parseError) {
            console.error('Error parsing cached data:', parseError);
            resolve(null);
          }
        } else {
          resolve(null);
        }
      }
    );
  });
};

/**
 * Save movie data to cache
 * @param {string|number} tmdbId - TMDb movie ID
 * @param {Object} data - Movie data to cache
 */
const saveToCache = (tmdbId, data) => {
  const dataString = JSON.stringify(data);
  db.run(
    'INSERT OR REPLACE INTO movie_cache (tmdbId, data, lastFetched) VALUES (?, ?, CURRENT_TIMESTAMP)',
    [tmdbId, dataString],
    (err) => {
      if (err) {
        console.error('Error saving to cache:', err);
      }
    }
  );
};

/**
 * Clear old cache entries
 */
const clearOldCache = () => {
  const cutoffDate = new Date(Date.now() - CACHE_DURATION).toISOString();
  db.run(
    'DELETE FROM movie_cache WHERE lastFetched < ?',
    [cutoffDate],
    function(err) {
      if (err) {
        console.error('Error clearing old cache:', err);
      } else if (this.changes > 0) {
        console.log(`✓ Cleared ${this.changes} old cache entries`);
      }
    }
  );
};

// Clear old cache on startup
setTimeout(clearOldCache, 5000);

// Clear old cache every 24 hours
setInterval(clearOldCache, 24 * 60 * 60 * 1000);

module.exports = {
  fetchFromTmdb,
  getFromCache,
  saveToCache,
  TMDB_API_KEY
};
