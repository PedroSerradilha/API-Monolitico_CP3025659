const userService = require('../services/user.service');

class UserController {
    // POST /users
    async create(req, res) {
        try {
            const { nome, email } = req.body;
            if (!nome || !email) {
                return res.status(400).json({ error: "Nome e email são obrigatórios" });
            }
            const newUser = await userService.create(nome, email);
            res.status(201).json(newUser); // 201 para criação com sucesso
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // GET /users
    async findAll(req, res) {
        try {
            const users = await userService.findAll();
            res.status(200).json(users);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // GET /users/:id
    async findById(req, res) {
        try {
            const user = await userService.findById(req.params.id);
            if (!user) {
                return res.status(404).json({ error: "Usuário não encontrado" });
            }
            res.status(200).json(user);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // PUT /users/:id
    async update(req, res) {
        try {
            const { nome, status } = req.body;
            const user = await userService.update(req.params.id, nome, status);
            res.status(200).json(user);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // DELETE /users/:id
    async delete(req, res) {
        try {
            const result = await userService.delete(req.params.id);
            res.status(200).json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = new UserController();