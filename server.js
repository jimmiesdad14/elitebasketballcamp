const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const admin = require('firebase-admin');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

admin.initializeApp({
  credential: admin.credential.cert(process.env.FIREBASE_CREDENTIALS),
});

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected to basketball_camp'))
  .catch((err) => console.error('MongoDB connection error:', err));

const verifyToken = require('./middleware/auth');
app.get('/', (req, res) => res.send('Basketball Camp API'));
app.use('/api', verifyToken, require('./routes/players'));
app.use('/api', verifyToken, require('./routes/attendance'));
app.use('/api', verifyToken, require('./routes/registration'));
app.use('/api', verifyToken, require('./routes/metrics'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
