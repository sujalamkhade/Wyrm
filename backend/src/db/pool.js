//this file is used for database connection logic...
// pool.js creates one shared connection pool for whole app 
// so anywhere in app we can simply doo const pool = require('../db/pool');


const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});


module.exports = pool;