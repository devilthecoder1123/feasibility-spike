// Main server file

const express = require('express');
const routes = require('./routes');
const corsMiddleware = require('./middleware/cors');
const { PORT } = require('./config/constants');

const app = express();

app.use(corsMiddleware);
app.use(express.json());
app.use('/api', routes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
