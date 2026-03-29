const pool = require('../db/pool');
const bcrypt = require('bcrypt');

//GET
exports.getUsersLibrary = async (req, res) => {
    try{
       const{id} = req.params;

       const result = await pool.query(
        `
        SELECT 
        b.id,
        b.title,
        a.full_name AS author_name,
        ub.status,
        b.published_year
        FROM user_books ub
        JOIN books b ON ub.book_id = b.id
        JOIN authors a ON b.author_id = a.id
        WHERE ub.user_id = $1;
        `,
        [id]
       )
       res.json(result.rows)
    }
    catch(error){
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
}


//POST
exports.createUser = async (req,res)=>{
    try{
        const{username,email,password,full_name,bio}
        = req.body;

        // 🛑 Basic validation
        if(!username || !email || !password){
            return res.status(400).json(
                {
                    error: "Username, email and password are required"
                }
            );
        }

        //Hash Password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const result = await pool.query(
            `
            INSERT INTO users (username, email, password, full_name, bio)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *;
            `,
            [username, email, hashedPassword, full_name|| null, bio|| null]
        );
        console.log(res)
        res.json(result.rows[0]);
    }
    catch(error){
        console.log(error);

        if(error.code == '23505'){
            return res.status(400).json(
                {
                    error: "Username or email already exists"
                }
            );
        }

        res.status(500).json({ error: 'Failed to create user' });
    }
}

exports.getUserData= async(req,res)=>{
    try{
        const user_id = req.user.id;

        const result = await pool.query(
            `
            SELECT
            u.id,
            u.full_name,
            u.username,
            u.email,
            u.bio,
            u.favorite_book_id,
            u.favorite_author_id,
            u.created_at
            FROM users u
            WHERE id = $1;
            `,
            [user_id]
        );


        if(result.rows.length === 0) {
            return res.status(404).json({
                error: 'User not found'
            });
        }
        res.json(result.rows[0]);
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            error: 'Failed to fetch user data'
        });
    } 
}

exports.editUserData = async(req,res)=>{
    try{
        const user_id = req.user.id;

        const{
            full_name,
            username,
            bio,
            favorite_book_id,
            favorite_author_id
        } = req.body;

        const result = await pool.query(
            `
            UPDATE users
            SET
            full_name = COALESCE($1, full_name),
            username = COALESCE($2, username),
            bio= COALESCE($3, bio),
            favorite_book_id = COALESCE($4, favorite_book_id),
            favorite_author_id = COALESCE($5, favorite_author_id)
            WHERE id = $6
            RETURNING id,full_name, username, email, bio, favorite_book_id, favorite_author_id;
            `,
            [full_name,username,bio,favorite_book_id,favorite_author_id,user_id]
        );
        res.json(result.rows[0]);
    }
    catch(error){
        console.error(error);
        //unique username error
        if(error.code === '23505'){
            return res.status(400).json({
                error:'Username already taken'
            });
        }
        res.status(500).json({
            error: 'Failed to update user data'
        });
    }
}

