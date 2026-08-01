const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.db', (err) => {

    if (err) {
        console.error(err.message);
    } else {
        console.log("Connected to SQLite");
    }

});

db.serialize(() => {

    db.run(`CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT,
        password TEXT
    )`);

    db.run("INSERT INTO users(username,password) VALUES('admin','admin123')");

});

module.exports = db;