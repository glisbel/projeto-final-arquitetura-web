Projeto Final – Arquitetura Web
Sistema Full Stack – API REST + React SPA

Este projeto consiste em uma aplicação Full Stack, desenvolvida como trabalho final da disciplina de Arquitetura Web.  
O sistema foi refatorado a partir de projeto anterior pedido em aula, adotando uma arquitetura moderna com backend desacoplado (API REST) e frontend como SPA em React.

Arquitetura do Sistema

- **Backend**:
  - Node.js + Express + MongoDB  
  - Arquitetura MVC adaptada para API
  - Controllers com regras de negócio
  - Models com Mongoose
  - Respostas em JSON

- **Frontend**:
  - React  
  - Single Page Application (SPA)
  - React Router
  - Comunicação via Axios

**Segurança**
- Hash de senha com **bcrypt**
- Autenticação com **JWT**
- Controle de acesso por nível:
  - `admin`
  - `user`

**Estrutura do Repositório**
/server → Backend (API)
/client → Frontend (React)
/README.md

**Como rodar o projeto localmente**

🔹 Pré-requisitos
- Node.js (versão 18 ou superior)
- MongoDB (local ou MongoDB Atlas)
- Git

🔹 Backend
bash
cd server
npm install
node server.js

🔹Variáveis de ambiente
Crie um arquivo .env dentro da pasta server com o seguinte conteúdo:
MONGO_URI=mongodb://localhost:27017/secomp_final
JWT_SECRET=chave_secreta

- O backend será iniciado em:
http://localhost:3000

- Frontend
cd client
npm install
npm run dev

- O frontend será iniciado em:
http://localhost:5173


