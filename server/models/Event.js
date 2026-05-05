const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  date: {
    type: Date,
    required: [true, 'Please add a date']
  },
  venue: {
    type: String,
    required: [true, 'Please add a venue']
  },
  time: {
    type: String,
    required: [true, 'Please add a time']
  },
  rating: {
    type: Number,
    default: 4.5
  },
  whatToExpect: {
    type: [String],
    default: ['Networking', 'Expert Speakers', 'Interactive Sessions']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['Technology', 'Music', 'Sports', 'Art', 'Business', 'Academic', 'Social']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    default: 0
  },
  capacity: {
    type: Number,
    required: [true, 'Please add capacity']
  },
  image: {
    type: String,
    default: 'no-image.jpg'
  },
  organizer: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Event', EventSchema);
