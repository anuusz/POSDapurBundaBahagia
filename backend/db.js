const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres', // ganti jika user anda berbeda
  host: 'localhost',
  database: 'dapur',
  password: 'postgres', // ganti jika password anda berbeda
  port: 5432, // default port PostgreSQL
});

module.exports = pool;
