const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// Rota para criar usuário [cite: 14]
router.post('/', userController.create);

// Rota para listar todos os usuários [cite: 16]
router.get('/', userController.findAll);

// Rota para buscar um usuário específico [cite: 18]
router.get('/:id', userController.findById);

// Rota para atualizar usuário [cite: 20]
router.put('/:id', userController.update);

// Rota para desativar usuário (Soft Delete) [cite: 22]
router.delete('/:id', userController.delete);

module.exports = router;