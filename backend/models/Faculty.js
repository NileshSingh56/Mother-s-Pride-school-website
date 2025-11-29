const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  designation: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String
  },
  bio: {
    type: String
  },
  image: {
    type: String
  },
  qualifications: [{
    type: String
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Faculty', facultySchema);

