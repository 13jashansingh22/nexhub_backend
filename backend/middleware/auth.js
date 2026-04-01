const jwt = require('jsonwebtoken');

// =======================
// AUTH MIDDLEWARE
// =======================
const auth = (req, res, next) => {
  try {
    // Get Authorization header
    const authHeader = req.headers.authorization;

    // Check if header exists
    if (!authHeader) {
      return res.status(401).json({
        message: 'Access denied ❌ No token provided'
      });
    }

    // Validate Bearer format
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Invalid token format ❌'
      });
    }

    // Extract token
    const token = authHeader.split(' ')[1];

    // Check JWT secret exists
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: 'Server error: JWT secret not defined'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request
    req.user = decoded;

    next();

  } catch (error) {
    console.error("🔒 AUTH ERROR:", error);

    return res.status(401).json({
      message: 'Unauthorized ❌ Token invalid or expired',
      error: error.message
    });
  }
};

module.exports = auth;