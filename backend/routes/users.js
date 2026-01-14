/**
 * User Routes
 * Handles user profile and watchlist operations
 */

const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth');
const { apiLimiter } = require('../middlewares/rateLimiter');
const {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  checkInWatchlist,
  getWatchlistCount,
  updatePreferences,
  clearWatchlist
} = require('../controllers/userController');

// Apply authentication and rate limiting to all user routes
router.use(authenticate);
router.use(apiLimiter);

/**
 * @route   GET /api/user/:id/watchlist
 * @desc    Get user's watchlist
 * @access  Private
 */
router.get('/:id/watchlist', getWatchlist);

/**
 * @route   POST /api/user/:id/watchlist
 * @desc    Add movie to watchlist
 * @access  Private
 */
router.post('/:id/watchlist', addToWatchlist);

/**
 * @route   DELETE /api/user/:id/watchlist/:tmdbId
 * @desc    Remove movie from watchlist
 * @access  Private
 */
router.delete('/:id/watchlist/:tmdbId', removeFromWatchlist);

/**
 * @route   GET /api/user/:id/watchlist/check/:tmdbId
 * @desc    Check if movie is in watchlist
 * @access  Private
 */
router.get('/:id/watchlist/check/:tmdbId', checkInWatchlist);

/**
 * @route   GET /api/user/:id/watchlist/count
 * @desc    Get watchlist count
 * @access  Private
 */
router.get('/:id/watchlist/count', getWatchlistCount);

/**
 * @route   PUT /api/user/:id/preferences
 * @desc    Update user preferences
 * @access  Private
 */
router.put('/:id/preferences', updatePreferences);

/**
 * @route   DELETE /api/user/:id/watchlist
 * @desc    Clear entire watchlist
 * @access  Private
 */
router.delete('/:id/watchlist', clearWatchlist);

module.exports = router;
