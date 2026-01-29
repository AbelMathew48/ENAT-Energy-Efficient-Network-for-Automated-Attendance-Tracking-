const express = require('express');
const router = express.Router();

// Faculty routes
router.get('/dashboard', (req, res) => {
    res.json({ message: 'Faculty dashboard endpoint' });
});

module.exports = router;
