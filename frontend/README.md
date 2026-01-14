# Frontend - MovieSearch

Modern, responsive movie discovery interface built with Vanilla JavaScript, HTML5, and CSS3.

## 📁 Project Structure

```
frontend/
├── index.html          # Main HTML file
├── styles/
│   └── main.css       # Main stylesheet with CSS variables
├── js/
│   ├── app.js         # Main application logic
│   ├── api.js         # API client for backend
│   ├── utils.js       # Utility functions
│   └── config.js      # Configuration constants
└── README.md
```

## ✨ Features

### Core Functionality
- **Movie Search** - Real-time search with autocomplete
- **Voice Search** - Web Speech API integration
- **Movie Details** - Comprehensive movie information modal
- **Watchlist** - Save and manage favorite movies
- **Theme Toggle** - Light/Dark mode with system preference detection
- **Responsive Design** - Mobile-first, works on all devices
- **Accessibility** - WCAG compliant with ARIA labels

### UI Components
- Header with search and navigation
- Movie grid with infinite scroll
- Modal dialogs for details
- Toast notifications
- Loading states
- Pagination
- Filters and sorting

## 🚀 Setup

### Prerequisites
- Modern web browser
- Backend API running on `http://localhost:4000`
- Local server for development

### Quick Start

**Option 1: VS Code Live Server**
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

**Option 2: Python HTTP Server**
```bash
# Python 3
python -m http.server 5500

# Python 2
python -m SimpleHTTPServer 5500
```

**Option 3: Node.js http-server**
```bash
npm install -g http-server
http-server -p 5500
```

**Option 4: PHP Built-in Server**
```bash
php -S localhost:5500
```

Visit: `http://localhost:5500`

## 🎨 Customization

### Configuration

Edit `js/config.js` to customize:

```javascript
export const API_BASE_URL = 'http://localhost:4000/api';
export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
export const ITEMS_PER_PAGE = 20;
export const DEBOUNCE_DELAY = 500;
export const TOAST_DURATION = 5000;
```

### Theme Colors

Edit CSS variables in `styles/main.css`:

```css
:root {
  --primary: #4361ee;
  --secondary: #f72585;
  --success: #06d6a0;
  --warning: #ffd60a;
  --danger: #ef233c;
}
```

### Typography

```css
:root {
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  /* ... */
}
```

## 📱 Responsive Breakpoints

```css
/* Mobile-first approach */
@media (max-width: 768px) {
  /* Tablet and mobile styles */
}

@media (min-width: 769px) and (max-width: 1024px) {
  /* Tablet styles */
}

@media (min-width: 1025px) {
  /* Desktop styles */
}
```

## 🎭 Theme System

### Auto-Detection

The app automatically detects system theme preference:

```javascript
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
```

### Manual Toggle

Users can override with the theme toggle button. Preference is saved to localStorage.

### Implementing Custom Themes

1. Define theme in CSS:
```css
[data-theme="custom"] {
  --bg-primary: #your-color;
  --text-primary: #your-color;
  /* ... */
}
```

2. Add theme option in `utils.js`

## 🔌 API Integration

### API Client (`api.js`)

The API client provides methods for all backend endpoints:

```javascript
import { authAPI, moviesAPI, userAPI } from './api.js';

// Authentication
await authAPI.register(name, email, password);
await authAPI.login(email, password);

// Movies
await moviesAPI.searchMovies(query, page);
await moviesAPI.getMovieDetails(movieId);

// User/Watchlist
await userAPI.getWatchlist(userId);
await userAPI.addToWatchlist(userId, movie);
```

### Error Handling

All API calls include error handling:

```javascript
try {
  const data = await moviesAPI.searchMovies(query);
  // Handle success
} catch (error) {
  showToast(error.message, 'error');
}
```

## 🛠️ Utility Functions

### Common Utilities (`utils.js`)

```javascript
// Debounce function calls
debounce(func, wait);

// Format dates
formatDate(dateString);
getYear(dateString);

// Format numbers
formatCurrency(amount);
formatRuntime(minutes);

// Images
getPosterUrl(path, size);
getBackdropUrl(path, size);

// UI
showToast(message, type, duration);
toggleLoading(show);
toggleTheme();

// Auth
getCurrentUser();
isAuthenticated();
logout();
```

## 🎬 Component Examples

### Movie Card

```javascript
function createMovieCard(movie) {
  return `
    <div class="movie-card" data-id="${movie.id}">
      <div class="movie-poster">
        <img src="${getPosterUrl(movie.poster_path)}" 
             alt="${movie.title}" 
             loading="lazy">
        <div class="movie-rating">
          <i class="fas fa-star"></i>
          ${movie.vote_average.toFixed(1)}
        </div>
      </div>
      <div class="movie-info">
        <h3 class="movie-title">${movie.title}</h3>
        <div class="movie-meta">
          <span>${getYear(movie.release_date)}</span>
        </div>
      </div>
    </div>
  `;
}
```

### Toast Notification

```javascript
showToast('Movie added to watchlist!', 'success');
showToast('Failed to load movies', 'error');
showToast('Please login to continue', 'warning');
showToast('Movie details loaded', 'info');
```

### Modal

```javascript
// Open modal
openModal('movie-modal');

// Close modal
closeModal('movie-modal');
```

## 🎤 Voice Search

### Browser Support
- Chrome (Desktop & Mobile)
- Edge
- Safari (iOS 14.5+)

### Implementation

```javascript
function handleVoiceSearch() {
  const SpeechRecognition = window.SpeechRecognition || 
                           window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    showToast('Voice search not supported', 'warning');
    return;
  }
  
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.start();
  
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    // Process transcript
  };
}
```

## ♿ Accessibility

### ARIA Labels

All interactive elements have appropriate ARIA labels:

```html
<button aria-label="Search for movies">
  <i class="fas fa-search"></i>
</button>

<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <!-- Modal content -->
</div>
```

### Keyboard Navigation

- Tab through interactive elements
- Enter to activate buttons
- Escape to close modals
- Arrow keys for navigation (where applicable)

### Screen Reader Support

- Semantic HTML
- Descriptive alt text
- Live regions for dynamic content
- Proper heading hierarchy

## 🎨 CSS Architecture

### CSS Custom Properties

```css
:root {
  /* Colors */
  --primary: #4361ee;
  
  /* Spacing */
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  
  /* Typography */
  --font-size-base: 1rem;
  
  /* Transitions */
  --transition: 0.2s ease;
}
```

### BEM-like Naming Convention

```css
.movie-card { }
.movie-card__poster { }
.movie-card__title { }
.movie-card--featured { }
```

### Component Structure

```css
/* Layout */
.container { }
.grid { }

/* Components */
.header { }
.nav { }
.movie-card { }
.modal { }

/* Utilities */
.text-center { }
.mb-0 { }
```

## 📊 Performance Optimization

### Image Optimization

```html
<img 
  src="poster.jpg" 
  loading="lazy"
  alt="Movie title">
```

### Debounced Search

```javascript
const debouncedSearch = debounce(handleSearch, 500);
searchInput.addEventListener('input', debouncedSearch);
```

### Code Splitting

```javascript
// Dynamic imports for large features
const module = await import('./large-module.js');
```

### Caching

```javascript
// Cache API responses in sessionStorage
sessionStorage.setItem('genres', JSON.stringify(genres));
```

## 🧪 Testing

### Manual Testing Checklist

**Search**
- [ ] Type search query
- [ ] Autocomplete suggestions appear
- [ ] Click suggestion opens details
- [ ] Clear search shows popular movies

**Voice Search**
- [ ] Click microphone button
- [ ] Speak movie name
- [ ] Search executes with spoken query

**Watchlist**
- [ ] Click bookmark icon
- [ ] Movie added/removed
- [ ] Toast notification appears
- [ ] Watchlist persists on reload

**Theme**
- [ ] Toggle between light/dark
- [ ] Preference persists
- [ ] System preference detected

**Responsive**
- [ ] Test on mobile (< 768px)
- [ ] Test on tablet (768px - 1024px)
- [ ] Test on desktop (> 1024px)

**Accessibility**
- [ ] Tab through all interactive elements
- [ ] Screen reader announces content
- [ ] Keyboard shortcuts work
- [ ] Color contrast sufficient

## 🐛 Debugging

### Enable Console Logs

```javascript
// Add to config.js
export const DEBUG = true;

// In code
if (DEBUG) {
  console.log('Debug info:', data);
}
```

### Browser DevTools

- **Console**: View logs and errors
- **Network**: Monitor API requests
- **Application**: Check localStorage/sessionStorage
- **Performance**: Analyze load times
- **Lighthouse**: Accessibility and performance audit

## 🚀 Production Build

### Optimization Checklist

- [ ] Minify CSS
- [ ] Minify JavaScript
- [ ] Optimize images
- [ ] Enable gzip compression
- [ ] Remove console.logs
- [ ] Update API_BASE_URL to production
- [ ] Test on production environment
- [ ] Run Lighthouse audit

### Minification

Using online tools or build tools:

```bash
# CSS
npx csso styles/main.css -o styles/main.min.css

# JavaScript
npx terser js/app.js -o js/app.min.js
```

### Update HTML

```html
<link rel="stylesheet" href="/styles/main.min.css">
<script type="module" src="/js/app.min.js"></script>
```

## 🌐 Browser Compatibility

### Supported Features

- ES6+ (modules, async/await, arrow functions)
- Fetch API
- CSS Grid & Flexbox
- CSS Custom Properties
- localStorage/sessionStorage
- Web Speech API (partial support)

### Polyfills

For older browser support, add polyfills:

```html
<script src="https://polyfill.io/v3/polyfill.min.js?features=fetch,Promise"></script>
```

## 📚 Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [Web.dev](https://web.dev/)
- [Can I Use](https://caniuse.com/)
- [CSS Tricks](https://css-tricks.com/)
- [A11y Project](https://www.a11yproject.com/)

## 📄 License

MIT License
