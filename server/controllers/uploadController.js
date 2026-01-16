// Upload controller

const uploadService = require('../services/uploadService');

const upload = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No video file provided' });
  }

  try {
    const result = await uploadService.simulateUpload(req);
    res.json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.error || 'Upload failed',
      type: error.type,
      message: error.message,
    });
  }
};

const uploadSuccess = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No video file provided' });
  }

  try {
    const result = await uploadService.simulateUpload(req, false);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const uploadFail = async (req, res) => {
  setTimeout(() => {
    res.status(500).json({
      error: 'Upload failed (forced)',
      message: 'This endpoint always fails to test local storage persistence.',
    });
  }, 1500);
};

module.exports = {
  upload,
  uploadSuccess,
  uploadFail,
};
