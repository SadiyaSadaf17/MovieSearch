/**
 * Main Application
 * Initializes and coordinates all app functionality
 */

import { moviesAPI, authAPI, userAPI, localWatchlist } from './api.js';
import { 
  initTheme, 
  toggleTheme, 
  showToast, 
  toggleLoading, 
  getPosterUrl, 
  getYear,
  formatDate,
  formatRuntime,
  formatCurrency,
  truncate,
  getYoutubeEmbedUrl,
  debounce,
  getCurrentUser,
  isAuthenticated,
  logout
} from './utils.js';
import { DEBOUNCE_DELAY } from './config.js';

// State
let currentPage = 1;
let totalPages = 1;
let currentQuery = '';
let currentGenre = '';
let currentSort = 'popularity.desc';
let genres = [];
let compareMovies = [];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initAuth();
  initEventListeners();
  loadGenres();
  loadPopularMovies();
});

/**
 * Initialize authentication state
 */
function initAuth() {
  const user = getCurrentUser();
  const authButtons = document.getElementById('auth-buttons');
  const userMenu = document.getElementById('user-menu');
  const username = document.getElementById('username');
  
  if (user) {
    authButtons.hidden = true;
    userMenu.hidden = false;
    if (username) username.textContent = user.name;
  } else {
    authButtons.hidden = false;
    userMenu.hidden = true;
  }
}

/**
 * Initialize event listeners
 */
function initEventListeners() {
  // Theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
  
  // Search
  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');
  
  searchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSearch();
  });
  
  searchInput?.addEventListener('input', debounce(handleSearchInput, DEBOUNCE_DELAY));
  
  // Voice search
  document.getElementById('voice-search-btn')?.addEventListener('click', handleVoiceSearch);
  
  // Filters
  document.getElementById('genre-filter')?.addEventListener('change', handleGenreChange);
  document.getElementById('sort-by')?.addEventListener('change', handleSortChange);
  
  // Pagination
  document.getElementById('prev-page')?.addEventListener('click', () => changePage(currentPage - 1));
  document.getElementById('next-page')?.addEventListener('click', () => changePage(currentPage + 1));
  
  // Auth buttons
  document.getElementById('login-btn')?.addEventListener('click', () => openAuthModal('login'));
  document.getElementById('signup-btn')?.addEventListener('click', () => openAuthModal('signup'));
  document.getElementById('logout-link')?.addEventListener('click', logout);
  
  // User menu toggle
  const userMenuToggle = document.getElementById('user-menu-toggle');
  const userDropdown = document.getElementById('user-dropdown');
  
  userMenuToggle?.addEventListener('click', () => {
    userDropdown.classList.toggle('show');
  });
  
  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (userMenuToggle && !userMenuToggle.contains(e.target)) {
      userDropdown?.classList.remove('show');
    }
  });
  
  // Watchlist link
  document.getElementById('watchlist-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    showWatchlist();
  });
  
  // Modal close buttons
  document.getElementById('modal-close')?.addEventListener('click', () => closeModal('movie-modal'));
  document.getElementById('modal-overlay')?.addEventListener('click', () => closeModal('movie-modal'));
  document.getElementById('auth-modal-close')?.addEventListener('click', () => closeModal('auth-modal'));
  document.getElementById('auth-modal-overlay')?.addEventListener('click', () => closeModal('auth-modal'));
  document.getElementById('compare-modal-close')?.addEventListener('click', () => closeModal('compare-modal'));
  document.getElementById('compare-modal-overlay')?.addEventListener('click', () => closeModal('compare-modal'));
  
  // Auth forms
  document.getElementById('login-form')?.addEventListener('submit', handleLogin);
  document.getElementById('signup-form')?.addEventListener('submit', handleSignup);
  
  // Auth tabs
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => switchAuthTab(tab.dataset.tab));
  });
  
  // Switch form links
  document.querySelectorAll('.switch-form').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchAuthTab(link.dataset.target);
    });
  });
  
  // Password toggle
  document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => togglePasswordVisibility(btn));
  });
}

/**
 * Load genres
 */
async function loadGenres() {
  try {
    const data = await moviesAPI.getGenres();
    genres = data.genres;
    
    const genreFilter = document.getElementById('genre-filter');
    if (genreFilter) {
      genres.forEach(genre => {
        const option = document.createElement('option');
        option.value = genre.id;
        option.textContent = genre.name;
        genreFilter.appendChild(option);
      });
    }
  } catch (error) {
    console.error('Error loading genres:', error);
  }
}

/**
 * Load popular movies
 */
async function loadPopularMovies() {
  try {
    toggleLoading(true);
    const data = await moviesAPI.getPopularMovies(currentPage);
    displayMovies(data.results);
    updatePagination(data.page, data.total_pages);
    document.getElementById('section-title').textContent = 'Popular Movies';
  } catch (error) {
    console.error('Error loading popular movies:', error);
    showToast('Failed to load movies', 'error');
  } finally {
    toggleLoading(false);
  }
}

/**
 * Handle search
 */
async function handleSearch() {
  const searchInput = document.getElementById('search-input');
  const query = searchInput?.value.trim();
  
  if (!query) {
    loadPopularMovies();
    return;
  }
  
  currentQuery = query;
  currentPage = 1;
  
  try {
    toggleLoading(true);
    const data = await moviesAPI.searchMovies(query, currentPage);
    displayMovies(data.results);
    updatePagination(data.page, data.total_pages);
    document.getElementById('section-title').textContent = `Search Results for "${query}"`;
    
    // Hide suggestions
    document.getElementById('search-suggestions').hidden = true;
  } catch (error) {
    console.error('Error searching movies:', error);
    showToast('Failed to search movies', 'error');
  } finally {
    toggleLoading(false);
  }
}

/**
 * Handle search input (autocomplete)
 */
async function handleSearchInput(e) {
  const query = e.target.value.trim();
  const suggestionsContainer = document.getElementById('search-suggestions');
  
  if (!query) {
    suggestionsContainer.hidden = true;
    return;
  }
  
  try {
    const data = await moviesAPI.searchMovies(query, 1);
    const suggestions = data.results.slice(0, 5);
    
    if (suggestions.length > 0) {
      suggestionsContainer.innerHTML = suggestions.map(movie => `
        <div class="suggestion-item" data-id="${movie.id}">
          <img src="${getPosterUrl(movie.poster_path, 'w92')}" alt="${movie.title}" class="suggestion-poster">
          <div class="suggestion-info">
            <div class="suggestion-title">${movie.title}</div>
            <div class="suggestion-year">${getYear(movie.release_date)}</div>
          </div>
        </div>
      `).join('');
      
      // Add click listeners to suggestions
      suggestionsContainer.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', () => {
          showMovieDetails(parseInt(item.dataset.id));
          suggestionsContainer.hidden = true;
        });
      });
      
      suggestionsContainer.hidden = false;
    } else {
      suggestionsContainer.hidden = true;
    }
  } catch (error) {
    console.error('Error fetching suggestions:', error);
  }
}

/**
 * Handle voice search
 */
function handleVoiceSearch() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    showToast('Voice search is not supported in your browser', 'warning');
    return;
  }
  
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  
  const voiceBtn = document.getElementById('voice-search-btn');
  const searchInput = document.getElementById('search-input');
  
  voiceBtn.classList.add('listening');
  
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    searchInput.value = transcript;
    handleSearch();
  };
  
  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    showToast('Voice search failed. Please try again.', 'error');
  };
  
  recognition.onend = () => {
    voiceBtn.classList.remove('listening');
  };
  
  recognition.start();
}

/**
 * Handle genre change
 */
async function handleGenreChange(e) {
  currentGenre = e.target.value;
  currentPage = 1;
  
  if (!currentGenre) {
    loadPopularMovies();
    return;
  }
  
  try {
    toggleLoading(true);
    const data = await moviesAPI.discoverMovies({
      with_genres: currentGenre,
      sort_by: currentSort,
      page: currentPage,
    });
    displayMovies(data.results);
    updatePagination(data.page, data.total_pages);
    
    const genreName = genres.find(g => g.id == currentGenre)?.name || 'Selected Genre';
    document.getElementById('section-title').textContent = `${genreName} Movies`;
  } catch (error) {
    console.error('Error filtering by genre:', error);
    showToast('Failed to filter movies', 'error');
  } finally {
    toggleLoading(false);
  }
}

/**
 * Handle sort change
 */
async function handleSortChange(e) {
  currentSort = e.target.value;
  currentPage = 1;
  
  try {
    toggleLoading(true);
    const data = await moviesAPI.discoverMovies({
      sort_by: currentSort,
      with_genres: currentGenre || undefined,
      page: currentPage,
    });
    displayMovies(data.results);
    updatePagination(data.page, data.total_pages);
  } catch (error) {
    console.error('Error sorting movies:', error);
    showToast('Failed to sort movies', 'error');
  } finally {
    toggleLoading(false);
  }
}

/**
 * Change page
 */
async function changePage(page) {
  if (page < 1 || page > totalPages) return;
  
  currentPage = page;
  
  try {
    toggleLoading(true);
    let data;
    
    if (currentQuery) {
      data = await moviesAPI.searchMovies(currentQuery, currentPage);
    } else if (currentGenre) {
      data = await moviesAPI.discoverMovies({
        with_genres: currentGenre,
        sort_by: currentSort,
        page: currentPage,
      });
    } else {
      data = await moviesAPI.getPopularMovies(currentPage);
    }
    
    displayMovies(data.results);
    updatePagination(data.page, data.total_pages);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (error) {
    console.error('Error changing page:', error);
    showToast('Failed to load movies', 'error');
  } finally {
    toggleLoading(false);
  }
}

/**
 * Display movies
 */
function displayMovies(movies) {
  const container = document.getElementById('movies-container');
  if (!container) return;
  
  if (movies.length === 0) {
    container.innerHTML = '<p class="text-center">No movies found.</p>';
    return;
  }
  
  container.innerHTML = movies.map(movie => createMovieCard(movie)).join('');
  
  // Add event listeners
  container.querySelectorAll('.movie-card').forEach(card => {
    const movieId = parseInt(card.dataset.id);
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.btn-icon')) {
        showMovieDetails(movieId);
      }
    });
  });
  
  // Watchlist buttons
  container.querySelectorAll('.btn-watchlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const movieId = parseInt(btn.closest('.movie-card').dataset.id);
      const movie = movies.find(m => m.id === movieId);
      toggleWatchlist(movie, btn);
    });
  });
}

/**
 * Create movie card HTML
 */
function createMovieCard(movie) {
  const isInWatchlist = localWatchlist.isInWatchlist(movie.id);
  
  return `
    <div class="movie-card" data-id="${movie.id}">
      <div class="movie-poster">
        <img src="${getPosterUrl(movie.poster_path)}" alt="${movie.title}" loading="lazy">
        ${movie.vote_average ? `
          <div class="movie-rating">
            <i class="fas fa-star"></i>
            ${movie.vote_average.toFixed(1)}
          </div>
        ` : ''}
      </div>
      <div class="movie-info">
        <h3 class="movie-title">${movie.title}</h3>
        <div class="movie-meta">
          <span class="movie-year">${getYear(movie.release_date)}</span>
          <div class="movie-actions">
            <button class="btn-icon btn-watchlist ${isInWatchlist ? 'active' : ''}" title="${isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}">
              <i class="fas fa-bookmark"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Update pagination
 */
function updatePagination(page, total) {
  currentPage = page;
  totalPages = total;
  
  document.getElementById('current-page').textContent = page;
  document.getElementById('total-pages').textContent = total;
  
  const prevBtn = document.getElementById('prev-page');
  const nextBtn = document.getElementById('next-page');
  
  prevBtn.disabled = page <= 1;
  nextBtn.disabled = page >= total;
}

/**
 * Show movie details
 */
async function showMovieDetails(movieId) {
  try {
    toggleLoading(true);
    const data = await moviesAPI.getMovieDetails(movieId);
    const movie = data.data;
    
    const modalBody = document.getElementById('movie-details');
    if (!modalBody) return;
    
    // Get trailer
    let trailerHtml = '';
    if (movie.videos && movie.videos.results && movie.videos.results.length > 0) {
      const trailer = movie.videos.results.find(v => v.type === 'Trailer') || movie.videos.results[0];
      trailerHtml = `
        <div class="trailer-container">
          <iframe 
            src="${getYoutubeEmbedUrl(trailer.key)}" 
            allowfullscreen
            title="${movie.title} Trailer">
          </iframe>
        </div>
      `;
    }
    
    // Get cast
    const cast = movie.credits?.cast?.slice(0, 6) || [];
    const castHtml = cast.length > 0 ? `
      <div class="movie-details-section">
        <h3>Cast</h3>
        <div class="cast-grid">
          ${cast.map(person => `
            <div class="cast-member">
              <div class="cast-photo">
                <img src="${getPosterUrl(person.profile_path, 'w185')}" alt="${person.name}" loading="lazy">
              </div>
              <div class="cast-name">${person.name}</div>
              <div class="cast-character">${person.character}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';
    
    // Get recommendations
    const recommendations = movie.similar?.results?.slice(0, 10) || [];
    const recommendationsHtml = recommendations.length > 0 ? `
      <div class="movie-details-section">
        <h3>You May Also Like</h3>
        <div class="recommendations-container">
          ${recommendations.map(rec => `
            <div class="recommendation-item" data-id="${rec.id}">
              <div class="recommendation-poster">
                <img src="${getPosterUrl(rec.poster_path, 'w342')}" alt="${rec.title}" loading="lazy">
              </div>
              <div class="recommendation-title">${rec.title}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';
    
    const isInWatchlist = movie.in_watchlist || localWatchlist.isInWatchlist(movieId);
    
    modalBody.innerHTML = `
      <div class="movie-details-header">
        <div class="movie-details-poster">
          <img src="${getPosterUrl(movie.poster_path, 'w500')}" alt="${movie.title}">
        </div>
        <div class="movie-details-info">
          <h2 class="movie-details-title">${movie.title}</h2>
          ${movie.tagline ? `<p class="movie-details-tagline">"${movie.tagline}"</p>` : ''}
          <div class="movie-details-meta">
            ${movie.vote_average ? `
              <div class="movie-details-rating">
                <i class="fas fa-star"></i>
                ${movie.vote_average.toFixed(1)}/10
              </div>
            ` : ''}
            <span>${formatDate(movie.release_date)}</span>
            <span>${formatRuntime(movie.runtime)}</span>
          </div>
          <div class="movie-genres">
            ${movie.genres?.map(g => `<span class="genre-tag">${g.name}</span>`).join('') || ''}
          </div>
          <div style="margin-top: 1rem;">
            <button class="btn btn-primary btn-watchlist-detail" data-id="${movie.id}">
              <i class="fas fa-bookmark"></i>
              ${isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            </button>
          </div>
        </div>
      </div>
      
      ${trailerHtml}
      
      <div class="movie-details-section">
        <h3>Overview</h3>
        <p class="movie-details-overview">${movie.overview || 'No overview available.'}</p>
      </div>
      
      ${movie.budget || movie.revenue ? `
        <div class="movie-details-section">
          <h3>Financial Information</h3>
          <p>Budget: ${formatCurrency(movie.budget)}</p>
          <p>Revenue: ${formatCurrency(movie.revenue)}</p>
        </div>
      ` : ''}
      
      ${castHtml}
      ${recommendationsHtml}
    `;
    
    // Add event listeners
    const watchlistBtn = modalBody.querySelector('.btn-watchlist-detail');
    watchlistBtn?.addEventListener('click', () => {
      toggleWatchlist(movie, watchlistBtn);
    });
    
    modalBody.querySelectorAll('.recommendation-item').forEach(item => {
      item.addEventListener('click', () => {
        showMovieDetails(parseInt(item.dataset.id));
      });
    });
    
    openModal('movie-modal');
  } catch (error) {
    console.error('Error loading movie details:', error);
    showToast('Failed to load movie details', 'error');
  } finally {
    toggleLoading(false);
  }
}

/**
 * Toggle watchlist
 */
async function toggleWatchlist(movie, button) {
  const user = getCurrentUser();
  const isInWatchlist = localWatchlist.isInWatchlist(movie.id);
  
  try {
    if (user) {
      // Authenticated user
      if (isInWatchlist) {
        await userAPI.removeFromWatchlist(user.id, movie.id);
        localWatchlist.removeFromWatchlist(movie.id);
        showToast('Removed from watchlist', 'success');
      } else {
        await userAPI.addToWatchlist(user.id, movie);
        localWatchlist.addToWatchlist(movie);
        showToast('Added to watchlist', 'success');
      }
    } else {
      // Guest user
      if (isInWatchlist) {
        localWatchlist.removeFromWatchlist(movie.id);
        showToast('Removed from watchlist', 'success');
      } else {
        localWatchlist.addToWatchlist(movie);
        showToast('Added to watchlist', 'success');
      }
    }
    
    // Update button state
    if (button) {
      button.classList.toggle('active');
      if (button.classList.contains('btn-watchlist-detail')) {
        button.innerHTML = `
          <i class="fas fa-bookmark"></i>
          ${button.classList.contains('active') ? 'Remove from Watchlist' : 'Add to Watchlist'}
        `;
      }
    }
  } catch (error) {
    console.error('Error toggling watchlist:', error);
    showToast(error.message || 'Failed to update watchlist', 'error');
  }
}

/**
 * Show watchlist
 */
async function showWatchlist() {
  try {
    toggleLoading(true);
    const user = getCurrentUser();
    let watchlist = [];
    
    if (user) {
      const data = await userAPI.getWatchlist(user.id);
      watchlist = data.results;
    } else {
      watchlist = localWatchlist.getWatchlist();
    }
    
    const movies = watchlist.map(item => ({
      id: item.tmdbId || item.id,
      title: item.title,
      poster_path: item.poster_path,
      release_date: item.addedAt,
    }));
    
    displayMovies(movies);
    document.getElementById('section-title').textContent = 'My Watchlist';
    document.getElementById('pagination').hidden = true;
  } catch (error) {
    console.error('Error loading watchlist:', error);
    showToast('Failed to load watchlist', 'error');
  } finally {
    toggleLoading(false);
  }
}

/**
 * Open modal
 */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.hidden = false;
    setTimeout(() => modal.classList.add('show'), 10);
    document.body.style.overflow = 'hidden';
  }
}

/**
 * Close modal
 */
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => {
      modal.hidden = true;
      document.body.style.overflow = '';
    }, 300);
  }
}

/**
 * Open auth modal
 */
function openAuthModal(tab = 'login') {
  switchAuthTab(tab);
  openModal('auth-modal');
}

/**
 * Switch auth tab
 */
function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
  });
  
  document.querySelectorAll('.auth-form').forEach(form => {
    form.hidden = form.dataset.form !== tab;
  });
}

/**
 * Handle login
 */
async function handleLogin(e) {
  e.preventDefault();
  
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  
  try {
    toggleLoading(true);
    const data = await authAPI.login(email, password);
    
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    
    showToast('Login successful!', 'success');
    closeModal('auth-modal');
    initAuth();
    
    // Reload movies if viewing watchlist
    const sectionTitle = document.getElementById('section-title').textContent;
    if (sectionTitle === 'My Watchlist') {
      showWatchlist();
    }
  } catch (error) {
    console.error('Login error:', error);
    showToast(error.message || 'Login failed', 'error');
  } finally {
    toggleLoading(false);
  }
}

/**
 * Handle signup
 */
async function handleSignup(e) {
  e.preventDefault();
  
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const confirmPassword = document.getElementById('confirm-password').value;
  
  if (password !== confirmPassword) {
    showToast('Passwords do not match', 'error');
    return;
  }
  
  try {
    toggleLoading(true);
    const data = await authAPI.register(name, email, password);
    
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    
    showToast('Account created successfully!', 'success');
    closeModal('auth-modal');
    initAuth();
  } catch (error) {
    console.error('Signup error:', error);
    showToast(error.message || 'Signup failed', 'error');
  } finally {
    toggleLoading(false);
  }
}

/**
 * Toggle password visibility
 */
function togglePasswordVisibility(button) {
  const input = button.parentElement.querySelector('input');
  const icon = button.querySelector('i');
  
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.remove('fa-eye');
    icon.classList.add('fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.remove('fa-eye-slash');
    icon.classList.add('fa-eye');
  }
}

// Export all functions
export {
  initAuth,
  initEventListeners,
  loadPopularMovies,
  loadGenres,
  handleSearch,
  handleVoiceSearch,
  handleGenreChange,
  handleSortChange,
  changePage,
  displayMovies,
  createMovieCard,
  updatePagination,
  showMovieDetails,
  toggleWatchlist,
  showWatchlist,
  openModal,
  closeModal,
  openAuthModal,
  switchAuthTab,
  handleLogin,
  handleSignup,
  togglePasswordVisibility
};
