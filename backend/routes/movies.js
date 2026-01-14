/**
 * Movie Routes
 * Handles movie search, details, and related operations
 */

const express = require('express');
const router = express.Router();
const { optionalAuth } = require('../middlewares/auth');
const { searchLimiter, apiLimiter } = require('../middlewares/rateLimiter');
const {
  searchMovies,
  getMovieDetails,
  getMovieRecommendations,
  getMovieVideos,
  getGenres,
  compareMovies,
  getPopularMovies,
  getTrendingMovies,
  discoverMovies
} = require('../controllers/movieController');

/**
 * @route   GET /api/movies/search?q=query&page=1
 * @desc    Search movies by query
 * @access  Public
 */
router.get('/search', searchLimiter, searchMovies);

/**
 * @route   GET /api/movies/genres
 * @desc    Get all movie genres
 * @access  Public
 */
router.get('/genres', apiLimiter, getGenres);

/**
 * @route   GET /api/movies/compare?ids=123,456
 * @desc    Compare two movies
 * @access  Public
 */
router.get('/compare', apiLimiter, compareMovies);

/**
 * @route   GET /api/movies/popular?page=1
 * @desc    Get popular movies
 * @access  Public
 */
router.get('/popular', apiLimiter, getPopularMovies);

/**
 * @route   GET /api/movies/trending?timeWindow=week&page=1
 * @desc    Get trending movies
 * @access  Public
 */
router.get('/trending', apiLimiter, getTrendingMovies);

/**
 * @route   GET /api/movies/discover?genre=...&sort_by=...
 * @desc    Discover movies with filters
 * @access  Public
 */
router.get('/discover', apiLimiter, discoverMovies);

/**
 * @route   GET /api/movies/:tmdbId
 * @desc    Get movie details by TMDb ID
 * @access  Public (with optional auth to check watchlist status)
 */
router.get('/:tmdbId', optionalAuth, apiLimiter, getMovieDetails);

/**
 * @route   GET /api/movies/:tmdbId/recommendations
 * @desc    Get movie recommendations
 * @access  Public
 */
router.get('/:tmdbId/recommendations', apiLimiter, getMovieRecommendations);

/**
 * @route   GET /api/movies/:tmdbId/videos
 * @desc    Get movie videos (trailers)
 * @access  Public
 */
router.get('/:tmdbId/videos', apiLimiter, getMovieVideos);

module.exports = router;
