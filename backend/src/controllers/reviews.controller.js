const pool = require('../db/pool');

exports.getReviewsByBook = async (req, res) => {
  try {
    const { bookId } = req.params;

    const result = await pool.query(
      `
      SELECT
        r.id,
        r.user_id,
        u.username,
        r.rating,
        r.note,
        r.is_spoiler,
        r.created_at
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.book_id = $1
      ORDER BY r.created_at DESC;
      `,
      [bookId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
};

exports.createReview = async (req, res) => {
  try {
    const user_id = req.user.id; // from token
    const {book_id, rating, note, is_spoiler } = req.body;

    // 🛑 Basic validation
    if (!book_id || !rating) {
      return res.status(400).json({
        error: 'book_id and rating are required'
      });
    }
    console.log("ReqUser", req.user);

    // 🔴 BUSINESS RULE: must have completed the book
    // const statusCheck = await pool.query(
    //   `
    //   SELECT status
    //   FROM user_books
    //   WHERE user_id = $1 AND book_id = $2;
    //   `,
    //   [user_id, book_id]
    // );

    // if (
    //   statusCheck.rows.length === 0 ||
    //   statusCheck.rows[0].status !== 'completed'
    // ) {
    //   return res.status(400).json({
    //     error: 'User must complete the book before reviewing'
    //   });
    // }



    // ✅ Ensure user_books entry exists and is completed
  await pool.query(
  `
  INSERT INTO user_books (user_id, book_id, status)
  VALUES ($1, $2, 'completed')
  ON CONFLICT (user_id, book_id)
  DO UPDATE SET status = 'completed';
  `,
  [user_id, book_id]
);


    // ✅ Insert review
    const result = await pool.query(
      `
      INSERT INTO reviews (user_id, book_id, rating, note, is_spoiler)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
      `,
      [user_id, book_id, rating, note || null, is_spoiler || false]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);

    // handle unique constraint (user can review once)
    if (error.code === '23505') {
      return res.status(400).json({
        error: 'User has already reviewed this book'
      });
    }

    res.status(500).json({ error: 'Failed to create review' });
  }
};

exports.updateReview = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { id } = req.params;
    const { rating, note } = req.body;

    if (!rating) {
      return res.status(400).json({ error: "Rating is required" });
    }

    const result = await pool.query(
      `
      UPDATE reviews
      SET rating = $1,
          note = $2,
          updated_at = NOW()
      WHERE id = $3 AND user_id = $4
      RETURNING *;
      `,
      [rating, note || null, id, user_id]
    );

    if (result.rows.length === 0) {
      return res.status(403).json({
        error: "Not allowed to update this review"
      });
    }

    res.json(result.rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update review" });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM reviews
      WHERE id = $1 AND user_id = $2
      RETURNING *;
      `,
      [id, user_id]
    );

    if (result.rows.length === 0) {
      return res.status(403).json({
        error: "Not allowed to delete this review"
      });
    }

    res.json({ message: "Review deleted successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete review" });
  }
};