# Projeto Back-end – Geração Tech 4.0

## 1. Sobre o projeto

Este projeto foi desenvolvido como parte da atividade final do curso Geração Tech 4.0, com o objetivo de aplicar os conhecimentos de desenvolvimento back-end utilizando Node.js, Express e banco de dados MySQL.

## 2. Tecnologias utilizadas

- Node.js
- Express
- MySQL
- Sequelize
- Dotenv
- Nodemon
- Bcrypt
- JSON Web Token (JWT)

## 3. Funcionalidades implementadas

### Gerenciamento de usuários

- Cadastro de usuários.
- Consulta de usuário por ID.
- Atualização de dados do usuário.
- Exclusão de usuário.
- Verificação de e-mail já cadastrado.
- Validação dos campos obrigatórios.
- Confirmação de senha no cadastro e na alteração de senha.
- Criptografia de senhas utilizando Bcrypt.

### Banco de dados

- Configuração da conexão com MySQL.
- Utilização do Sequelize para modelagem e comunicação com o banco.
- Criação e sincronização da tabela de usuários.

### Autenticação

Login de usuários com validação de e-mail e senha.

Geração de tokens JWT.

Proteção de rotas por autenticação.

Validação do token de acesso por middleware

## 4. Organização do projeto

- `src/config`: configurações do banco de dados.
- `src/models`: modelos das tabelas.
- `src/controllers`: funções responsáveis pelas operações.
- `src/routes`: rotas da aplicação.
- `src/services`: serviços auxiliares.
- `src/migrations`: arquivos de migração do banco de dados.
- `src/middlewares`: pasta destinada aos middlewares.
- `tests`: pasta destinada aos testes.

## 5. Como executar o projeto

1. Instalar as dependências:

   `npm install`

2. Criar um arquivo `.env` na raiz do projeto e configurar as variáveis de ambiente do servidor e do banco de dados.

3. Iniciar o servidor:

   `npm run dev`

## 6. Observações

O projeto implementa operações CRUD de usuários, autenticação com JWT, proteção de rotas e conexão com banco de dados MySQL.

As funcionalidades foram testadas manualmente utilizando o Postman.

Funcionalidades adicionais, como gerenciamento de categorias e produtos, testes automatizados e documentação Swagger, não foram implementadas nesta versão.

O desenvolvimento foi realizado como parte do processo de aprendizagem prática do curso Geração Tech 4.0.