# Gerenciador de Tarefas — MERN Stack

Aplicação web para gerenciamento de tarefas, desenvolvida utilizando a stack MERN.

## Integrantes

- Juan Carlos Ribeiro Vieira
- João Pedro de Melo Bezerra

## Tecnologias utilizadas

### Back-end
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcrypt
- CORS
- dotenv

### Front-end
- React
- Vite
- React Router
- JavaScript
- CSS

### Infraestrutura
- Docker
- Docker Compose
- Nginx

## Funcionalidades

- Cadastro de usuários.
- Login com autenticação JWT.
- Criptografia de senhas utilizando bcrypt.
- Criação, listagem, edição e exclusão de tarefas.
- Alteração de status (pendente ou concluída).
- Prioridades: baixa, média e alta.
- Categorias: pessoal, trabalho, estudos e outros.
- Busca por título e descrição.
- Filtros por status, prioridade e categoria.
- Separação das tarefas por usuário.

## Estrutura do projeto

```text
gerenciador-de-tarefas-mern/
├── backend/
│   ├── src/
│   │   ├── constants/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   └── routes/
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── constants/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── .env.example
├── docker-compose.yml
└── README.md
```

## Requisitos

Para executar com Docker:

- Docker Desktop (ou Docker Engine com Docker Compose).
- Git.

Para executar sem Docker:

- Node.js 20.19 ou superior.
- npm.
- Conta no MongoDB Atlas ou MongoDB instalado localmente.
- Git.

## Executando com Docker

Na raiz do projeto, crie o arquivo `.env`:

```bash
cp .env.example .env
```

Gere uma chave secreta e informe no campo `JWT_SECRET` do `.env`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Suba os containers:

```bash
docker compose up --build
```

Acesse:

- Aplicação: http://localhost:8080
- API: http://localhost:3000/api/health

Para parar:

```bash
docker compose down
```

Para parar e apagar também os dados do banco:

```bash
docker compose down -v
```

Observações:

- O MongoDB roda em um container próprio, com os dados em um volume.
- Para usar o MongoDB Atlas, defina `MONGODB_URI` no `.env` e libere o seu IP em Network Access no Atlas.
- O nginx do front encaminha as chamadas `/api` para o back-end.

## Instalação sem Docker

### 1. Back-end

Entre na pasta:

```bash
cd backend
npm install
```

Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

```env
MONGODB_URI=sua_string_de_conexao
JWT_SECRET=sua_chave_secreta
PORT=3000
FRONTEND_URL=http://localhost:5173
```

Inicie o servidor:

```bash
npm run dev
```

### 2. Front-end

Em outro terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

O arquivo `.env` deve conter:

```env
VITE_API_URL=http://localhost:3000/api
```

Inicie a aplicação:

```bash
npm run dev
```

Acesse:

http://localhost:5173

## Endpoints da API

| Método | Endpoint | Descrição |
|---|---|---|
| POST | /api/auth/register | Cadastro |
| POST | /api/auth/login | Login |
| GET | /api/tasks | Listar tarefas |
| POST | /api/tasks | Criar tarefa |
| PUT | /api/tasks/:id | Atualizar tarefa |
| DELETE | /api/tasks/:id | Excluir tarefa |
| GET | /api/health | Verificar API |

As rotas de tarefas exigem o header `Authorization: Bearer <token>`.

## Campos da tarefa

| Campo | Valores | Padrão |
|---|---|---|
| title | texto de até 100 caracteres (obrigatório) | — |
| description | texto de até 500 caracteres | vazio |
| status | pendente, concluída | pendente |
| priority | baixa, média, alta | média |
| category | pessoal, trabalho, estudos, outros | outros |

## Segurança

- Senhas armazenadas com hash bcrypt.
- Autenticação utilizando JWT.
- Rotas de tarefas protegidas.
- Validação dos dados recebidos.
- CORS configurado.
- Variáveis sensíveis armazenadas em arquivos .env, que não são versionados.
- Cada usuário acessa somente suas próprias tarefas.

## Banco de dados

O MongoDB armazena duas coleções principais:

- Users: informações dos usuários.
- Tasks: tarefas relacionadas aos usuários, com título, descrição, status, prioridade e categoria.

## Autores

Juan Carlos Ribeiro Vieira e João Pedro de Melo Bezerra.