const express = require('express');
const cors = require('cors');
const blogRoutes = require('./routes/blogRoutes'); // 1. Make sure this is imported

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'InfoBlog Express API is running' });
});

app.use('/api/blogs', blogRoutes); // 2. Make sure this line is present

module.exports = app;