

// --- REQUIRE ---
const express = require('express');
const cors = require('cors');
const pool = require('./db');
const upload = require('./upload');
const path = require('path');
const history = require('./history');

// --- APP INIT ---
const app = express();
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// --- DB INIT ---
history.createHistoryTable();

// --- ROUTES ---
// History
app.post('/history', async (req, res) => {
  const { payment, bills, total } = req.body;
  if (!payment || !bills || !total) {
    return res.status(400).json({ message: 'payment, bills, total wajib diisi' });
  }
  try {
    await history.insertHistory({ payment, bills, total });
    res.status(201).json({ message: 'History saved' });
  } catch (err) {
    res.status(500).json({ message: 'Gagal simpan history', error: err.message });
  }
});
app.get('/history', async (req, res) => {
  try {
    const data = await history.getHistory();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Gagal ambil history', error: err.message });
  }
});

// Menu
app.get('/menu', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM menu');
    // Kelompokkan berdasarkan kategori
    const grouped = { MainCourse: [], Appetizer: [], Drink: [] };
    result.rows.forEach(item => {
      const kategori = (item.kategori || '').toLowerCase();
      if (kategori === 'main course' || kategori === 'maincourse') grouped.MainCourse.push(item);
      else if (kategori === 'appetizer') grouped.Appetizer.push(item);
      else if (kategori === 'drink') grouped.Drink.push(item);
    });
    res.json(grouped);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil data menu', error: err.message });
  }
});
app.patch('/menu/:id/availability', async (req, res) => {
  const { id } = req.params;
  const { available } = req.body;
  if (typeof available !== 'boolean') {
    return res.status(400).json({ message: 'available harus boolean' });
  }
  try {
    await pool.query('UPDATE menu SET available = $1 WHERE id = $2', [available, id]);
    res.json({ message: 'Ketersediaan menu diupdate' });
  } catch (err) {
    res.status(500).json({ message: 'Gagal update ketersediaan', error: err.message });
  }
});
app.post('/menu', upload.single('gambar'), async (req, res) => {
  let { nama, harga, kategori, desc } = req.body;
  if (desc === undefined || desc === null) desc = '';
  let path_gambar = null;
  if (req.file) {
    path_gambar = path.join('uploads', req.file.filename);
  }
  if (!nama || !harga || !kategori) {
    return res.status(400).json({ message: 'Field nama, harga, dan kategori wajib diisi.' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO menu (nama, harga, kategori, path_gambar, deskripsi) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [nama, harga, kategori, path_gambar, desc]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Gagal menambah menu', error: err.message });
  }
});

// Static
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Root
app.get('/', (req, res) => {
  res.send('Express backend is running!');
});

// --- LISTEN ---
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
