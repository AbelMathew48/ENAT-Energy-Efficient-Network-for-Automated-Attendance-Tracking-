const express = require('express');
const router = express.Router();

// Teacher routes
router.get('/classes', (req, res) => {
    res.json({ message: 'Teacher classes endpoint' });
});

module.exports = router;
