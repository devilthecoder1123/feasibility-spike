// Upload service - handles upload logic

const { FAILURE_RATE, DELAY_MIN, DELAY_MAX } = require('../config/constants');

const simulateUpload = (req, shouldFail = null) => {
  return new Promise((resolve, reject) => {
    const delay = DELAY_MIN + Math.random() * (DELAY_MAX - DELAY_MIN);
    
    setTimeout(() => {
      const willFail = shouldFail !== null ? shouldFail : Math.random() < FAILURE_RATE;
      
      if (willFail) {
        const failureTypes = ['network_error', 'server_error', 'timeout'];
        const failureType = failureTypes[Math.floor(Math.random() * failureTypes.length)];
        
        reject({
          status: 500,
          error: 'Upload failed (simulated)',
          type: failureType,
          message: `Upload failed due to ${failureType}. Video should still be in local storage.`,
        });
      } else {
        resolve({
          success: true,
          message: 'Upload successful (simulated)',
          fileInfo: {
            originalName: req.file.originalname,
            size: req.file.size,
            mimetype: req.file.mimetype,
            uploadedAt: new Date().toISOString(),
          },
        });
      }
    }, delay);
  });
};

module.exports = {
  simulateUpload,
};
