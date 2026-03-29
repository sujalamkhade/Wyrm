const jwt = require('jsonwebtoken');

exports.requireAuth = (req, res, next) => {
  try {
    console.log('Incoming Headers:', req.headers);

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        error: 'Authorization header missing'
      });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id:  Number(decoded.userId)
    };

    next();

  } catch (error) {
    return res.status(401).json({
      error: 'Invalid or expired token'
    });
  }
};