module.exports = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ status: 'fail', errors: messages });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ status: 'fail', message: 'Invalid ID format' });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: err.status || 'error',
    message: err.message || 'Something went wrong',
  });
};