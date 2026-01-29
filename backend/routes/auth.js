const express = require('express');
const router = express.Router();

// Auth routes
router.post('/login', (req, res) => {
    res.json({ message: 'Login endpoint' });
});

module.exports = router;
