// A small per-visitor limit, kept in memory.

// Render puts the visitor's address in this header; elsewhere Express works it out.
const visitor = (req) => (process.env.RENDER && req.get('cf-connecting-ip')) || req.ip || 'unknown';

function rateLimit({ max, minutes, message, onlyFailures = false }) {
  const visits = new Map();
  const windowMs = minutes * 60 * 1000;

  setInterval(() => {
    const now = Date.now();
    visits.forEach((entry, key) => { if (entry.until <= now) visits.delete(key); });
  }, windowMs).unref();

  return (req, res, next) => {
    const key = visitor(req);
    let entry = visits.get(key);
    if (!entry || entry.until <= Date.now()) {
      entry = { count: 0, until: Date.now() + windowMs };
      visits.set(key, entry);
    }
    if (entry.count >= max) {
      res.set('Retry-After', String(Math.ceil((entry.until - Date.now()) / 1000)));
      return res.status(429).json({ message });
    }
    entry.count += 1;
    if (onlyFailures) {
      res.on('finish', () => { if (res.statusCode < 400) visits.delete(key); });
    }
    return next();
  };
}

module.exports = rateLimit;
