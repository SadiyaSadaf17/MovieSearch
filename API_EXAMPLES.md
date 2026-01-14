# API Examples & Testing Guide

Complete guide for testing the MovieSearch API endpoints.

## Table of Contents

1. [Authentication](#authentication)
2. [Movies](#movies)
3. [User & Watchlist](#user--watchlist)
4. [Error Responses](#error-responses)

---

## Authentication

### Register New User

**Request:**
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "securePassword123"
  }'
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com"
  }
}
```

### Login User

**Request:**
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "securePassword123"
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "preferredLanguage": "en-US",
    "themePref": "system"
  }
}
```

### Get Current User

**Request:**
```bash
curl http://localhost:4000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "preferredLanguage": "en-US",
    "themePref": "system"
  }
}
```

---

## Movies

### Search Movies

**Request:**
```bash
curl "http://localhost:4000/api/movies/search?q=inception&page=1"
```

**Response (200 OK):**
```json
{
  "success": true,
  "page": 1,
  "total_pages": 2,
  "total_results": 34,
  "results": [
    {
      "id": 27205,
      "title": "Inception",
      "poster_path": "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
      "backdrop_path": "/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
      "overview": "Cobb, a skilled thief...",
      "release_date": "2010-07-16",
      "vote_average": 8.4,
      "vote_count": 31234,
      "popularity": 45.678,
      "adult": false,
      "genre_ids": [28, 878, 53]
    }
  ]
}
```

### Get Movie Details

**Request:**
```bash
curl http://localhost:4000/api/movies/550
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 550,
    "title": "Fight Club",
    "tagline": "Mischief. Mayhem. Soap.",
    "overview": "A ticking-time-bomb insomniac...",
    "poster_path": "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    "backdrop_path": "/hZkgoQYus5vegHoetLkCJzb17zJ.jpg",
    "release_date": "1999-10-15",
    "runtime": 139,
    "budget": 63000000,
    "revenue": 100853753,
    "vote_average": 8.4,
    "vote_count": 25678,
    "genres": [
      { "id": 18, "name": "Drama" }
    ],
    "credits": {
      "cast": [
        {
          "id": 287,
          "name": "Brad Pitt",
          "character": "Tyler Durden",
          "profile_path": "/kU3B75TyRiCgE270EyZnHjfivoq.jpg"
        }
      ]
    },
    "videos": {
      "results": [
        {
          "key": "SUXWAEX2jlg",
          "name": "Official Trailer",
          "site": "YouTube",
          "type": "Trailer"
        }
      ]
    },
    "similar": {
      "results": []
    },
    "in_watchlist": false
  }
}
```

### Get Popular Movies

**Request:**
```bash
curl "http://localhost:4000/api/movies/popular?page=1"
```

**Response (200 OK):**
```json
{
  "success": true,
  "page": 1,
  "total_pages": 500,
  "total_results": 10000,
  "results": [...]
}
```

### Get Trending Movies

**Request:**
```bash
curl "http://localhost:4000/api/movies/trending?timeWindow=week&page=1"
```

**Parameters:**
- `timeWindow`: "day" or "week" (default: "week")
- `page`: Page number (default: 1)

### Discover Movies with Filters

**Request:**
```bash
curl "http://localhost:4000/api/movies/discover?with_genres=28&sort_by=popularity.desc&page=1"
```

**Parameters:**
- `with_genres`: Genre ID (comma-separated for multiple)
- `sort_by`: Sort option
  - `popularity.desc` (default)
  - `popularity.asc`
  - `vote_average.desc`
  - `vote_average.asc`
  - `release_date.desc`
  - `release_date.asc`
  - `title.asc`
  - `title.desc`
- `year`: Release year
- `page`: Page number

### Get Genres

**Request:**
```bash
curl http://localhost:4000/api/movies/genres
```

**Response (200 OK):**
```json
{
  "success": true,
  "genres": [
    { "id": 28, "name": "Action" },
    { "id": 12, "name": "Adventure" },
    { "id": 16, "name": "Animation" },
    { "id": 35, "name": "Comedy" },
    { "id": 80, "name": "Crime" },
    { "id": 99, "name": "Documentary" },
    { "id": 18, "name": "Drama" },
    { "id": 10751, "name": "Family" },
    { "id": 14, "name": "Fantasy" },
    { "id": 36, "name": "History" },
    { "id": 27, "name": "Horror" },
    { "id": 10402, "name": "Music" },
    { "id": 9648, "name": "Mystery" },
    { "id": 10749, "name": "Romance" },
    { "id": 878, "name": "Science Fiction" },
    { "id": 10770, "name": "TV Movie" },
    { "id": 53, "name": "Thriller" },
    { "id": 10752, "name": "War" },
    { "id": 37, "name": "Western" }
  ]
}
```

### Get Movie Videos (Trailers)

**Request:**
```bash
curl http://localhost:4000/api/movies/550/videos
```

**Response (200 OK):**
```json
{
  "success": true,
  "results": [
    {
      "id": "5c9294240e0a267cd516835f",
      "key": "SUXWAEX2jlg",
      "name": "Fight Club - Trailer",
      "site": "YouTube",
      "size": 1080,
      "type": "Trailer",
      "official": true
    }
  ]
}
```

### Get Movie Recommendations

**Request:**
```bash
curl http://localhost:4000/api/movies/550/recommendations
```

**Response (200 OK):**
```json
{
  "success": true,
  "results": [
    {
      "id": 680,
      "title": "Pulp Fiction",
      "poster_path": "/dRYSvP4y5NxQeZGzXjCh1B8OdFf.jpg"
    }
  ]
}
```

### Compare Movies

**Request:**
```bash
curl "http://localhost:4000/api/movies/compare?ids=550,680"
```

**Response (200 OK):**
```json
{
  "success": true,
  "movies": [
    {
      "id": 550,
      "title": "Fight Club",
      "runtime": 139,
      "vote_average": 8.4
    },
    {
      "id": 680,
      "title": "Pulp Fiction",
      "runtime": 154,
      "vote_average": 8.5
    }
  ]
}
```

---

## User & Watchlist

### Get User Watchlist

**Request:**
```bash
curl http://localhost:4000/api/user/1/watchlist \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 3,
  "results": [
    {
      "id": 1,
      "userId": 1,
      "tmdbId": 550,
      "title": "Fight Club",
      "poster_path": "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
      "addedAt": "2025-01-15T10:30:00.000Z"
    },
    {
      "id": 2,
      "userId": 1,
      "tmdbId": 680,
      "title": "Pulp Fiction",
      "poster_path": "/dRYSvP4y5NxQeZGzXjCh1B8OdFf.jpg",
      "addedAt": "2025-01-14T15:20:00.000Z"
    }
  ]
}
```

### Add Movie to Watchlist

**Request:**
```bash
curl -X POST http://localhost:4000/api/user/1/watchlist \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "tmdbId": 550,
    "title": "Fight Club",
    "poster_path": "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"
  }'
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Movie added to watchlist",
  "data": {
    "id": 3,
    "tmdbId": 550,
    "title": "Fight Club",
    "poster_path": "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"
  }
}
```

### Remove from Watchlist

**Request:**
```bash
curl -X DELETE http://localhost:4000/api/user/1/watchlist/550 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Movie removed from watchlist",
  "data": {
    "success": true
  }
}
```

### Check if Movie in Watchlist

**Request:**
```bash
curl http://localhost:4000/api/user/1/watchlist/check/550 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "inWatchlist": true
}
```

### Get Watchlist Count

**Request:**
```bash
curl http://localhost:4000/api/user/1/watchlist/count \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 5
}
```

### Update User Preferences

**Request:**
```bash
curl -X PUT http://localhost:4000/api/user/1/preferences \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "preferredLanguage": "en-US",
    "themePref": "dark"
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Preferences updated successfully"
}
```

### Clear Watchlist

**Request:**
```bash
curl -X DELETE http://localhost:4000/api/user/1/watchlist \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Cleared 5 movies from watchlist",
  "deleted": 5
}
```

---

## Error Responses

### 400 Bad Request

```json
{
  "success": false,
  "status": 400,
  "message": "Please provide all required fields"
}
```

### 401 Unauthorized

```json
{
  "success": false,
  "status": 401,
  "message": "No token, authorization denied"
}
```

### 403 Forbidden

```json
{
  "success": false,
  "status": 403,
  "message": "Not authorized to access this resource"
}
```

### 404 Not Found

```json
{
  "success": false,
  "status": 404,
  "message": "Movie not found in watchlist"
}
```

### 409 Conflict

```json
{
  "success": false,
  "status": 409,
  "message": "Movie already in watchlist"
}
```

### 429 Too Many Requests

```json
{
  "success": false,
  "message": "Too many requests, please try again later"
}
```

### 500 Internal Server Error

```json
{
  "success": false,
  "status": 500,
  "message": "Internal Server Error"
}
```

---

## Postman Collection

### Setup

1. Create a new environment in Postman
2. Add variables:
   - `BASE_URL`: `http://localhost:4000/api`
   - `TOKEN`: (leave empty, will be set after login)

### Pre-request Script for Auth

Add this to requests that need authentication:

```javascript
pm.request.headers.add({
  key: 'Authorization',
  value: 'Bearer ' + pm.environment.get('TOKEN')
});
```

### Save Token after Login

Add this to the login request's Test tab:

```javascript
const response = pm.response.json();
if (response.token) {
  pm.environment.set('TOKEN', response.token);
}
```

---

## Rate Limits

- **Auth endpoints**: 5 requests per 15 minutes per IP
- **Search endpoints**: 30 requests per minute per IP
- **General API**: 100 requests per 15 minutes per IP

---

## Testing Workflow

### 1. Register and Login
```bash
# Register
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"password123"}'

# Login (save the token)
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'
```

### 2. Search and Explore Movies
```bash
# Search
curl "http://localhost:4000/api/movies/search?q=matrix"

# Get details
curl http://localhost:4000/api/movies/603

# Get recommendations
curl http://localhost:4000/api/movies/603/recommendations
```

### 3. Manage Watchlist
```bash
# Add to watchlist (replace TOKEN)
curl -X POST http://localhost:4000/api/user/1/watchlist \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tmdbId":603,"title":"The Matrix","poster_path":"/path.jpg"}'

# View watchlist
curl http://localhost:4000/api/user/1/watchlist \
  -H "Authorization: Bearer TOKEN"

# Remove from watchlist
curl -X DELETE http://localhost:4000/api/user/1/watchlist/603 \
  -H "Authorization: Bearer TOKEN"
```

---

## Tips

1. **Save Your Token**: After login, save the JWT token to use in subsequent requests
2. **Check Rate Limits**: Monitor rate limit headers in responses
3. **Use Variables**: Use environment variables in Postman for easier testing
4. **Error Handling**: Always check the `success` field in responses
5. **TMDb Images**: Prepend `https://image.tmdb.org/t/p/w500` to poster paths

---

## Support

For issues or questions, check:
- Backend logs: `npm run dev` output
- Network tab in browser DevTools
- API documentation in main README.md
