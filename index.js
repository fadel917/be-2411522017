const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./db');
const alatMusikRoutes = require('./routes/alat_musik');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// GET /health
app.get('/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({
      status: 'success',
      message: 'Backend is running',
      database: 'connected',
      student: {
        name: 'Fadel A Rahman',
        nim: '2411522017'
      }
    });
  } catch (err) {
    res.json({
      status: 'error',
      message: 'Backend is running, but database is not connected',
      database: 'disconnected',
      student: {
        name: 'Nama Lengkap Kamu',
        nim: '2411522017'
      }
    });
  }
});

// GET /schema
app.get('/schema', (req, res) => {
  res.json({
    student: {
      name: 'Fadel A Rahman',
      nim: '2411522017'
    },
    resource: {
      name: 'alat_musik',
      label: 'Inventaris Alat Musik Tradisional',
      description: 'Aplikasi untuk mengelola inventaris alat musik tradisional Nusantara'
    },
    fields: [
      { name: 'nama_alat', label: 'Nama Alat', type: 'text', required: true, showInTable: true },
      { name: 'daerah_asal', label: 'Daerah Asal', type: 'text', required: true, showInTable: true },
      { name: 'jenis_bunyi', label: 'Jenis Bunyi', type: 'text', required: true, showInTable: true },
      { name: 'bahan_pembuatan', label: 'Bahan Pembuatan', type: 'text', required: false, showInTable: false },
      { name: 'status_kelangkaan', label: 'Status Kelangkaan', type: 'text', required: false, showInTable: true }
    ],
    endpoints: {
      list: '/alat_musik',
      detail: '/alat_musik/{id}',
      create: '/alat_musik',
      update: '/alat_musik/{id}',
      delete: '/alat_musik/{id}'
    }
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({ status: 'success', message: 'Backend TB Cloud Computing 2026' });
});

// Routes
app.use('/alat_musik', alatMusikRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});