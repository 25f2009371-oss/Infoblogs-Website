const pool = require('../config/db');

// GET /api/blogs?search=&page=1
exports.getBlogs = async (req, res) => {
  try {
    const search = req.query.search || '';
    const page = parseInt(req.query.page, 10) || 1;
    const limit = 6;
    const offset = (page - 1) * limit;

    const query = `
      SELECT 
        b.id,
        b.title,
        b.content,
        b.tag,
        b.author_id,
        u.name AS author_name,
        b.created_at
      FROM blogs b
      LEFT JOIN users u ON b.author_id = u.id
      WHERE b.title ILIKE $1 OR b.tag ILIKE $1 OR u.name ILIKE $1
      ORDER BY b.created_at DESC
      LIMIT $2 OFFSET $3
    `;

    const result = await pool.query(query, [`%${search}%`, limit, offset]);
    res.json({ blogs: result.rows });
  } catch (err) {
    console.error('Error fetching blogs:', err.message);
    res.status(500).json({ error: 'Server error while fetching blogs' });
  }
};