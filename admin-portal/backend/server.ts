import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  const oldSend = res.send;
  res.send = function (data) {
    console.log(`[${new Date().toISOString()}] Response Status: ${res.statusCode} - Data:`, typeof data === 'string' ? data.substring(0, 200) : '...');
    return oldSend.apply(res, arguments);
  };
  next();
});

// Database Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio';

mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected to', mongoURI))
  .catch(err => console.log('MongoDB Connection Error: ', err));

// Routes
app.use('/api', apiRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => console.log(`Admin Backend Server running on port ${PORT}`));
