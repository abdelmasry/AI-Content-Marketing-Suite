const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const envPath = path.join(__dirname, '.env');
dotenv.config({ path: envPath });

if (!(process.env.HUGGINGFACE_API_KEY || process.env.HF_TOKEN || '').trim()) {
  console.warn(
    `[warn] HUGGINGFACE_API_KEY is empty in ${envPath} — image generation will fail until you save a token.`
  );
}

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Import Routes
const generateRoutes = require('./routes/generate');
const imageRoutes = require('./routes/image');
const improveRoutes = require('./routes/improve');
const historyRoutes = require('./routes/history');

// API Endpoints
app.use('/api/generate', generateRoutes);
app.use('/api/image', imageRoutes);
app.use('/api/improve', improveRoutes);
app.use('/api/history', historyRoutes);

// Basic Health Check
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'API is healthy' });
});

// Serve frontend static assets if built
const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Error Handler Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: err.message
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
