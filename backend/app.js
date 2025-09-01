// BACKEND/app.js
const express = require('express');
const cors = require('cors');

const bookingRoutes = require('./controllers/bookingRoutes'); // ← lihat file di bawah
const adminRoutes   = require('./routes/admin');              // opsional

const app = express();
app.use(cors());
app.use(express.json()); // ← WAJIB supaya req.body terbaca

// Health check
app.get('/api/health', (_, res) => res.send('ok'));

// Public / customer routes
app.use('/api', bookingRoutes);

// Admin routes (opsional)
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
