const pool = require('./db');

async function createHistoryTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS history (
      id SERIAL PRIMARY KEY,
      date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      payment VARCHAR(32),
      bills JSONB,
      total NUMERIC
    )
  `);
}

async function insertHistory({ payment, bills, total }) {
  await pool.query(
    'INSERT INTO history (payment, bills, total) VALUES ($1, $2, $3)',
    [payment, JSON.stringify(bills), total]
  );
}

async function getHistory() {
  const result = await pool.query('SELECT * FROM history ORDER BY date DESC');
  return result.rows;
}

module.exports = { createHistoryTable, insertHistory, getHistory };
