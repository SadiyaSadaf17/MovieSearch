/**
 * Authentication Controller
 * Handles user registration and login
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { ApiError } = require('../middlewares/errorHandler');

/**
 * Register a new user
 * @route POST /api/auth/register
 */
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      throw new ApiError(400, 'Please provide all required fields');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new ApiError(400, 'Please provide a valid email address');
    }

    // Validate password length
    if (password.length < 6) {
      throw new ApiError(400, 'Password must be at least 6 characters long');
    }

    // Check if user exists
    const existingUser = await new Promise((resolve, reject) => {
      User.findByEmail(email, (err, user) => {
        if (err) return reject(err);
        resolve(user);
      });
    });

    if (existingUser) {
      throw new ApiError(400, 'User already exists with this email');
    }

    // Create user
    const newUser = await new Promise((resolve, reject) => {
      User.create({ name, email, password }, (err, user) => {
        if (err) return reject(err);
        resolve(user);
      });
    });

    // Generate JWT
    const token = jwt.sign(
      { userId: newUser.id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Login a user
 * @route POST /api/auth/login
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      throw new ApiError(400, 'Please provide email and password');
    }

    // Check if user exists
    const user = await new Promise((resolve, reject) => {
      User.findByEmail(email, (err, user) => {
        if (err) return reject(err);
        resolve(user);
      });
    });

    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    // Check password
    const isMatch = await new Promise((resolve, reject) => {
      User.comparePassword(password, user.passwordHash, (err, isMatch) => {
        if (err) return reject(err);
        resolve(isMatch);
      });
    });

    if (!isMatch) {
      throw new ApiError(401, 'Invalid email or password');
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        preferredLanguage: user.preferredLanguage,
        themePref: user.themePref
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get current user info
 * @route GET /api/auth/me
 */
const getCurrentUser = async (req, res, next) => {
  try {
    res.json({
      success: true,
      user: req.user
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getCurrentUser
};
