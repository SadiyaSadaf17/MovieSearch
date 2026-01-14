/**
 * Utility Functions
 * Helper functions used across the application
 */

import { TMDB_IMAGE_BASE_URL, TOAST_DURATION } from './config.js';

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Get poster URL
 * @param {string} path - Poster path from TMDb
 * @param {string} size - Image size (w185, w342, w500, original)
 * @returns {string} Full poster URL
 */
export function getPosterUrl(path, size = 'w500') {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Poster';
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

/**
 * Get backdrop URL
 * @param {string} path - Backdrop path from TMDb
 * @param {string} size - Image size
 * @returns {string} Full backdrop URL
 */
export function getBackdropUrl(path, size = 'original') {
  if (!path) return 'https://via.placeholder.com/1280x720?text=No+Backdrop';
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

/**
 * Format date
 * @param {string} dateString - Date string
 * @returns {string} Formatted date
 */
export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

/**
 * Get year from date
 * @param {string} dateString - Date string
 * @returns {string} Year
 */
export function getYear(dateString) {
  if (!dateString) return 'N/A';
  return new Date(dateString).getFullYear();
}

/**
 * Format runtime
 * @param {number} minutes - Runtime in minutes
 * @returns {string} Formatted runtime
 */
export function formatRuntime(minutes) {
  if (!minutes) return 'N/A';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

/**
 * Format currency
 * @param {number} amount - Amount
 * @returns {string} Formatted currency
 */
export function formatCurrency(amount) {
  if (!amount) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount);
}

/**
 * Truncate text
 * @param {string} text - Text to truncate
 * @param {number} length - Max length
 * @returns {string} Truncated text
 */
export function truncate(text, length = 100) {
  if (!text) return '';
  return text.length > length ? text.substring(0, length) + '...' : text;
}

/**
 * Show toast notification
 * @param {string} message - Toast message
 * @param {string} type - Toast type (success, error, warning, info)
 * @param {number} duration - Duration in milliseconds
 */
export function showToast(message, type = 'info', duration = TOAST_DURATION) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const iconMap = {
    success: 'check-circle',
    error: 'exclamation-circle',
    warning: 'exclamation-triangle',
    info: 'info-circle',
  };
  
  toast.innerHTML = `
    <i class="fas fa-${iconMap[type]} toast-icon"></i>
    <div class="toast-content">
      <div class="toast-title">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close" aria-label="Close">
      <i class="fas fa-times"></i>
    </button>
  `;
  
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => toast.remove());
  
  container.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Auto remove
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/**
 * Show/hide loading overlay
 * @param {boolean} show - Show or hide
 */
export function toggleLoading(show) {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) {
    overlay.hidden = !show;
  }
}

/**
 * Initialize theme
 */
export function initTheme() {
  const storedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const theme = storedTheme || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
  
  // Update theme toggle icon
  updateThemeIcon(theme);
}

/**
 * Toggle theme
 */
export function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  updateThemeIcon(newTheme);
}

/**
 * Update theme icon
 * @param {string} theme - Current theme
 */
function updateThemeIcon(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

/**
 * Get YouTube embed URL
 * @param {string} key - YouTube video key
 * @returns {string} Embed URL
 */
export function getYoutubeEmbedUrl(key) {
  return `https://www.youtube.com/embed/${key}?autoplay=0&rel=0`;
}

/**
 * Scroll to top smoothly
 */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Format number with commas
 * @param {number} num - Number
 * @returns {string} Formatted number
 */
export function formatNumber(num) {
  if (!num) return 'N/A';
  return num.toLocaleString('en-US');
}

/**
 * Get current user from token
 * @returns {Object|null} User object or null
 */
export function getCurrentUser() {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  
  if (!token || !userStr) return null;
  
  try {
    // Check if token is expired
    const payload = JSON.parse(atob(token.split('.')[1]));
    if (payload.exp * 1000 < Date.now()) {
      // Token expired
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return null;
    }
    
    return JSON.parse(userStr);
  } catch (error) {
    return null;
  }
}

/**
 * Check if user is authenticated
 * @returns {boolean} Is authenticated
 */
export function isAuthenticated() {
  return getCurrentUser() !== null;
}

/**
 * Logout user
 */
export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.reload();
}
