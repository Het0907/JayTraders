const express = require('express');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const rateLimit = require('../middleware/rateLimit');
const { setting, isConfigured, createToken, requireAdmin } = require('../middleware/requireAdmin');

const router = express.Router();

const loginLimit = rateLimit({
  max: 8,
  minutes: 15,
  onlyFailures: true,
  message: 'Too many wrong attempts. Please wait 15 minutes and try again.',
});

const same = (a, b) => {
  const digest = (text) => crypto.createHash('sha256').update(text).digest();
  return crypto.timingSafeEqual(digest(a), digest(b));
};

router.post('/login', loginLimit, async (req, res) => {
  if (!isConfigured()) {
    return res.status(503).json({ message: 'Admin sign-in is not set up on the server yet.' });
  }
  const { username, password, remember } = req.body || {};
  if (typeof username !== 'string' || typeof password !== 'string' || password.length > 72) {
    return res.status(401).json({ message: 'Invalid username or password.' });
  }
  try {
    // The password is always checked, so the reply takes equally long for a wrong username.
    const passwordOk = await bcrypt.compare(password, setting('ADMIN_PASSWORD_HASH'));
    const usernameOk = same(username.trim().toLowerCase(), setting('ADMIN_USERNAME').toLowerCase());
    if (!passwordOk || !usernameOk) {
      console.warn('Admin sign-in failed');
      return res.status(401).json({ message: 'Invalid username or password.' });
    }
    return res.json({ token: createToken(remember === true) });
  } catch (error) {
    console.error('Admin sign-in error:', error.message);
    return res.status(500).json({ message: 'Could not sign in. Please try again.' });
  }
});

// Lets the utility check that a saved sign-in still works.
router.get('/session', requireAdmin, (req, res) => res.json({ ok: true }));

module.exports = router;
