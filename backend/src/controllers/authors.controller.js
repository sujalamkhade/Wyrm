const pool = require('../db/pool');

exports.getAllAuthors = async (req, res) => {
    try{ 
        const result = await pool.query(
            `    
            SELECT
            id,
            full_name,
            bio,
            created_at
            FROM authors
            ORDER BY full_name;
            `
        )
        res.json(result.rows);
    }
    catch(error){
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch authors' });
    };

};

exports.getAuthorById = async(req,res)=>{
    const { id } = req.params;
    try{
        const result = await pool.query(
            `
            SELECT
            id,
            full_name,
            bio,
            created_at
            FROM authors
            WHERE id = $1;
            `,
            [id]
        );
        if(result.rows.length === 0){
            return res.status(404).json({ error: 'Author not found' });
        }
        res.json(result.rows[0]);
    }
    catch(error){
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch author' });
    }
};


exports.getBooksByAuthor = async (req, res) => {
    const { id } = req.params;

    try{
        const result = await pool.query(
            `
            SELECT *
            FROM books
            WHERE author_id = $1;
            `,
            [id]
        );
        if(result.rows.length === 0){
            return res.status(404).json({ error: 'No books found for this author' });          
        }
        res.json(result.rows)
    }
    catch(error){
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch books by author' });
    }
};