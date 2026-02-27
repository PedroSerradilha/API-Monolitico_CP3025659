const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Cria a conexão com o banco local [cite: 25, 55]
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    // Cria a tabela conforme a modelagem do PDF [cite: 27, 30]
    db.run(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            status TEXT NOT NULL DEFAULT 'ativo',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
});

module.exports = db;