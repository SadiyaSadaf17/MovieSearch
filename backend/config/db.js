/**
 * Database Configuration
 * SQLite database connection and initialization
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, '../../data/moviedb.sqlite');
const DB_DIR = path.dirname(DB_PATH);

// Create data directory if it doesn't exist
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Create database connection
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error connecting to SQLite database:', err.message);
  } else {
    console.log('✓ Connected to SQLite database');
  }
});

/**
 * Initialize database tables
 */
const initializeDatabase = () => {
  console.log('Initializing database...');

  // Enable foreign keys
  db.run('PRAGMA foreign_keys = ON');

  // Users table
  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      passwordHash TEXT NOT NULL,
      preferredLanguage TEXT DEFAULT 'en-US',
      themePref TEXT DEFAULT 'system',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;

  // Watchlist table
  const createWatchlistTable = `
    CREATE TABLE IF NOT EXISTS watchlist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      tmdbId INTEGER NOT NULL,
      title TEXT NOT NULL,
      poster_path TEXT,
      addedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE,
      UNIQUE(userId, tmdbId)
    )
  `;

  // Movie cache table
  const createMovieCacheTable = `
    CREATE TABLE IF NOT EXISTS movie_cache (
      tmdbId INTEGER PRIMARY KEY,
      data TEXT NOT NULL,
      lastFetched DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;

  // Create indexes for better performance
  const createIndexes = [
    'CREATE INDEX IF NOT EXISTS idx_watchlist_userId ON watchlist(userId)',
    'CREATE INDEX IF NOT EXISTS idx_watchlist_tmdbId ON watchlist(tmdbId)',
    'CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)'
  ];

  db.serialize(() => {
    db.run(createUsersTable, (err) => {
      if (err) console.error('Error creating users table:', err);
      else console.log('✓ Users table ready');
    });

    db.run(createWatchlistTable, (err) => {
      if (err) console.error('Error creating watchlist table:', err);
      else console.log('✓ Watchlist table ready');
    });

    db.run(createMovieCacheTable, (err) => {
      if (err) console.error('Error creating movie_cache table:', err);
      else console.log('✓ Movie cache table ready');
    });

    createIndexes.forEach((indexSql) => {
      db.run(indexSql, (err) => {
        if (err) console.error('Error creating index:', err);
      });
    });

    console.log('✓ Database initialization complete');
  });
};

module.exports = {
  db,
  initializeDatabase
};
