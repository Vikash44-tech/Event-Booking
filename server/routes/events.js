const express = require('express');
const {
  getEvents,
  getEvent,
  createEvent
} = require('../controllers/eventController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router
  .route('/')
  .get(getEvents)
  .post(protect, authorize('admin'), createEvent);

router
  .route('/:id')
  .get(getEvent);

module.exports = router;
