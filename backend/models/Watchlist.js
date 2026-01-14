/**
 * Watchlist Model
 * Handles watchlist-related database operations
 */

const { db } = require('../config/db');

class Watchlist {
  /**
   * Get user's watchlist
   * @param {number} userId - User ID
   * @param {Function} callback - Callback function
   */
  static getByUserId(userId, callback) {
    return db.all(
      'SELECT * FROM watchlist WHERE userId = ? ORDER BY addedAt DESC',
      [userId],
      callback
    );
  }

  /**
   * Add movie to watchlist
   * @param {Object} data - Watchlist data
   * @param {number} data.userId - User ID
   * @param {number} data.tmdbId - TMDb movie ID
   * @param {string} data.title - Movie title
   * @param {string} data.poster_path - Movie poster path
   * @param {Function} callback - Callback function
   */
  static addToWatchlist({ userId, tmdbId, title, poster_path }, callback) {
    return db.run(
      'INSERT INTO watchlist (userId, tmdbId, title, poster_path) VALUES (?, ?, ?, ?)',
      [userId, tmdbId, title, poster_path],
      function(err) {
        if (err) {
          if (err.code === 'SQLITE_CONSTRAINT') {
            return callback(new Error('Movie already in watchlist'));
          }
          return callback(err);
        }
        callback(null, { id: this.lastID, tmdbId, title, poster_path });
      }
    );
  }

  /**
   * Remove movie from watchlist
   * @param {number} userId - User ID
   * @param {number} tmdbId - TMDb movie ID
   * @param {Function} callback - Callback function
   */
  static removeFromWatchlist(userId, tmdbId, callback) {
    return db.run(
      'DELETE FROM watchlist WHERE userId = ? AND tmdbId = ?',
      [userId, tmdbId],
      function(err) {
        if (err) return callback(err);
        if (this.changes === 0) {
          return callback(new Error('Movie not found in watchlist'));
        }
        callback(null, { success: true });
      }
    );
  }

  /**
   * Check if movie is in user's watchlist
   * @param {number} userId - User ID
   * @param {number} tmdbId - TMDb movie ID
   * @param {Function} callback - Callback function
   */
  static isInWatchlist(userId, tmdbId, callback) {
    return db.get(
      'SELECT 1 as exists FROM watchlist WHERE userId = ? AND tmdbId = ?',
      [userId, tmdbId],
      (err, row) => {
        if (err) return callback(err);
        callback(null, !!row);
      }
    );
  }

  /**
   * Get watchlist count for a user
   * @param {number} userId - User ID
   * @param {Function} callback - Callback function
   */
  static getCount(userId, callback) {
    return db.get(
      'SELECT COUNT(*) as count FROM watchlist WHERE userId = ?',
      [userId],
      (err, row) => {
        if (err) return callback(err);
        callback(null, row ? row.count : 0);
      }
    );
  }

  /**
   * Clear user's watchlist
   * @param {number} userId - User ID
   * @param {Function} callback - Callback function
   */
  static clearWatchlist(userId, callback) {
    return db.run(
      'DELETE FROM watchlist WHERE userId = ?',
      [userId],
      function(err) {
        if (err) return callback(err);
        callback(null, { deleted: this.changes });
      }
    );
  }
}

module.exports = Watchlist;
