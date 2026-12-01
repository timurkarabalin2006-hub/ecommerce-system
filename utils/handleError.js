/**
 * Centralized Mongoose/Express error handler for route handlers.
 * Maps validation, cast, and duplicate-key errors to appropriate HTTP status codes.
 */
function handleError(res, error) {
  if (error.name === 'ValidationError') {
    const details = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({ error: 'Validation failed', details });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern || {})[0] || 'field';
    return res.status(409).json({ error: `Duplicate value for ${field}` });
  }
  console.error(error);
  return res.status(500).json({ error: 'Internal server error' });
}

module.exports = handleError;
