const pool = require('../db/pool');

exports.getAllBooks = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        b.id,
        b.title,
        b.summary,
        a.full_name AS author_name,
        b.published_year
      FROM books b
      JOIN authors a ON b.author_id = a.id
      ORDER BY b.id;
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
};

exports.getBookById = async(req,res)=>{
  try{
    const{id} = req.params;

    const result = await pool.query(
      `
      SELECT
      b.id,
      b.title,
      b.summary,
      b.published_year,
      a.full_name AS author_name,
      a.id AS author_id
      from books b
      JOIN authors a ON b.author_id = a.id
      WHERE b.id = $1;
      `,
      [id]
    );

    // 🔴 book not found
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json(result.rows[0]);
  }
  catch(error){
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch book' });
  }
}

