const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM alat_musik ORDER BY id DESC');
    res.json({ status: 'success', message: 'Data retrieved successfully', data: rows });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM alat_musik WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ status: 'error', message: 'Data tidak ditemukan' });
    res.json({ status: 'success', message: 'Data retrieved successfully', data: rows[0] });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { nama_alat, daerah_asal, jenis_bunyi, bahan_pembuatan, status_kelangkaan } = req.body;
    const [result] = await db.query(
      'INSERT INTO alat_musik (nama_alat, daerah_asal, jenis_bunyi, bahan_pembuatan, status_kelangkaan) VALUES (?, ?, ?, ?, ?)',
      [nama_alat, daerah_asal, jenis_bunyi, bahan_pembuatan, status_kelangkaan]
    );
    const [rows] = await db.query('SELECT * FROM alat_musik WHERE id = ?', [result.insertId]);
    res.status(201).json({ status: 'success', message: 'Data created successfully', data: rows[0] });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { nama_alat, daerah_asal, jenis_bunyi, bahan_pembuatan, status_kelangkaan } = req.body;
    const [check] = await db.query('SELECT * FROM alat_musik WHERE id = ?', [req.params.id]);
    if (!check.length) return res.status(404).json({ status: 'error', message: 'Data tidak ditemukan' });
    await db.query(
      'UPDATE alat_musik SET nama_alat=?, daerah_asal=?, jenis_bunyi=?, bahan_pembuatan=?, status_kelangkaan=? WHERE id=?',
      [nama_alat, daerah_asal, jenis_bunyi, bahan_pembuatan, status_kelangkaan, req.params.id]
    );
    const [rows] = await db.query('SELECT * FROM alat_musik WHERE id = ?', [req.params.id]);
    res.json({ status: 'success', message: 'Data updated successfully', data: rows[0] });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const [check] = await db.query('SELECT * FROM alat_musik WHERE id = ?', [req.params.id]);
    if (!check.length) return res.status(404).json({ status: 'error', message: 'Data tidak ditemukan' });
    await db.query('DELETE FROM alat_musik WHERE id = ?', [req.params.id]);
    res.json({ status: 'success', message: 'Data deleted successfully' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

module.exports = router;