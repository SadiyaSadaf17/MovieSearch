# ⚡ Quick Start - MovieSearch

Get up and running in 5 minutes!

## 🎯 Absolute Minimum Steps

### 1. Install Node.js
Download and install from [nodejs.org](https://nodejs.org/) (v14+)

### 2. Get TMDb API Key
1. Go to [themoviedb.org](https://www.themoviedb.org/)
2. Sign up (free)
3. Go to Settings → API
4. Request API Key (Developer option)
5. **Copy your API key**

### 3. Setup Backend
```bash
cd backend
npm install
copy .env.example .env
# Edit .env and paste your TMDB_API_KEY
npm start
```

### 4. Setup Frontend
Open **new terminal**:
```bash
cd frontend
python -m http.server 5500
# Or use VS Code Live Server
```

### 5. Open Browser
Go to: **http://localhost:5500**

## ✅ That's It!

You should see:
- Popular movies loading
- Search bar working
- Movie details opening

## 🆘 Not Working?

### Backend Error?
- Check `.env` file exists in `backend/` folder
- Verify TMDB_API_KEY is set
- Try restarting: `Ctrl+C` then `npm start`

### Frontend Error?
- Make sure backend is running (terminal 1)
- Check browser console (F12) for errors
- Try a different browser

## 📚 Next Steps

- [Full Setup Guide](SETUP_GUIDE.md) - Detailed instructions
- [README.md](README.md) - Complete documentation
- [API Examples](API_EXAMPLES.md) - Test the API

## 🎬 Enjoy Your Movie App!

Search for movies, add to watchlist, and explore! 🍿
