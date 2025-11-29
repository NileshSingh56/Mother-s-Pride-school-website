const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/faculty', require('./routes/faculty'));
app.use('/api/news', require('./routes/news'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/enrollments', require('./routes/enrollments'));

// Database connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/school_db';

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB Connected Successfully');
  console.log(`   Database: ${mongoURI.includes('mongodb.net') ? 'MongoDB Atlas' : 'Local MongoDB'}`);
})
.catch(err => {
  console.log('❌ MongoDB Connection Error:', err.message);
  console.log('\n📝 To fix this:');
  console.log('   1. Make sure MongoDB is running (if using local)');
  console.log('   2. Or use MongoDB Atlas (cloud) - see MONGODB_SETUP.md');
  console.log('   3. Check your MONGODB_URI in backend/.env file\n');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

