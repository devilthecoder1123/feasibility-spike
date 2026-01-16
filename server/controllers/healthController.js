// Health check controller

const health = (req, res) => {
  res.json({
    status: 'ok',
    message: 'Video Recorder API is running',
  });
};

module.exports = {
  health,
};
