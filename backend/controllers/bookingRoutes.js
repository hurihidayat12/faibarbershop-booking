// BACKEND/controllers/bookingRoutes.js
const express = require('express');
const router = express.Router();
const { createBooking } = require('./bookingController');

router.post('/bookings', createBooking);

module.exports = router;
