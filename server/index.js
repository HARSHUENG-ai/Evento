const dotenv = require('dotenv');
dotenv.config(); // ← SABSE PEHLE

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');

connectDB();

const app = express();

app.use(cors({
  origin: [
    "https://evento-eosin-xi.vercel.app",
    "https://evento-i0mh1kyrb-harsh-singh-s-projects3.vercel.app"
  ],
  credentials: true
}))
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/payment', require('./routes/paymentRoutes'));

app.get('/', (req, res) => {
  res.send('Evento API Running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});