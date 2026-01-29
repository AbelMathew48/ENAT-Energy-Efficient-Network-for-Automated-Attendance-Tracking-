const express = require('express');
const router = express.Router();

// Admin routes
router.get('/users', (req, res) => {
    res.json({ message: 'Admin users endpoint' });
});

module.exports = router;
