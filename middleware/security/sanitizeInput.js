const sanitize = (obj) => {
  if (typeof obj !== 'object' || obj === null) {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(sanitize);
  }

  return Object.keys(obj).reduce((acc, key) => {
    let value = obj[key];

    if (typeof value === 'string') {
      // Trim whitespace
      value = value.trim();
      // Remove null bytes (common attack vector)
      value = value.replace(/\0/g, '');
    } else if (typeof value === 'object' && value !== null) {
      value = sanitize(value);
    }

    acc[key] = value;
    return acc;
  }, {});
};

const sanitizeInput = (req, res, next) => {
  try {
    if (req.body) req.body = sanitize(req.body);
    if (req.query) req.query = sanitize(req.query);
    if (req.params) req.params = sanitize(req.params);
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = sanitizeInput;
