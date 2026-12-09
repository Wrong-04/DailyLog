const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const connectDB = require('./config/db');
const apiRouter = require('./routes/api');

require('./models/User');
require('./models/Diary');
require('./models/Comment');

connectDB();

const app = express();

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ success: true, message: 'DailyLog API is running' });
});

if (typeof apiRouter === 'function') {
  app.use('/api', apiRouter);
}

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  const statusCode = err.statusCode || err.status || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 9999;
app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
});
