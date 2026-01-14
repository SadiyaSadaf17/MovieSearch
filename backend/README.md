# Backend - MovieSearch API

RESTful API for MovieSearch application built with Node.js, Express, and SQLite.

## 📁 Project Structure

```
backend/
├── config/
│   ├── db.js              # SQLite database configuration
│   └── tmdb.js            # TMDb API integration
├── controllers/
│   ├── authController.js  # Authentication logic
│   ├── movieController.js # Movie operations
│   └── userController.js  # User/Watchlist operations
├── middlewares/
│   ├── auth.js           # JWT authentication middleware
│   ├── rateLimiter.js    # Rate limiting middleware
│   └── errorHandler.js   # Error handling middleware
├── models/
│   ├── User.js           # User model
│   └── Watchlist.js      # Watchlist model
├── routes/
│   ├── auth.js           # Authentication routes
│   ├── movies.js         # Movie routes
│   └── users.js          # User routes
├── server.js             # Main server file
├── package.json          # Dependencies
└── .env.example          # Environment variables template
```

## 🔧 Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update with your credentials:

```bash
cp .env.example .env
```

Required environment variables:
- `PORT` - Server port (default: 4000)
- `NODE_ENV` - Environment (development/production)
- `JWT_SECRET` - Secret key for JWT tokens
- `TMDB_API_KEY` - Your TMDb API key
- `CORS_ORIGIN` - Allowed origins for CORS

### 3. Start Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## 🛣️ API Routes

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register new user | No |
| POST | `/login` | Login user | No |
| GET | `/me` | Get current user | Yes |

### Movie Routes (`/api/movies`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/search` | Search movies | No |
| GET | `/popular` | Get popular movies | No |
| GET | `/trending` | Get trending movies | No |
| GET | `/discover` | Discover movies with filters | No |
| GET | `/genres` | Get all genres | No |
| GET | `/compare` | Compare movies | No |
| GET | `/:tmdbId` | Get movie details | No |
| GET | `/:tmdbId/videos` | Get movie trailers | No |
| GET | `/:tmdbId/recommendations` | Get recommendations | No |

### User Routes (`/api/user`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/:id/watchlist` | Get user watchlist | Yes |
| POST | `/:id/watchlist` | Add to watchlist | Yes |
| DELETE | `/:id/watchlist/:tmdbId` | Remove from watchlist | Yes |
| GET | `/:id/watchlist/check/:tmdbId` | Check if in watchlist | Yes |
| GET | `/:id/watchlist/count` | Get watchlist count | Yes |
| PUT | `/:id/preferences` | Update preferences | Yes |
| DELETE | `/:id/watchlist` | Clear watchlist | Yes |

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth (7-day expiration)
- **Password Hashing** - bcrypt with 10 salt rounds
- **Rate Limiting** - Prevents API abuse
  - Auth endpoints: 5 requests per 15 minutes
  - Search endpoints: 30 requests per minute
  - General API: 100 requests per 15 minutes
- **Helmet.js** - Security headers
- **CORS** - Configurable cross-origin requests
- **Input Validation** - Request validation
- **SQL Injection Protection** - Parameterized queries

## 💾 Database

### SQLite Schema

**Users Table:**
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

**Watchlist Table:**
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

**Movie Cache Table:**
```sql
CREATE TABLE movie_cache (
  tmdbId INTEGER PRIMARY KEY,
  data TEXT NOT NULL,
  lastFetched DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Database Location

Database file is automatically created at: `../data/moviedb.sqlite`

## 🚀 Performance

### Caching Strategy

- **Movie Details**: Cached for 7 days
- **Search Results**: Not cached (real-time data)
- **Genres**: Cached indefinitely (rarely changes)

### Optimization

- Database indexes on frequently queried columns
- Connection pooling
- Efficient SQL queries
- Response compression (gzip)
- Cache invalidation on updates

## 📊 Logging

- **Development**: Detailed logs with `morgan dev` format
- **Production**: Combined logs with `morgan combined` format

## 🧪 Testing API

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Search Movies:**
```bash
curl "http://localhost:4000/api/movies/search?q=inception&page=1"
```

**Get Watchlist (with auth):**
```bash
curl http://localhost:4000/api/user/1/watchlist \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Using Postman

Import the following as environment variables:
- `BASE_URL`: http://localhost:4000/api
- `TOKEN`: (will be set after login)

## 🐛 Error Handling

All errors return consistent JSON format:

```json
{
  "success": false,
  "status": 400,
  "message": "Error message here"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `429` - Too Many Requests
- `500` - Internal Server Error

## 🔄 API Response Format

### Success Response

```json
{
  "success": true,
  "data": {},
  "message": "Optional success message"
}
```

### List Response

```json
{
  "success": true,
  "page": 1,
  "total_pages": 10,
  "total_results": 200,
  "results": []
}
```

## 📝 Development Guidelines

### Code Style

- Use ES6+ features
- Async/await for asynchronous operations
- JSDoc comments for functions
- Consistent naming conventions
- Error handling in try-catch blocks

### Adding New Routes

1. Create controller in `controllers/`
2. Define routes in `routes/`
3. Add middleware if needed
4. Update documentation

### Database Migrations

Currently using manual schema updates. For production, consider:
- Migration tools (e.g., `node-migrate`)
- Version control for schema
- Backup before migrations

## 🚀 Production Deployment

### Environment Variables

```env
NODE_ENV=production
PORT=4000
JWT_SECRET=use_very_long_random_secure_secret
TMDB_API_KEY=your_tmdb_api_key
CORS_ORIGIN=https://yourdomain.com
```

### Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use strong `JWT_SECRET`
- [ ] Configure proper CORS origins
- [ ] Enable HTTPS
- [ ] Set up process manager (PM2)
- [ ] Configure logging
- [ ] Database backups
- [ ] Monitor error rates
- [ ] Set up alerts

### Using PM2

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start server.js --name moviesearch-api

# Monitor
pm2 monit

# View logs
pm2 logs

# Restart
pm2 restart moviesearch-api

# Stop
pm2 stop moviesearch-api
```

## 🔧 Troubleshooting

### Database locked error
- Close other connections to the database
- Restart the server

### Port already in use
- Change PORT in `.env`
- Kill process using the port

### TMDb API rate limit
- Implement request queuing
- Use caching more aggressively
- Upgrade TMDb API plan

## 📚 Dependencies

### Production Dependencies

- `express` - Web framework
- `sqlite3` - SQLite database driver
- `jsonwebtoken` - JWT implementation
- `bcryptjs` - Password hashing
- `cors` - CORS middleware
- `dotenv` - Environment variables
- `express-rate-limit` - Rate limiting
- `helmet` - Security headers
- `morgan` - HTTP logger
- `axios` - HTTP client

### Development Dependencies

- `nodemon` - Auto-restart on file changes

## 📄 License

MIT License
