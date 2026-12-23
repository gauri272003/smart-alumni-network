// Limits failed logins: after MAX_ATTEMPTS wrong passwords for the same
// email from the same network, that login is locked for LOCK_MINUTES.
// Counts are kept in memory, so they reset when the server restarts.
const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 15;
const LOCK_MS = LOCK_MINUTES * 60 * 1000;

const attempts = new Map(); // key -> { count, lockedUntil, lastFail }

const keyFor = (req, email) => `${req.ip}|${String(email).trim().toLowerCase()}`;

// Returns a message if this login is locked right now, otherwise null.
function lockedMessage(req, email) {
  const entry = attempts.get(keyFor(req, email));
  if (!entry || !entry.lockedUntil) return null;
  const msLeft = entry.lockedUntil - Date.now();
  if (msLeft <= 0) {
    attempts.delete(keyFor(req, email));
    return null;
  }
  const minutes = Math.ceil(msLeft / 60000);
  return `Too many failed attempts. Try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`;
}

// Records a wrong password and returns the message to show.
function recordFailure(req, email, baseMessage) {
  const key = keyFor(req, email);
  const entry = attempts.get(key) || { count: 0, lockedUntil: 0, lastFail: 0 };
  // Forget old failures after the lock window passes
  if (Date.now() - entry.lastFail > LOCK_MS) entry.count = 0;
  entry.count += 1;
  entry.lastFail = Date.now();

  if (entry.count >= MAX_ATTEMPTS) {
    entry.lockedUntil = Date.now() + LOCK_MS;
    attempts.set(key, entry);
    return `Too many failed attempts. Login is locked for ${LOCK_MINUTES} minutes.`;
  }
  attempts.set(key, entry);
  const left = MAX_ATTEMPTS - entry.count;
  return `${baseMessage}. ${left} attempt${left === 1 ? '' : 's'} left.`;
}

function recordSuccess(req, email) {
  attempts.delete(keyFor(req, email));
}

// Drop stale entries every hour so memory doesn't grow forever
setInterval(() => {
  const now = Date.now();
  for (const [key, e] of attempts) {
    if (e.lockedUntil < now && now - e.lastFail > LOCK_MS) attempts.delete(key);
  }
}, 60 * 60 * 1000).unref();

module.exports = { lockedMessage, recordFailure, recordSuccess, MAX_ATTEMPTS, LOCK_MINUTES };
