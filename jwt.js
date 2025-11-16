const jwt = require('jsonwebtoken');

const jwtAuthMiddleware = (req, res, next) => {
  // Extract the JWT token from the request headers
  const authorization = req.headers.authorization;
  if (!authorization) return res.status(401).json({ error: 'Unauthorized' });

  const token = authorization.split(' ')[1]; // e.g. "Bearer <token>"
  if (!token) return res.status(401).json({ error: 'Token not provided' });

  try {
    // Verify the JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user information to the request object
    req.user = decoded;
    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Function to generate a JWT token
const generateToken = (userData) => {
  // Generate a new JWT token using user data
  return jwt.sign(userData, process.env.JWT_SECRET, { expiresIn: '1h' });
};

module.exports = { jwtAuthMiddleware, generateToken };
