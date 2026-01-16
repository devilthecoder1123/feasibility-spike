// Upload routes

const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const uploadController = require('../controllers/uploadController');

router.post('/upload', upload.single('video'), uploadController.upload);
router.post('/upload/success', upload.single('video'), uploadController.uploadSuccess);
router.post('/upload/fail', upload.single('video'), uploadController.uploadFail);

module.exports = router;
