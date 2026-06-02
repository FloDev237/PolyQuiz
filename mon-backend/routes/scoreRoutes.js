const express = require('express');
const { updateScore } = require('../controllers/scoreController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

// Protection obligatoire
router.post('/score', authMiddleware, updateScore);

module.exports = router;