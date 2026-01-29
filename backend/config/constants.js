module.exports = {
    PORT: process.env.PORT || 5000,
    DB_HOST: process.env.DB_HOST || 'localhost',
    DB_PORT: process.env.DB_PORT || 3306,
    JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key',
    SESSION_SECRET: process.env.SESSION_SECRET || 'session-secret'
};
