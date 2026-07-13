const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/data', (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'data.json'), 'utf8'));
    res.json(data);
  } catch (err) {
    console.error('Error reading data.json:', err);
    res.status(500).json({ error: 'Failed to read data' });
  }
});

app.listen(3000, '0.0.0.0', () => console.log('Server running on port 3000'));
