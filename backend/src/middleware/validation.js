const registerValidation = (req, res, next) => {
  const { email, password, firstName, lastName } = req.body;
  
  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({
      success: false,
      error: "All fields are required"
    });
  }
  
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      error: "Password must be at least 6 characters"
    });
  }
  
  next();
};

const loginValidation = (req, res, next) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: "Email and password are required"
    });
  }
  
  next();
};

const verifyEmailValidation = (req, res, next) => {
  next();
};

module.exports = {
  registerValidation,
  loginValidation,
  verifyEmailValidation
};