# 🚀 MovieSearch Setup Guide

Complete step-by-step guide to get MovieSearch running on your system.

## 📋 Prerequisites Checklist

Before you begin, ensure you have:

- [ ] **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- [ ] **npm** (comes with Node.js)
- [ ] **Git** (optional) - [Download](https://git-scm.com/)
- [ ] **Code Editor** (VS Code recommended) - [Download](https://code.visualstudio.com/)
- [ ] **Modern Web Browser** (Chrome, Firefox, Edge, or Safari)

## ✅ Step 1: Verify Node.js Installation

Open your terminal/command prompt and run:

```bash
node --version
# Should show v14.0.0 or higher

npm --version
# Should show 6.0.0 or higher
```

If these commands fail, install Node.js from [nodejs.org](https://nodejs.org/)

## 📥 Step 2: Get the Project Files

### Option A: Download ZIP
1. Download the project as ZIP
2. Extract to a folder (e.g., `C:\MovieSearch` or `~/MovieSearch`)
3. Open terminal in that folder

### Option B: Clone with Git
```bash
git clone <repository-url>
cd MovieSearch
```

## 🔑 Step 3: Get TMDb API Key

**This is required - the app won't work without it!**

1. Go to [themoviedb.org](https://www.themoviedb.org/)
2. Click **"Join TMDb"** (top right)
3. Fill in the registration form
4. Verify your email
5. Log in to your account
6. Click on your profile picture → **Settings**
7. In the left sidebar, click **API**
8. Click **"Request an API Key"**
9. Choose **"Developer"** option
10. Fill out the form:
    - Application Name: `MovieSearch` (or any name)
    - Application URL: `http://localhost:5500`
    - Application Summary: `Personal movie discovery app`
11. Accept terms and submit
12. **Copy your API Key** (v3 auth) - you'll need this!

## 🔧 Step 4: Setup Backend

### 4.1 Navigate to Backend Folder

```bash
cd backend
```

### 4.2 Install Dependencies

```bash
npm install
```

This will install all required packages. It may take a few minutes.

### 4.3 Create Environment File

**Windows:**
```bash
copy .env.example .env
notepad .env
```

**Mac/Linux:**
```bash
cp .env.example .env
nano .env
```

### 4.4 Configure .env File

Edit the `.env` file with your information:

```env
# Server Configuration
PORT=4000
NODE_ENV=development

# JWT Secret - Change this to a random string!
JWT_SECRET=my_super_secure_random_secret_key_12345

# TMDb API Key - PASTE YOUR KEY HERE
TMDB_API_KEY=paste_your_tmdb_api_key_here

# CORS Origins (add your frontend URL)
CORS_ORIGIN=http://localhost:5500,http://127.0.0.1:5500,http://localhost:3000

# Database (auto-created)
DB_PATH=./data/moviedb.sqlite
```

**Important:**
- Replace `paste_your_tmdb_api_key_here` with your actual TMDb API key
- Replace `JWT_SECRET` with a long random string (at least 32 characters)

### 4.5 Start Backend Server

```bash
npm start
```

Or for development mode with auto-reload:
```bash
npm run dev
```

You should see:
```
==================================================
🎬 MovieSearch Server
==================================================
✓ Server running on port 4000
✓ Environment: development
✓ API Base URL: http://localhost:4000/api
✓ Connected to SQLite database
✓ Users table ready
✓ Watchlist table ready
✓ Movie cache table ready
✓ Database initialization complete
==================================================
```

**Keep this terminal window open!** The backend must keep running.

## 🌐 Step 5: Setup Frontend

### 5.1 Open New Terminal Window

Don't close the backend terminal! Open a **new** terminal/command prompt.

### 5.2 Navigate to Frontend Folder

```bash
cd frontend
# Or from project root:
cd MovieSearch/frontend
```

### 5.3 Start Local Web Server

Choose ONE of these methods:

**Method 1: VS Code Live Server (Easiest)**
1. Open VS Code
2. Install "Live Server" extension
3. Right-click `index.html`
4. Select "Open with Live Server"
5. Browser opens automatically at `http://localhost:5500`

**Method 2: Python (Most Common)**
```bash
# Python 3
python -m http.server 5500

# Python 2
python -m SimpleHTTPServer 5500
```

**Method 3: Node.js http-server**
```bash
# Install once
npm install -g http-server

# Run
http-server -p 5500
```

**Method 4: PHP**
```bash
php -S localhost:5500
```

### 5.4 Open in Browser

Navigate to: **http://localhost:5500**

## ✅ Step 6: Verify Everything Works

### 6.1 Check Backend

Open http://localhost:4000/api/health in your browser.

You should see:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-01-19T..."
}
```

### 6.2 Check Frontend

1. Open http://localhost:5500
2. You should see the MovieSearch homepage
3. Popular movies should load automatically
4. Try searching for "inception"
5. Click on a movie card to see details

### 6.3 Test Features

**Search:**
- [ ] Type in search box
- [ ] See autocomplete suggestions
- [ ] Click search or press Enter
- [ ] Results appear

**Movie Details:**
- [ ] Click any movie card
- [ ] Modal opens with details
- [ ] Trailer plays (if available)
- [ ] See cast and recommendations

**Theme Toggle:**
- [ ] Click moon/sun icon
- [ ] Theme switches
- [ ] Preference saves (refresh page)

**Authentication:**
- [ ] Click "Sign Up"
- [ ] Fill form and submit
- [ ] Success message appears
- [ ] User menu appears

**Watchlist:**
- [ ] Click bookmark icon on movie
- [ ] Toast notification appears
- [ ] Click user menu → My Watchlist
- [ ] Saved movies appear

## 🐛 Troubleshooting

### Backend Won't Start

**Error: Port 4000 is already in use**
```bash
# Change PORT in .env to 4001 or another number
PORT=4001
```

**Error: TMDB_API_KEY is not configured**
- Check `.env` file exists in `backend/` folder
- Verify `TMDB_API_KEY` has your actual key
- No spaces around the `=` sign
- No quotes around the key

**Error: Cannot find module**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Frontend Won't Load

**CORS Error in Browser Console**
- Backend must be running
- Check `CORS_ORIGIN` in `.env` includes your frontend URL
- Restart backend after changing `.env`

**Movies Not Loading**
- Check browser console for errors
- Verify backend is running at http://localhost:4000
- Check `API_BASE_URL` in `frontend/js/config.js`

**Blank Page**
- Check browser console for JavaScript errors
- Ensure you're using a local server (not `file://`)
- Try different browser

### Common Issues

**"Failed to fetch" errors**
- Backend not running → Start it with `npm start`
- Wrong API URL → Check `frontend/js/config.js`
- Firewall blocking → Allow Node.js in firewall

**TMDb API errors**
- Invalid API key → Verify key in `.env`
- Rate limit exceeded → Wait 10 seconds and try again
- Network error → Check internet connection

**Database errors**
- Delete `data/moviedb.sqlite` 
- Restart backend (database recreates automatically)

## 🎉 Success!

If you can:
- ✅ Search for movies
- ✅ View movie details
- ✅ Add movies to watchlist
- ✅ Toggle theme

**Congratulations! Your MovieSearch app is running successfully!** 🎬

## 📚 Next Steps

1. **Read the Documentation**
   - `README.md` - Full feature documentation
   - `API_EXAMPLES.md` - API testing guide
   - `backend/README.md` - Backend details
   - `frontend/README.md` - Frontend details

2. **Explore Features**
   - Try voice search (Chrome only)
   - Filter by genre
   - Sort movies
   - Create an account
   - Build your watchlist

3. **Customize**
   - Change colors in `frontend/styles/main.css`
   - Modify API endpoints
   - Add new features

## 🆘 Still Having Issues?

1. **Check Terminal Output**
   - Backend terminal shows all API requests
   - Look for error messages

2. **Check Browser Console**
   - Press F12 in browser
   - Look at Console tab
   - Check Network tab for failed requests

3. **Verify All Steps**
   - Node.js installed and working
   - Backend running (port 4000)
   - Frontend running (port 5500)
   - `.env` file configured
   - TMDb API key valid

4. **Start Fresh**
   ```bash
   # Stop all servers (Ctrl+C)
   # Delete node_modules
   cd backend
   rm -rf node_modules
   npm install
   npm start
   ```

## 💡 Tips

- **Use two terminal windows**: One for backend, one for frontend
- **Check the logs**: Errors show in terminal/browser console
- **API Key**: Keep it private, don't commit to Git
- **Port conflicts**: Change ports in `.env` if 4000 is used
- **Fresh start**: Delete `data/` folder to reset database

## 🎓 Learning Resources

- [Node.js Docs](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [MDN Web Docs](https://developer.mozilla.org/)
- [TMDb API Docs](https://developers.themoviedb.org/3)

---

**Happy Movie Searching! 🍿🎬**
