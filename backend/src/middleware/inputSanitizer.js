const sanitizeInput = () => {
  return (req, res, next) => {
    // Basic input sanitization
    if (req.body) {
      for (const key in req.body) {
        if (typeof req.body[key] === 'string') {
          req.body[key] = req.body[key].trim();
        }
      }
    }
    next();
  };
};

module.exports = {
  sanitizeInput
};