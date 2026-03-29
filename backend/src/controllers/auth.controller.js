const pool = require('../db/pool');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🛑 validation
    if (!email || !password) {
      return res.status(400).json({
        error: 'email and password are required'
      });
    }

    // 🔍 find user
    const result = await pool.query(
      `SELECT id, username, email, password FROM users WHERE email = $1`,
      [email]
    );

    const user = result.rows[0];

    // 🚨 user not found
    if (!user) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    // 🔐 compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    // ✅ success
    //generate token
    const token = jwt.sign(
        {userId : user.id},
        process.env.JWT_SECRET,
        {expiresIn : '7d'}
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Login failed' });
  }
}; 