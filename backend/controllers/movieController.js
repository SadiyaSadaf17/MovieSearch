/**
 * Movie Controller
 * Handles movie-related operations via TMDb API
 */

const { 
  fetchFromTmdb, 
  getFromCache, 
  saveToCache 
} = require('../config/tmdb');
const { ApiError } = require('../middlewares/errorHandler');
const Watchlist = require('../models/Watchlist');

/**
 * Search movies
 * @route GET /api/movies/search?q=query&page=1
 */
const searchMovies = async (req, res, next) => {
  try {
    const { q: query, page = 1 } = req.query;

    if (!query) {
      throw new ApiError(400, 'Search query is required');
    }

    const data = await fetchFromTmdb('/search/movie', {
      query,
      page,
      include_adult: false
    });

    res.json({
      success: true,
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      results: data.results
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get movie details
 * @route GET /api/movies/:tmdbId
 */
const getMovieDetails = async (req, res, next) => {
  try {
    const { tmdbId } = req.params;
    const userId = req.user?.id;

    // Try to get from cache first
    let movie = await getFromCache(tmdbId);

    if (!movie) {
      // Fetch from TMDb if not in cache
      movie = await fetchFromTmdb(`/movie/${tmdbId}`, {
        append_to_response: 'credits,videos,similar,release_dates'
      });

      // Save to cache
      saveToCache(tmdbId, movie);
    }

    // Check if movie is in user's watchlist
    if (userId) {
      const isInWatchlist = await new Promise((resolve) => {
        Watchlist.isInWatchlist(userId, tmdbId, (err, result) => {
          if (err) return resolve(false);
          resolve(result);
        });
      });
      movie.in_watchlist = isInWatchlist;
    }

    res.json({
      success: true,
      data: movie
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get movie recommendations
 * @route GET /api/movies/:tmdbId/recommendations
 */
const getMovieRecommendations = async (req, res, next) => {
  try {
    const { tmdbId } = req.params;
    const { page = 1 } = req.query;

    const data = await fetchFromTmdb(`/movie/${tmdbId}/recommendations`, {
      page
    });

    res.json({
      success: true,
      results: data.results
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get movie videos (trailers)
 * @route GET /api/movies/:tmdbId/videos
 */
const getMovieVideos = async (req, res, next) => {
  try {
    const { tmdbId } = req.params;

    const data = await fetchFromTmdb(`/movie/${tmdbId}/videos`);

    // Filter for trailers and teasers from YouTube
    const videos = data.results.filter(
      video => video.site === 'YouTube' && 
              (video.type === 'Trailer' || video.type === 'Teaser')
    );

    res.json({
      success: true,
      results: videos
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get movie genres
 * @route GET /api/movies/genres
 */
const getGenres = async (req, res, next) => {
  try {
    const data = await fetchFromTmdb('/genre/movie/list');
    
    res.json({
      success: true,
      genres: data.genres
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Compare movies
 * @route GET /api/movies/compare?ids=123,456
 */
const compareMovies = async (req, res, next) => {
  try {
    const { ids } = req.query;

    if (!ids) {
      throw new ApiError(400, 'Movie IDs are required');
    }

    const movieIds = ids.split(',').slice(0, 2); // Limit to 2 movies

    if (movieIds.length < 2) {
      throw new ApiError(400, 'Please provide at least 2 movie IDs');
    }

    const movies = await Promise.all(
      movieIds.map(async (id) => {
        // Try cache first
        let movie = await getFromCache(id);
        
        if (!movie) {
          movie = await fetchFromTmdb(`/movie/${id}`, {
            append_to_response: 'credits'
          });
          saveToCache(id, movie);
        }
        
        return movie;
      })
    );

    res.json({
      success: true,
      movies
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get popular movies
 * @route GET /api/movies/popular
 */
const getPopularMovies = async (req, res, next) => {
  try {
    const { page = 1 } = req.query;

    const data = await fetchFromTmdb('/movie/popular', {
      page
    });

    res.json({
      success: true,
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      results: data.results
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get trending movies
 * @route GET /api/movies/trending
 */
const getTrendingMovies = async (req, res, next) => {
  try {
    const { timeWindow = 'week', page = 1 } = req.query;

    const data = await fetchFromTmdb(`/trending/movie/${timeWindow}`, {
      page
    });

    res.json({
      success: true,
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      results: data.results
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Discover movies with filters
 * @route GET /api/movies/discover
 */
const discoverMovies = async (req, res, next) => {
  try {
    const { 
      page = 1, 
      genre, 
      sort_by = 'popularity.desc',
      year,
      with_genres
    } = req.query;

    const params = {
      page,
      sort_by,
      include_adult: false
    };

    if (genre || with_genres) {
      params.with_genres = genre || with_genres;
    }

    if (year) {
      params.primary_release_year = year;
    }

    const data = await fetchFromTmdb('/discover/movie', params);

    res.json({
      success: true,
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      results: data.results
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  searchMovies,
  getMovieDetails,
  getMovieRecommendations,
  getMovieVideos,
  getGenres,
  compareMovies,
  getPopularMovies,
  getTrendingMovies,
  discoverMovies
};
