const pool = require('../db/pool');

exports.upsertUserBookStatus = async (req, res) => {
  try {
    const { user_id, book_id, status } = req.body;

    // validation
    if (!user_id || !book_id || !status) {
      return res.status(400).json({
        error: 'user_id, book_id and status are required'
      });
    }

    // allowed status
    const allowed = ['want_to_read', 'reading', 'completed'];
    if (!allowed.includes(status)) {
      return res.status(400).json({
        error: `Status must be one of ${allowed.join(', ')}`
      });
    }

    // UPSERT
    const result = await pool.query(
      `
      INSERT INTO user_books (user_id, book_id, status)
      VALUES ($1, $2, $3)
      ON CONFLICT (user_id, book_id)
      DO UPDATE SET
        status = EXCLUDED.status,
        updated_at = NOW()
      RETURNING *;
      `,
      [user_id, book_id, status]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update user book status' });
  }
};