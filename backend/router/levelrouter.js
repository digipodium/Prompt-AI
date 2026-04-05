const express = require('express');
const router = express.Router();
const levelController = require('../controller/levelcontroller');
const verifyToken = require('../middleware/verifyToken'); 

// Sabhi levels ki list
router.get('/', verifyToken, levelController.getAllLevels);

// Specific level details
router.get('/:number', verifyToken, levelController.getLevelByNumber);

// Level complete update
router.post('/complete', verifyToken, levelController.completeLevel);

module.exports = router;