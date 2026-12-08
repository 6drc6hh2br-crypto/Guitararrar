require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/status', (req, res) => {
    res.json({
        status: 'online',
        project: 'GuitarRU'
    });
});

app.listen(PORT, () => {
    console.log(`GuitarRU запущен: http://localhost:${PORT}`);
});

