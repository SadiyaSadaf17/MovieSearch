/**
 * User Controller
 * Handles user-related operations including watchlist management
 */

const Watchlist = require('../models/Watchlist');
const User = require('../models/User');
const { ApiError } = require('../middlewares/errorHandler');

/**
 * Get user's watchlist
 * @route GET /api/user/:id/watchlist
 */
const getWatchlist = (req, res, next) => {
  const { id: userId } = req.params;

  // Check authorization
  if (req.user.id !== parseInt(userId)) {
    return next(new ApiError(403, 'Not authorized to access this resource'));
  }

  Watchlist.getByUserId(userId, (err, watchlist) => {
    if (err) return next(err);
    
    res.json({
      success: true,
      count: watchlist.length,
      results: watchlist
    });
  });
};

/**
 * Add movie to watchlist
 * @route POST /api/user/:id/watchlist
 */
const addToWatchlist = (req, res, next) => {
  const { id: userId } = req.params;
  const { tmdbId, title, poster_path } = req.body;

  // Check authorization
  if (req.user.id !== parseInt(userId)) {
    return next(new ApiError(403, 'Not authorized to access this resource'));
  }

  // Validate input
  if (!tmdbId || !title) {
    return next(new ApiError(400, 'TMDB ID and title are required'));
  }

  Watchlist.addToWatchlist(
    { userId, tmdbId, title, poster_path },
    (err, result) => {
      if (err) {
        if (err.message === 'Movie already in watchlist') {
          return next(new ApiError(409, err.message));
        }
        return next(err);
      }
      
      res.status(201).json({
        success: true,
        message: 'Movie added to watchlist',
        data: result
      });
    }
  );
};

/**
 * Remove movie from watchlist
 * @route DELETE /api/user/:id/watchlist/:tmdbId
 */
const removeFromWatchlist = (req, res, next) => {
  const { id: userId, tmdbId } = req.params;

  // Check authorization
  if (req.user.id !== parseInt(userId)) {
    return next(new ApiError(403, 'Not authorized to access this resource'));
  }

  Watchlist.removeFromWatchlist(userId, tmdbId, (err, result) => {
    if (err) {
      if (err.message === 'Movie not found in watchlist') {
        return next(new ApiError(404, err.message));
      }
      return next(err);
    }
    
    res.json({
      success: true,
      message: 'Movie removed from watchlist',
      data: result
    });
  });
};

/**
 * Check if movie is in watchlist
 * @route GET /api/user/:id/watchlist/check/:tmdbId
 */
const checkInWatchlist = (req, res, next) => {
  const { id: userId, tmdbId } = req.params;

  // Check authorization
  if (req.user.id !== parseInt(userId)) {
    return next(new ApiError(403, 'Not authorized to access this resource'));
  }

  Watchlist.isInWatchlist(userId, tmdbId, (err, isInWatchlist) => {
    if (err) return next(err);
    
    res.json({
      success: true,
      inWatchlist: isInWatchlist
    });
  });
};

/**
 * Get watchlist count
 * @route GET /api/user/:id/watchlist/count
 */
const getWatchlistCount = (req, res, next) => {
  const { id: userId } = req.params;

  // Check authorization
  if (req.user.id !== parseInt(userId)) {
    return next(new ApiError(403, 'Not authorized to access this resource'));
  }

  Watchlist.getCount(userId, (err, count) => {
    if (err) return next(err);
    
    res.json({
      success: true,
      count
    });
  });
};

/**
 * Update user preferences
 * @route PUT /api/user/:id/preferences
 */
const updatePreferences = (req, res, next) => {
  const { id: userId } = req.params;
  const { preferredLanguage, themePref } = req.body;

  // Check authorization
  if (req.user.id !== parseInt(userId)) {
    return next(new ApiError(403, 'Not authorized to access this resource'));
  }

  const updates = {};
  if (preferredLanguage) updates.preferredLanguage = preferredLanguage;
  if (themePref) updates.themePref = themePref;

  if (Object.keys(updates).length === 0) {
    return next(new ApiError(400, 'No valid fields to update'));
  }

  User.updatePreferences(userId, updates, (err, result) => {
    if (err) return next(err);
    
    res.json({
      success: true,
      message: 'Preferences updated successfully'
    });
  });
};

/**
 * Clear watchlist
 * @route DELETE /api/user/:id/watchlist
 */
const clearWatchlist = (req, res, next) => {
  const { id: userId } = req.params;

  // Check authorization
  if (req.user.id !== parseInt(userId)) {
    return next(new ApiError(403, 'Not authorized to access this resource'));
  }

  Watchlist.clearWatchlist(userId, (err, result) => {
    if (err) return next(err);
    
    res.json({
      success: true,
      message: `Cleared ${result.deleted} movies from watchlist`,
      deleted: result.deleted
    });
  });
};

module.exports = {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  checkInWatchlist,
  getWatchlistCount,
  updatePreferences,
  clearWatchlist
};
