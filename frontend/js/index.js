// Import all modules
import './config.js';
import './utils.js';
import './api.js';
import { initAuth, initEventListeners, loadPopularMovies, loadGenres } from './app.js';

// Initialize the application when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  initAuth();
  initEventListeners();
  loadPopularMovies();
  loadGenres();
});
