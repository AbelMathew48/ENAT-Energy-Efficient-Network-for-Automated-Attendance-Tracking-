// Authentication Middleware
const authMiddleware = (req, res, next) => {
    // Check authorization
    next();
};

module.exports = authMiddleware;
