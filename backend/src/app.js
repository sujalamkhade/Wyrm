const express = require('express');
const cors = require('cors');
const pool = require('./db/pool');
const booksRoutes = require('./routes/books.routes');
const usersRoutes = require('./routes/users.routes');
const reviewsRoutes = require('./routes/reviews.routes');
const authorsRoutes = require('./routes/authors.routes');
const userBooksRoutes = require('./routes/userBooks.routes');
const authRoutes = require('./routes/auth.routes');
const app = express();

//middleware 
app.use(express.json());
app.use(cors({
  origin:'http://localhost:5173' // frontend url
}));
app.use('/books', booksRoutes);
app.use('/users', usersRoutes);
app.use('/reviews',reviewsRoutes);
app.use('/authors', authorsRoutes);
app.use('/user-books', userBooksRoutes);
// app.use('/users', usersRoutes);
app.use('/auth', authRoutes);


const { errorHandler } = require('./middleware/error.middleware');
app.use(errorHandler); 
//Error Middleware must be last


//routes

//health route
app.get('/health', (req,res)=>{
    res.json({
        status : 'kindaa ok'
    });
})

// app.get('/', (req,res)=>{
//     res.json({
//         status : 'this is home page man!!! visit /health'
//     });
// })

app.get('/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB connection failed' });
  }
});



module.exports = app;