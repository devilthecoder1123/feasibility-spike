// Server constants

module.exports = {
  PORT: process.env.PORT || 3001,
  UPLOAD_LIMIT: 500 * 1024 * 1024, // 500MB
  FAILURE_RATE: 0.5, // 50% chance of failure for POC
  DELAY_MIN: 1000,
  DELAY_MAX: 3000,
};
