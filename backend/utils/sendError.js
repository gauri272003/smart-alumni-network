// Sends a clear error for bad input (missing fields, wrong values, bad IDs),
// and a plain "Server error" for anything unexpected. Real details go to the
// server log only, never to the browser.
module.exports = function sendError(res, err) {
  if (err && err.name === 'ValidationError') {
    const first = Object.values(err.errors || {})[0];
    const field = first && first.path;
    const message = first && first.kind === 'required'
      ? `Please fill in ${field}`
      : `Invalid value for ${field || 'a field'}`;
    return res.status(400).json({ message });
  }
  if (err && err.name === 'CastError') {
    return res.status(400).json({ message: `Invalid ${err.path === '_id' ? 'ID' : err.path}` });
  }
  if (err && err.code === 11000) {
    return res.status(400).json({ message: 'Email or contact number already registered' });
  }
  if (err && err.message && /^Illegal arguments/.test(err.message)) {
    return res.status(400).json({ message: 'Please fill in all required fields' });
  }
  console.error(err);
  return res.status(500).json({ message: 'Server error' });
};
