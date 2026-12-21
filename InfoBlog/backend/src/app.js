const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route to verify server is alive
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'InfoBlog Express API is running' });
});

module.exports = app;