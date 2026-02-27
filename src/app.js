const express = require('express');
const userRoutes = require('./routes/user.routes');

const app = express();
const PORT = 3000;

// Middleware para aceitar JSON no corpo das requisições [cite: 71]
app.use(express.json());

// Prefixando as rotas de usuários com /users
app.use('/users', userRoutes);

// Iniciando o servidor na porta 3000 
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});