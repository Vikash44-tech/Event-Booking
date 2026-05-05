const Booking = require('../models/Booking');
const Event = require('../models/Event');

// @desc    Add booking
// @route   POST /api/bookings
// @access  Private
exports.addBooking = async (req, res) => {
  try {
    req.body.user = req.user.id;

    const event = await Event.findById(req.body.event);

    if (!event) {
      return res.status(404).json({ success: false, message: 'No event with that ID' });
    }

    const booking = await Booking.create(req.body);
    
    // Populate event details before sending response
    const populatedBooking = await Booking.findById(booking._id).populate({
      path: 'event',
      select: 'title date venue image'
    });

    res.status(201).json({
      success: true,
      data: populatedBooking
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate({
      path: 'event',
      select: 'title date venue image'
    });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
