const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error connecting to the database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initDb();
    }
});

function initDb() {
    db.serialize(() => {
        // Contacts Table
        db.run(`CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            petName TEXT,
            phone TEXT,
            service TEXT,
            message TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Appointments Table
        db.run(`CREATE TABLE IF NOT EXISTS appointments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            service TEXT,
            details TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Testimonials Table
        db.run(`CREATE TABLE IF NOT EXISTS testimonials (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            author TEXT,
            petInfo TEXT,
            content TEXT,
            rating INTEGER,
            tag TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, () => {
            // Seed some initial testimonials
            db.get(`SELECT COUNT(*) as count FROM testimonials`, (err, row) => {
                if (row && row.count === 0) {
                    db.run(`INSERT INTO testimonials (author, petInfo, content, rating, tag) VALUES 
                        ('Ana García', 'Mamá de "Max"', 'Excelente servicio, salvaron a mi perrito de una emergencia a las 2 AM. Todo el personal fue muy amable y el lugar siempre huele a limpio.', 5, 'Urgencias'),
                        ('Roberto Méndez', 'Papá de "Luna" y "Sol"', 'Llevo a mis dos gatos al servicio de spa y siempre regresan hermosos y muy tranquilos. Tienen un trato súper cariñoso con ellos.', 5, 'Estética'),
                        ('Carmen Ruiz', 'Mamá de "Rocky"', 'Las instalaciones son de primera. Me da mucha tranquilidad que te explican todo con mucha paciencia. Súper recomendados.', 5, 'Consulta')
                    `);
                }
            });
        });
    });
}

module.exports = db;
