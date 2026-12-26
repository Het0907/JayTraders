// Checks that a request comes from someone signed in through the product utility.
//
// Settings (create them with "npm run set-password"):
//   ADMIN_USERNAME, ADMIN_PASSWORD_HASH, ADMIN_TOKEN_SECRET
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const setting = (name) => (process.env[name] || '').trim();

const isConfigured = () =>
  Boolean(setting('ADMIN_USERNAME') && /^\$2[aby]\$/.test(setting('ADMIN_PASSWORD_HASH')) && setting('ADMIN_TOKEN_SECRET').length >= 32);

// The signing key includes the password hash, so changing the password signs everyone out.
const signingKey = () =>
  crypto.createHmac('sha256', setting('ADMIN_TOKEN_SECRET')).update(setting('ADMIN_PASSWORD_HASH')).digest('hex');

const createToken = (remember) =>
  jwt.sign({ role: 'admin' }, signingKey(), { algorithm: 'HS256', expiresIn: remember ? '7d' : '12h', issuer: 'jaytraders' });

const requireAdmin = (req, res, next) => {
  if (!isConfigured()) {
    // Locked until a password is set: never fall back to "open".
    return res.status(503).json({ message: 'Admin sign-in is not set up on the server yet.' });
  }
  const [scheme, token] = (req.get('authorization') || '').split(' ');
  if (!/^bearer$/i.test(scheme) || !token) {
    return res.status(401).json({ message: 'Please sign in to make changes.' });
  }
  try {
    const session = jwt.verify(token, signingKey(), { algorithms: ['HS256'], issuer: 'jaytraders' });
    if (session.role !== 'admin') throw new Error('Not an admin');
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Your sign-in has expired. Please sign in again.' });
  }
};

// Everyone can read the catalogue, send the contact form and try to sign in.
// Every other request needs a signed-in admin, including any route added later.
const publicPosts = ['/contact', '/admin/login'];
const protectChanges = (req, res, next) => {
  const path = req.path.replace(/\/+$/, '');
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  if (req.method === 'POST' && publicPosts.includes(path)) return next();
  return requireAdmin(req, res, next);
};

module.exports = { setting, isConfigured, createToken, requireAdmin, protectChanges };
