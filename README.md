# 🎬 MovieSearch - Full-Stack Movie Discovery App

A modern, responsive, and accessible movie discovery application built with Node.js, Express, SQLite, and Vanilla JavaScript.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)

## ✨ Features

### Core Features
- 🔍 **Advanced Movie Search** - Search movies with debounced autocomplete suggestions
- 🎤 **Voice Search** - Search for movies using voice commands (Web Speech API)
- 🎥 **Movie Details** - Comprehensive movie information including cast, trailers, and recommendations
- ⭐ **Watchlist Management** - Save favorite movies to your personal watchlist
- 🌓 **Dark/Light Mode** - Theme toggle with auto-detection based on system preferences
- 📱 **Fully Responsive** - Mobile-first design that works on all screen sizes
- ♿ **Accessible** - WCAG compliant with ARIA labels and keyboard navigation
- 🔐 **User Authentication** - Secure JWT-based authentication with bcrypt password hashing
- 💾 **Persistent Storage** - SQLite database for server-side data storage
- 🚀 **Performance Optimized** - Caching, lazy loading, and debounced searches

### Additional Features
- Genre filtering and sorting
- Pagination for browse results
- Movie recommendations
- Trending and popular movies
- Compare movies side-by-side (UI ready)
- Toast notifications
- Loading states and error handling
- Guest mode with localStorage watchlist

## 🏗️ Architecture

```
MovieSearch/
├── backend/                 # Node.js + Express Backend
│   ├── config/             # Database and API configuration
│   │   ├── db.js          # SQLite connection and initialization
│   │   └── tmdb.js        # TMDb API helper functions
│   ├── controllers/        # Request handlers
│   │   ├── authController.js
│   │   ├── movieController.js
│   │   └── userController.js
│   ├── models/            # Data models
│   │   ├── User.js
│   │   └── Watchlist.js
│   ├── routes/            # API routes
│   │   ├── auth.js
│   │   ├── movies.js
│   │   └── users.js
│   ├── middlewares/       # Express middlewares
│   │   ├── auth.js        # JWT authentication
│   │   ├── rateLimiter.js # Rate limiting
│   │   └── errorHandler.js
│   ├── server.js          # Main server file
│   ├── package.json
│   └── .env.example
├── frontend/              # Vanilla JavaScript Frontend
│   ├── styles/
│   │   └── main.css      # Main stylesheet
│   ├── js/
│   │   ├── app.js        # Main application logic
│   │   ├── api.js        # API client
│   │   ├── utils.js      # Utility functions
│   │   └── config.js     # Frontend configuration
│   └── index.html        # Main HTML file
├── data/                  # SQLite database (auto-created)
│   └── moviedb.sqlite
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **TMDb API Key** (free, get it from [themoviedb.org](https://www.themoviedb.org/settings/api))

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd MovieSearch
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Configure environment variables**
```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your TMDb API key
# Windows: notepad .env
# Mac/Linux: nano .env
```

Update the `.env` file with your credentials:
```env
PORT=4000
NODE_ENV=development
JWT_SECRET=your_secure_random_secret_key_here
TMDB_API_KEY=your_tmdb_api_key_here
CORS_ORIGIN=http://localhost:3000,http://localhost:5500,http://127.0.0.1:5500
```

4. **Start the backend server**
```bash
npm run dev
# or for production
npm start
```

The server will start on `http://localhost:4000`

5. **Serve the frontend**

Open a new terminal window:

**Option A: Using VS Code Live Server**
- Install the "Live Server" extension
- Right-click on `frontend/index.html`
- Select "Open with Live Server"

**Option B: Using Python**
```bash
cd frontend
# Python 3
python -m http.server 5500
# Python 2
python -m SimpleHTTPServer 5500
```

**Option C: Using Node.js http-server**
```bash
npm install -g http-server
cd frontend
http-server -p 5500
```

6. **Access the application**

Open your browser and navigate to:
- Frontend: `http://localhost:5500`
- Backend API: `http://localhost:4000`

## 🔑 Getting TMDb API Key

1. Go to [themoviedb.org](https://www.themoviedb.org/)
2. Create a free account
3. Go to Settings → API
4. Request an API key (choose "Developer" option)
5. Fill out the form with your project details
6. Copy the API key and paste it in your `.env` file

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Movie Endpoints

#### Search Movies
```http
GET /api/movies/search?q=inception&page=1
```

#### Get Movie Details
```http
GET /api/movies/:tmdbId
```

#### Get Popular Movies
```http
GET /api/movies/popular?page=1
```

#### Get Trending Movies
```http
GET /api/movies/trending?timeWindow=week&page=1
```

#### Discover Movies
```http
GET /api/movies/discover?with_genres=28&sort_by=popularity.desc&page=1
```

#### Get Genres
```http
GET /api/movies/genres
```

#### Compare Movies
```http
GET /api/movies/compare?ids=550,155
```

#### Get Movie Videos (Trailers)
```http
GET /api/movies/:tmdbId/videos
```

#### Get Movie Recommendations
```http
GET /api/movies/:tmdbId/recommendations
```

### User Endpoints (Protected)

All user endpoints require authentication via JWT token.

#### Get Watchlist
```http
GET /api/user/:userId/watchlist
Authorization: Bearer <token>
```

#### Add to Watchlist
```http
POST /api/user/:userId/watchlist
Authorization: Bearer <token>
Content-Type: application/json

{
  "tmdbId": 550,
  "title": "Fight Club",
  "poster_path": "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"
}
```

#### Remove from Watchlist
```http
DELETE /api/user/:userId/watchlist/:tmdbId
Authorization: Bearer <token>
```

#### Update User Preferences
```http
PUT /api/user/:userId/preferences
Authorization: Bearer <token>
Content-Type: application/json

{
  "preferredLanguage": "en-US",
  "themePref": "dark"
}
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  passwordHash TEXT NOT NULL,
  preferredLanguage TEXT DEFAULT 'en-US',
  themePref TEXT DEFAULT 'system',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Watchlist Table
```sql
CREATE TABLE watchlist (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER NOT NULL,
  tmdbId INTEGER NOT NULL,
  title TEXT NOT NULL,
  poster_path TEXT,
  addedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE,
  UNIQUE(userId, tmdbId)
);
```

### Movie Cache Table
```sql
CREATE TABLE movie_cache (
  tmdbId INTEGER PRIMARY KEY,
  data TEXT NOT NULL,
  lastFetched DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **SQLite3** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Axios** - HTTP client
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger
- **express-rate-limit** - Rate limiting

### Frontend
- **Vanilla JavaScript** (ES6+)
- **HTML5**
- **CSS3** (CSS Variables, Grid, Flexbox)
- **Font Awesome** - Icons
- **Web Speech API** - Voice search
- **Fetch API** - HTTP requests
- **localStorage** - Client-side storage

### External APIs
- **TMDb API** - Movie data

## 🎨 Features Deep Dive

### Search Functionality
- Debounced search input (500ms delay)
- Real-time autocomplete suggestions
- Search history stored locally
- Pagination for results

### Voice Search
- Uses Web Speech API
- Supports English language
- Visual feedback during recording
- Fallback for unsupported browsers

### Theme System
- Light and dark themes
- Auto-detection based on system preferences
- Persistent theme selection
- Smooth transitions between themes
- CSS custom properties for easy customization

### Authentication
- Secure JWT tokens (7-day expiration)
- Password hashing with bcrypt (10 salt rounds)
- Protected routes with middleware
- Token stored in localStorage
- Auto-logout on token expiration

### Watchlist
- Guest mode: localStorage-based watchlist
- Authenticated: Server-side watchlist with SQLite
- Sync capability between guest and authenticated
- Add/remove movies
- Persistent across sessions

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px, 1024px, 1280px
- Grid-based layout for movie cards
- Flexible header navigation
- Touch-friendly buttons and controls

### Performance
- Lazy loading images
- Debounced search
- API response caching (7 days)
- Minified assets (production)
- Optimized database queries with indexes

### Accessibility
- Semantic HTML5
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader friendly
- Color contrast compliance (WCAG AA)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

**Note:** Voice search requires browsers that support the Web Speech API (Chrome, Edge, Safari)

## 🧪 Testing

### Manual Testing Checklist

- [ ] User registration works
- [ ] User login works
- [ ] Search functionality with autocomplete
- [ ] Voice search (Chrome/Edge)
- [ ] Movie details modal
- [ ] Add/remove from watchlist
- [ ] Theme toggle (light/dark)
- [ ] Pagination works
- [ ] Genre filter works
- [ ] Sort functionality
- [ ] Responsive design on mobile
- [ ] Trailer playback
- [ ] Movie recommendations
- [ ] Protected routes require authentication
- [ ] Token expiration handling
- [ ] Error messages display correctly

### API Testing with cURL

```bash
# Register a new user
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Search movies
curl "http://localhost:4000/api/movies/search?q=inception&page=1"

# Get movie details
curl "http://localhost:4000/api/movies/550"

# Get watchlist (requires token)
curl http://localhost:4000/api/user/1/watchlist \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🐛 Troubleshooting

### Common Issues

**1. Backend won't start**
- Check if port 4000 is available
- Verify Node.js version (>= 14)
- Ensure all dependencies are installed: `npm install`
- Check `.env` file exists and has valid values

**2. TMDb API errors**
- Verify API key is correct in `.env`
- Check API key hasn't exceeded rate limits (40 requests per 10 seconds)
- Ensure you're using API key, not API Read Access Token

**3. CORS errors**
- Verify frontend URL is in `CORS_ORIGIN` in `.env`
- Check backend is running
- Clear browser cache

**4. Database errors**
- Delete `data/moviedb.sqlite` and restart server to recreate
- Ensure `data` directory has write permissions

**5. Voice search not working**
- Only works in Chrome, Edge, and Safari
- Requires HTTPS in production
- Check microphone permissions

## 🚀 Deployment

### Backend Deployment (Heroku Example)

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret_key
heroku config:set TMDB_API_KEY=your_tmdb_key

# Deploy
git push heroku main

# Open app
heroku open
```

### Frontend Deployment (Netlify/Vercel)

1. Update `API_BASE_URL` in `frontend/js/config.js` to your backend URL
2. Deploy to Netlify or Vercel
3. Set environment variables if needed

### Environment Variables for Production

```env
NODE_ENV=production
PORT=4000
JWT_SECRET=use_a_very_long_random_secure_secret_key
TMDB_API_KEY=your_actual_tmdb_api_key
CORS_ORIGIN=https://your-frontend-domain.com
```

## 📈 Future Enhancements

- [ ] User profiles with avatars
- [ ] Social features (share movies, friend recommendations)
- [ ] Advanced filters (year, rating, language)
- [ ] Movie lists/collections
- [ ] User ratings and reviews
- [ ] Watch history tracking
- [ ] Email notifications
- [ ] Multi-language support for UI
- [ ] PWA support with offline mode
- [ ] Real-time updates with WebSockets
- [ ] Integration with streaming services
- [ ] Movie news and articles
- [ ] Actor/Director pages
- [ ] Unit and E2E tests

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Movie data provided by [TMDb](https://www.themoviedb.org/)
- Icons by [Font Awesome](https://fontawesome.com/)
- Inspired by modern streaming platforms

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review [API Documentation](#-api-documentation)
3. Open an issue on GitHub

## ⚠️ Disclaimer

This product uses the TMDb API but is not endorsed or certified by TMDb. This is a demonstration project for educational purposes.

---

**Built with ❤️ using Node.js, Express, SQLite, and Vanilla JavaScript**
