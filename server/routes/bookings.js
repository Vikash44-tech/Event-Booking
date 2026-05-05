const express = require('express');
const {
  addBooking,
  getMyBookings
} = require('../controllers/bookingController');

const router = express.Router();

const { protect } = require('../middleware/auth');

router.use(protect);

router.post('/', addBooking);
router.get('/mybookings', getMyBookings);

module.exports = router;
