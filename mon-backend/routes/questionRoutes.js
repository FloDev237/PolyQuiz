const express = require('express');
const { getAllQuestions } = require('../controllers/questionController');
const router = express.Router();

router.get('/', getAllQuestions);  // Pas de middleware d'auth (public)

module.exports = router;