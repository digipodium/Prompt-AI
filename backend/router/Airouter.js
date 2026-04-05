const express = require('express');
const router = express.Router();
const aiController = require('../controller/Aicontroller');
const verifyToken = require('../middleware/verifyToken'); // Security ke liye

router.post('/chat', verifyToken, aiController.askAI);

module.exports = router;