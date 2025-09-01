const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // atau password MySQL kamu
  database: 'fai_barbershop' // pastikan sama dengan nama database kamu
});

db.connect((err) => {
  if (err) {
    console.error('❌ Gagal koneksi ke database:', err.message);
    return;
  }
  console.log('✅ Terkoneksi ke database MySQL');
});

module.exports = db;
