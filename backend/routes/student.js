const express = require('express');
const router = express.Router();

// Student routes
router.get('/attendance', (req, res) => {
    res.json({ message: 'Student attendance endpoint' });
});

module.exports = router;
