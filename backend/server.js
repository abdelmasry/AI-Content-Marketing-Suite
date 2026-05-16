const fs = require('fs');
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

const generateRoutes = require('./routes/generate');
const imageRoutes = require('./routes/image');
const improveRoutes = require('./routes/improve');
const historyRoutes = require('./routes/history');

app.use('/api/generate', generateRoutes);
app.use('/api/image', imageRoutes);
app.use('/api/improve', improveRoutes);
app.use('/api/history', historyRoutes);

app.get('/health', (req, res) => {
  res.json({ success: true, message: 'API is healthy' });
});

const staticCandidates = [
  path.join(__dirname, 'public'),
  path.join(__dirname, '..', 'frontend', 'dist'),
];

const staticPath = staticCandidates.find((candidate) => fs.existsSync(path.join(candidate, 'index.html')));

if (staticPath) {
  console.log(`[info] Serving frontend assets from ${staticPath}`);
  app.use(express.static(staticPath));

  app.get('/', (req, res) => {
    res.sendFile(path.join(staticPath, 'index.html'));
  });

  app.get(/^\/(?!api(?:\/|$)|health$).*/, (req, res) => {
    res.sendFile(path.join(staticPath, 'index.html'));
  });
} else {
  console.warn(
    `[warn] Frontend build not found. Checked: ${staticCandidates.join(', ')}. Root URL will not serve the app.`
  );
}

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
