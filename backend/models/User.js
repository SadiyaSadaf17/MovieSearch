/**
 * User Model
 * Handles user-related database operations
 */

const bcrypt = require('bcryptjs');
const { db } = require('../config/db');

class User {
  /**
   * Find a user by email
   * @param {string} email - User email
   * @param {Function} callback - Callback function
   */
  static findByEmail(email, callback) {
    return db.get('SELECT * FROM users WHERE email = ?', [email], callback);
  }

  /**
   * Find a user by ID
   * @param {number} id - User ID
   * @param {Function} callback - Callback function
   */
  static findById(id, callback) {
    return db.get('SELECT id, name, email, preferredLanguage, themePref, createdAt FROM users WHERE id = ?', [id], callback);
  }

  /**
   * Create a new user
   * @param {Object} userData - User data
   * @param {string} userData.name - User name
   * @param {string} userData.email - User email
   * @param {string} userData.password - User password (will be hashed)
   * @param {Function} callback - Callback function
   */
  static create({ name, email, password }, callback) {
    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);

    return db.run(
      'INSERT INTO users (name, email, passwordHash) VALUES (?, ?, ?)',
      [name, email, passwordHash],
      function(err) {
        if (err) return callback(err);
        callback(null, { id: this.lastID, name, email });
      }
    );
  }

  /**
   * Compare password with hashed password
   * @param {string} candidatePassword - Password to compare
   * @param {string} hash - Hashed password
   * @param {Function} callback - Callback function
   */
  static comparePassword(candidatePassword, hash, callback) {
    bcrypt.compare(candidatePassword, hash, (err, isMatch) => {
      if (err) return callback(err);
      callback(null, isMatch);
    });
  }

  /**
   * Update user preferences
   * @param {number} userId - User ID
   * @param {Object} preferences - User preferences
   * @param {Function} callback - Callback function
   */
  static updatePreferences(userId, preferences, callback) {
    const updates = [];
    const values = [];

    if (preferences.preferredLanguage) {
      updates.push('preferredLanguage = ?');
      values.push(preferences.preferredLanguage);
    }

    if (preferences.themePref) {
      updates.push('themePref = ?');
      values.push(preferences.themePref);
    }

    if (updates.length === 0) {
      return callback(new Error('No valid fields to update'));
    }

    values.push(userId);

    const sql = `UPDATE users SET ${updates.join(', ')}, updatedAt = CURRENT_TIMESTAMP WHERE id = ?`;

    db.run(sql, values, function(err) {
      if (err) return callback(err);
      if (this.changes === 0) {
        return callback(new Error('User not found'));
      }
      callback(null, { success: true });
    });
  }
}

module.exports = User;
