// BACKEND/controllers/bookingController.js

// Simpan sementara in-memory supaya mudah debug. Nanti ganti ke DB.
global.bookings = global.bookings || [];

exports.createBooking = async (req, res) => {
  try {
    const b = req.body || {};

    // Normalisasi: terima name/phone/email atau customer_*
    const name  = b.name  ?? b.customer_name;
    const phone = b.phone ?? b.customer_phone;
    const email = b.email ?? b.customer_email ?? '';

    const booking = {
      branch:  b.branch,
      barber:  b.barber,
      service: b.service,
      date:    b.date, // YYYY-MM-DD
      time:    b.time, // HH:mm
      name, phone, email
    };

    // Validasi + sebut field yang kurang
    const required = ['branch','barber','service','date','time','name','phone'];
    const missing  = required.filter(k => !booking[k] || String(booking[k]).trim()==='');
    if (missing.length) {
      return res.status(400).json({ error: `Semua field wajib diisi. Kurang: ${missing.join(', ')}` });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(booking.date) || !/^\d{2}:\d{2}$/.test(booking.time)) {
      return res.status(400).json({ error: 'Format tanggal/jam tidak valid (YYYY-MM-DD & HH:mm).' });
    }

    // Simpan (sementara in-memory)
    const record = { id: Date.now(), ...booking, status: 'baru', notes: b.notes || '' };
    global.bookings.push(record);

    return res.status(201).json({ message: 'Booking tersimpan', id: record.id, booking: record });
  } catch (err) {
    console.error('createBooking error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};
