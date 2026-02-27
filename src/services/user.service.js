const db = require('../database/db');

class UserService {
    // POST /users - Criar usuário [cite: 14, 15]
    async create(nome, email) {
        return new Promise((resolve, reject) => {
            const sql = `INSERT INTO usuarios (nome, email) VALUES (?, ?)`;
            db.run(sql, [nome, email], function (err) {
                if (err) reject(err);
                else resolve({ id: this.lastID, nome, email, status: 'ativo' });
            });
        });
    }

    // GET /users - Listar todos [cite: 16, 17]
    async findAll() {
        return new Promise((resolve, reject) => {
            const sql = `SELECT * FROM usuarios`;
            db.all(sql, [], (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }

    // GET /users/:id - Buscar por ID [cite: 18, 19]
    async findById(id) {
        return new Promise((resolve, reject) => {
            const sql = `SELECT * FROM usuarios WHERE id = ?`;
            db.get(sql, [id], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    // PUT /users/:id - Atualizar nome e status [cite: 20, 21]
    async update(id, nome, status) {
        return new Promise((resolve, reject) => {
            const sql = `UPDATE usuarios SET nome = ?, status = ? WHERE id = ?`;
            db.run(sql, [nome, status, id], function (err) {
                if (err) reject(err);
                else resolve({ id, nome, status });
            });
        });
    }

    // DELETE /users/:id - Soft Delete (Inativar) [cite: 22, 23]
    async delete(id) {
        return new Promise((resolve, reject) => {
            const sql = `UPDATE usuarios SET status = 'inativo' WHERE id = ?`;
            db.run(sql, [id], function (err) {
                if (err) reject(err);
                else resolve({ message: "Usuário desativado com sucesso" });
            });
        });
    }
}

module.exports = new UserService();