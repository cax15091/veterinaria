const express = require('express');
const cors = require('cors');
const db = require('./database');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3005;

app.use(cors());
app.use(express.json());

// API Endpoints

// Get testimonials
app.get('/api/testimonials', (req, res) => {
    db.all(`SELECT * FROM testimonials ORDER BY id DESC`, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ data: rows });
    });
});

// Submit contact form
app.post('/api/contact', (req, res) => {
    const { name, petName, phone, service, message } = req.body;
    if (!name || !phone) {
        return res.status(400).json({ error: 'Name and phone are required' });
    }
    
    db.run(
        `INSERT INTO contacts (name, petName, phone, service, message) VALUES (?, ?, ?, ?, ?)`,
        [name, petName, phone, service, message],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ message: 'Contact message saved', id: this.lastID });
        }
    );
});

// Submit an appointment request (simple version)
app.post('/api/appointments', (req, res) => {
    const { service, details } = req.body;
    db.run(
        `INSERT INTO appointments (service, details) VALUES (?, ?)`,
        [service, details],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ message: 'Appointment requested', id: this.lastID });
        }
    );
});

// Serve frontend files locally (assuming they are in ../frontend)
app.use(express.static(path.join(__dirname, '../frontend')));

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

module.exports = app;
