# API de Gerenciamento de Usuários
Consiste em uma API REST monolítica para CRUD de usuários. A aplicação permite o gerenciamento de usuários com persistência em banco de dados local, seguindo as melhores práticas de códigos de status HTTP e tratamento de erros.

## Tecnologias Utilizadas
- Node.js 
- Express 
- SQLite3 
- Thunder Client

## Arquitetura do Sistema
A aplicação foi estruturada seguindo o padrão de camadas exigido:
- Routes: Definição dos endpoints e direcionamento das requisições.
- Controllers: Processamento das requisições HTTP e retorno de status codes.
- Services: Contém a lógica de negócio e as consultas SQL puras.
- Database: Configuração da conexão e criação automática da tabela.

## Como Executar o Projeto (siga passo a passo para uma execução 100%)
- Pré-requisitos
    -   Node.js instalado.

1. Clone o repositório e acesse a pasta do projeto ("cd api-usuarios")
2. No terminal, execute "npm install" para instalar as dependências.
3. Inicie o servidor com o comando: "node src/app.js"

## Endpoints
Método, Endpoint,   Descrição,                             Status Esperado
POST,   /users,     Cria um novo usuário.,                 201 
GET,    /users,     Lista todos os usuários cadastrados.,  200 
GET,    /users/:id, Busca um usuário específico pelo ID.,  200 / 404 
PUT,    /users/:id, Atualiza nome e status do usuário.,    200 
DELETE, /users/:id, Inativa o usuário (Soft Delete).,      200 

## Modelagem de Dados
O banco de dados SQLite database.sqlite contém a tabela usuarios com a seguinte estrutura:
- id: Chave primária autoincrement.
- nome: Texto não nulo.
- email: Texto único e obrigatório.
- status: 'ativo' ou 'inativo' (Padrão: 'ativo').
- created_at: Data de criação automática.