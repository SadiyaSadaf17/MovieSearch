/**
 * API Module
 * Handles all HTTP requests to the backend
 */

import { API_BASE_URL } from './config.js';

/**
 * Make API request
 * @param {string} endpoint - API endpoint
 * @param {Object} options - Fetch options
 * @returns {Promise} Response data
 */
async function fetchAPI(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };
  
  // Add auth token if available
  const token = localStorage.getItem('token');
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }
  
  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...(options.headers || {}),
    },
  };
  
  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Auth API
export const authAPI = {
  async register(name, email, password) {
    return fetchAPI('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  },
  
  async login(email, password) {
    return fetchAPI('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },
  
  async getCurrentUser() {
    return fetchAPI('/auth/me');
  },
};

// Movies API
export const moviesAPI = {
  async searchMovies(query, page = 1) {
    return fetchAPI(`/movies/search?q=${encodeURIComponent(query)}&page=${page}`);
  },
  
  async getMovieDetails(movieId) {
    return fetchAPI(`/movies/${movieId}`);
  },
  
  async getMovieVideos(movieId) {
    return fetchAPI(`/movies/${movieId}/videos`);
  },
  
  async getMovieRecommendations(movieId) {
    return fetchAPI(`/movies/${movieId}/recommendations`);
  },
  
  async getGenres() {
    return fetchAPI('/movies/genres');
  },
  
  async getPopularMovies(page = 1) {
    return fetchAPI(`/movies/popular?page=${page}`);
  },
  
  async getTrendingMovies(page = 1) {
    return fetchAPI(`/movies/trending?page=${page}`);
  },
  
  async discoverMovies(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/movies/discover?${queryString}`);
  },
  
  async compareMovies(movieIds) {
    return fetchAPI(`/movies/compare?ids=${movieIds.join(',')}`);
  },
};

// User/Watchlist API
export const userAPI = {
  async getWatchlist(userId) {
    return fetchAPI(`/user/${userId}/watchlist`);
  },
  
  async addToWatchlist(userId, movie) {
    return fetchAPI(`/user/${userId}/watchlist`, {
      method: 'POST',
      body: JSON.stringify({
        tmdbId: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
      }),
    });
  },
  
  async removeFromWatchlist(userId, tmdbId) {
    return fetchAPI(`/user/${userId}/watchlist/${tmdbId}`, {
      method: 'DELETE',
    });
  },
  
  async updatePreferences(userId, preferences) {
    return fetchAPI(`/user/${userId}/preferences`, {
      method: 'PUT',
      body: JSON.stringify(preferences),
    });
  },
};

// Local Watchlist (for non-authenticated users)
export const localWatchlist = {
  getWatchlist() {
    const watchlist = localStorage.getItem('localWatchlist');
    return watchlist ? JSON.parse(watchlist) : [];
  },
  
  addToWatchlist(movie) {
    const watchlist = this.getWatchlist();
    if (!watchlist.some(item => item.id === movie.id)) {
      watchlist.push({
        id: movie.id,
        tmdbId: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        addedAt: new Date().toISOString(),
      });
      localStorage.setItem('localWatchlist', JSON.stringify(watchlist));
      return true;
    }
    return false;
  },
  
  removeFromWatchlist(movieId) {
    const watchlist = this.getWatchlist().filter(movie => movie.id !== movieId);
    localStorage.setItem('localWatchlist', JSON.stringify(watchlist));
    return true;
  },
  
  isInWatchlist(movieId) {
    return this.getWatchlist().some(movie => movie.id === movieId);
  },
};
