// BACKEND/routes/admin.js
const express = require('express');
const router = express.Router();

// List semua booking
router.get('/bookings', (req, res) => {
  res.json(global.bookings || []);
});

// Update status
router.put('/bookings/:id', (req, res) => {
  const id = String(req.params.id);
  const { status } = req.body || {};
  const allowed = ['baru','dikonfirmasi','selesai','batal'];
  if (!allowed.includes(status)) return res.status(400).json({ error: 'Status tidak valid' });

  const list = global.bookings || [];
  const idx = list.findIndex(b => String(b.id) === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  list[idx].status = status;
  res.json({ message: 'Status diupdate', booking: list[idx] });
});

// Hapus booking
router.delete('/bookings/:id', (req, res) => {
  const id = String(req.params.id);
  const list = global.bookings || [];
  const before = list.length;
  global.bookings = list.filter(b => String(b.id) !== id);
  if (global.bookings.length === before) return res.status(404).json({ error: 'Not found' });
  res.json({ message: 'Booking dihapus' });
});

module.exports = router;
