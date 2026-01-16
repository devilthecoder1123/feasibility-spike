// Multer upload middleware

const multer = require('multer');
const { UPLOAD_LIMIT } = require('../config/constants');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: UPLOAD_LIMIT,
  },
});

module.exports = upload;
