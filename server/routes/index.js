// Main routes

const express = require('express');
const router = express.Router();
const healthController = require('../controllers/healthController');
const uploadRoutes = require('./uploadRoutes');

router.get('/health', healthController.health);
router.use('/', uploadRoutes);

module.exports = router;
