# Gerenciador de Tarefas — MERN Stack
# TaskFlow — Gerenciador de Tarefas MERN

Aplicação web de gerenciamento de tarefas com autenticação de usuários, desenvolvida como trabalho final da disciplina de Desenvolvimento Web, utilizando a stack MERN (MongoDB, Express, React e Node.js).

O sistema permite que usuários criem suas próprias contas, realizem login e gerenciem suas tarefas por meio de uma interface web integrada a uma API REST.

Cada usuário possui acesso exclusivamente às suas próprias tarefas, com funcionalidades de criação, consulta, edição, alteração de status, pesquisa, filtragem e exclusão.

## Integrantes

- Juan Carlos Ribeiro Vieira
- João Pedro de Melo Bezerra

## Tecnologias utilizadas

### Back-end

| Tecnologia | Versão declarada | Finalidade |
|---|---|---|
| Node.js | 20.19 ou superior | Ambiente de execução |
| Express | ^5.2.1 | Construção da API REST |
| Mongoose | ^9.10.0 | Modelagem e validação dos dados |
| MongoDB | 7.6.0 (driver declarado) | Integração com o banco de dados |
| bcrypt | ^6.0.0 | Hash das senhas |
| jsonwebtoken | ^9.0.3 | Autenticação com JWT |
| cors | ^2.8.6 | Controle de acesso entre origens |
| dotenv | ^17.4.2 | Gerenciamento de variáveis de ambiente |

### Front-end

| Tecnologia | Versão declarada | Finalidade |
|---|---|---|
| React | ^19.2.8 | Construção da interface |
| React DOM | ^19.2.8 | Renderização da aplicação |
| React Router DOM | ^7.18.3 | Navegação entre telas |
| Vite | ^8.3.0 | Servidor de desenvolvimento e build |
| @vitejs/plugin-react | ^6.1.1 | Integração do React com Vite |
| JavaScript | ES Modules | Linguagem de desenvolvimento |
| CSS | — | Estilização da interface |

As versões apresentadas correspondem às dependências declaradas nos arquivos `package.json`.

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
### Autenticação de usuários

- Cadastro de novos usuários com nome, email e senha.
- Validação dos campos obrigatórios.
- Verificação do formato do email.
- Verificação de senha com tamanho entre 6 e 128 caracteres no cadastro.
- Prevenção de cadastro de emails duplicados.
- Armazenamento de senhas utilizando hash bcrypt.
- Login com verificação das credenciais.
- Geração de token JWT após autenticação.
- Armazenamento do token e dos dados do usuário no `localStorage`.
- Proteção da tela de gerenciamento de tarefas.
- Encerramento da sessão por meio da opção de sair.

### Gerenciamento de tarefas

- Criação de tarefas.
- Listagem das tarefas cadastradas pelo usuário autenticado.
- Edição de tarefas existentes.
- Exclusão de tarefas com confirmação.
- Alteração do status entre pendente e concluída.
- Reabertura de tarefas concluídas.
- Pesquisa de tarefas pelo título e pela descrição.
- Filtragem por todas, pendentes ou concluídas.
- Exibição da quantidade total de tarefas, pendentes e concluídas.
- Exibição de mensagem quando não existem tarefas correspondentes à pesquisa ou ao filtro.

### Organização e interface

- Interface desenvolvida com React.
- Navegação entre telas com React Router DOM.
- Componentes reutilizáveis para apresentação e edição de tarefas.
- Atualização da listagem após operações de criação, edição e exclusão.
- Comunicação com o back-end por meio de requisições HTTP utilizando Fetch API.

## Estrutura de pastas

A estrutura abaixo representa os diretórios e arquivos presentes no repositório, desconsiderando `node_modules`, arquivos gerados durante a execução e diretórios internos do Git.

```text
gerenciador-de-tarefas-mern/
│
├── .postman/
│   └── resources.yaml
│
├── backend/
│   ├── src/
│   │   ├── constants/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── taskController.js
│   │   │
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorMiddleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── Task.js
│   │   │   └── User.js
│   │   │
│   │   └── routes/
│   │       ├── authRoutes.js
│   │       └── taskRoutes.js
│   │
│   ├── .env.example
│   ├── Dockerfile
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── constants/
│   │   ├── pages/
│   │   │   ├── Cadastro.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskForm.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│   │
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   └── vite.config.js
│
├── postman/
│   └── globals/
│       └── workspace.globals.yaml
│
├── .env.example
├── docker-compose.yml
└── README.md
```

### Organização do código

**Back-end:**

- `server.js`: inicialização do servidor Express, configuração do CORS, leitura das variáveis de ambiente, conexão com MongoDB e registro das rotas.
- `controllers/`: implementação das operações de autenticação e gerenciamento de tarefas.
- `models/`: definição dos schemas e modelos Mongoose.
- `routes/`: organização dos endpoints da API.
- `middlewares/`: autenticação JWT e tratamento centralizado de erros.

**Front-end:**

- `App.jsx`: configuração das rotas e proteção da área autenticada.
- `main.jsx`: ponto de entrada da aplicação React.
- `pages/`: telas de login, cadastro e gerenciamento de tarefas, além dos componentes `TaskCard.jsx` e `TaskForm.jsx`.
- `services/api.js`: comunicação com a API, envio de requisições e tratamento das respostas.
- `index.css`: estilos da aplicação.
- `vite.config.js`: configuração do Vite.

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
## Pré-requisitos

Antes de iniciar a instalação, é necessário possuir:

- Node.js 20.19 ou superior, ou uma versão 22.12 ou superior.
- npm, instalado juntamente com o Node.js.
- Git instalado.
- Conta gratuita no MongoDB Atlas.
- Navegador atualizado.

O requisito de versão do Node.js considera a compatibilidade das dependências utilizadas, especialmente Vite 8 e Mongoose 9.

Links oficiais:

- Node.js: https://nodejs.org/
- Git: https://git-scm.com/
- MongoDB Atlas: https://www.mongodb.com/atlas
- npm: https://www.npmjs.com/

## Instalação e execução

A aplicação possui dois projetos independentes: back-end e front-end.

É necessário configurar e executar ambos para utilizar o sistema.

### 1. Clonar o repositório

Abra um terminal e execute:

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd gerenciador-de-tarefas-mern
```

### 2. Configurar o MongoDB Atlas

O projeto utiliza MongoDB com Mongoose para persistência dos dados.

Para executar a aplicação em uma máquina diferente da utilizada no desenvolvimento, configure seu próprio banco de dados no MongoDB Atlas.

**2.1. Criar uma conta e um cluster**

1. Acesse https://www.mongodb.com/atlas.
2. Crie uma conta gratuita ou entre em uma conta existente.
3. Crie um projeto.
4. Crie um cluster utilizando o plano gratuito disponível.
5. Aguarde a conclusão da criação do cluster.

**2.2. Criar um usuário do banco de dados**

1. Acesse a seção Database Access.
2. Crie um usuário para autenticação no banco.
3. Defina um nome de usuário e uma senha.
4. Guarde essas credenciais para utilizá-las na string de conexão.

Esse usuário é diferente da conta utilizada para acessar o painel do MongoDB Atlas.

**2.3. Liberar o acesso à rede**

1. Acesse Network Access.
2. Adicione um endereço IP à lista de acesso.
3. Para permitir a conexão de avaliadores em diferentes redes, configure `0.0.0.0/0`.

Essa configuração permite conexões de qualquer endereço IP. Deve ser utilizada apenas para facilitar a correção do trabalho, considerando as credenciais próprias do banco e evitando o uso de dados sensíveis.

**2.4. Obter a string de conexão**

1. Acesse Database.
2. Clique em Connect no cluster criado.
3. Selecione Drivers.
4. Escolha Node.js.
5. Copie a string de conexão apresentada.
6. Substitua os campos de usuário, senha e banco de dados conforme necessário.

A string deverá ser utilizada na variável `MONGODB_URI`.

Exemplo de formato:

```text
mongodb+srv://usuario:senha@cluster.mongodb.net/gerenciador_tarefas?retryWrites=true&w=majority
```

Substitua os valores de exemplo pelas credenciais e pelo endereço fornecidos pelo MongoDB Atlas.

### 3. Configurar o back-end

Abra um segundo terminal na pasta principal do projeto.

Entre na pasta do back-end:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env` a partir do exemplo:
Crie o arquivo `.env` utilizando o arquivo de exemplo disponibilizado no repositório.

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

No Linux ou macOS:

```bash
cp .env.example .env
```

Abra o arquivo `backend/.env` e configure as variáveis:

```env
MONGODB_URI=sua_string_de_conexao
JWT_SECRET=sua_chave_secreta
PORT=3000
FRONTEND_URL=http://localhost:5173
```

**Descrição das variáveis:**

| Variável | Descrição |
|---|---|
| `MONGODB_URI` | String de conexão com o MongoDB Atlas |
| `JWT_SECRET` | Chave secreta utilizada para assinar e verificar os tokens JWT |
| `PORT` | Porta utilizada pelo servidor back-end |
| `FRONTEND_URL` | Origem autorizada para comunicação com o back-end |

**Gerar um JWT_SECRET seguro**

É recomendável utilizar uma chave aleatória com pelo menos 32 bytes de entropia.

No terminal do Node.js, execute:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copie o valor gerado e utilize-o como `JWT_SECRET` no arquivo `.env`.

Não compartilhe essa chave e não a publique no GitHub.

**Iniciar o back-end**

Na pasta `backend`, execute:

```bash
npm run dev
```

O servidor realizará a conexão com o MongoDB e, após a conexão bem-sucedida, ficará disponível na porta 3000.

Mensagens esperadas no terminal:

```text
MongoDB conectado
Servidor iniciado na porta 3000
```

Para executar utilizando o script de produção disponível no projeto:

```bash
npm start
```

O back-end estará disponível em:

```text
http://localhost:3000
```

Para verificar se a API está funcionando, acesse:

```text
http://localhost:3000/api/health
```

Resposta esperada:

```json
{
  "message": "API funcionando"
}
```

Mantenha esse terminal aberto durante a utilização da aplicação.

### 4. Configurar o front-end

Abra outro terminal, mantendo o back-end em execução.

A partir da pasta principal do projeto, entre na pasta do front-end:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
cp .env.example .env
```

O arquivo `.env` deve conter:
O front-end não possui um arquivo `.env.example` no repositório.

A API utiliza a seguinte configuração:

```javascript
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
```

Portanto, a aplicação já possui um endereço padrão para comunicação com o back-end.

Caso deseje configurar explicitamente a URL da API, crie um arquivo `.env` dentro da pasta `frontend`:

```env
VITE_API_URL=http://localhost:3000/api
```

Essa configuração é opcional quando o back-end está sendo executado localmente na porta 3000.

**Iniciar o front-end**

Na pasta `frontend`, execute:

```bash
npm run dev
```

O Vite disponibilizará a aplicação no endereço:

```text
http://localhost:5173
```

Acesse esse endereço no navegador para utilizar o TaskFlow.

### 5. Comandos disponíveis

**Back-end — pasta `backend/`**

| Comando | Finalidade |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Inicia o servidor em modo de desenvolvimento utilizando Node.js Watch |
| `npm start` | Inicia o servidor utilizando Node.js |

**Front-end — pasta `frontend/`**

| Comando | Finalidade |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Inicia o servidor de desenvolvimento Vite |
| `npm run build` | Gera a versão de produção |
| `npm run preview` | Executa uma pré-visualização do build |
| `npm run lint` | Executa a análise estática com Oxlint |

## Endpoints da API

A API REST utiliza o prefixo:

```text
http://localhost:3000/api
```

### Autenticação

As rotas de autenticação não exigem token JWT.

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/api/auth/register` | Cadastro de usuário |
| POST | `/api/auth/login` | Login de usuário |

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
**POST `/api/auth/register`**

Corpo esperado:

```json
{
  "name": "João",
  "email": "joao@email.com",
  "password": "123456"
}
```

Validações implementadas:

- Nome, email e senha obrigatórios.
- Nome com no máximo 100 caracteres.
- Email em formato válido.
- Senha com tamanho entre 6 e 128 caracteres.
- Email não pode estar previamente cadastrado.

Respostas principais:

| Código HTTP | Descrição |
|---|---|
| 201 | Usuário cadastrado com sucesso |
| 400 | Dados obrigatórios ausentes ou inválidos |
| 409 | Email já cadastrado |
| 500 | Erro interno do servidor |

**POST `/api/auth/login`**

Corpo esperado:

```json
{
  "email": "joao@email.com",
  "password": "123456"
}
```

Respostas principais:

| Código HTTP | Descrição |
|---|---|
| 200 | Login realizado com sucesso; retorna token JWT e dados do usuário |
| 400 | Email ou senha não informados corretamente |
| 401 | Email ou senha inválidos |
| 500 | Erro interno do servidor |

Exemplo de resposta de sucesso:

```json
{
  "message": "Login realizado com sucesso",
  "token": "token_jwt_gerado",
  "user": {
    "id": "identificador_do_usuario",
    "name": "João",
    "email": "joao@email.com"
  }
}
```

### Gerenciamento de tarefas

Todas as rotas de tarefas exigem autenticação.

O token deve ser enviado no cabeçalho HTTP:

```http
Authorization: Bearer SEU_TOKEN_JWT
```

| Método | Endpoint | Autenticação | Descrição |
|---|---|---|---|
| GET | `/api/tasks` | Obrigatória | Lista as tarefas do usuário autenticado |
| POST | `/api/tasks` | Obrigatória | Cria uma tarefa |
| PUT | `/api/tasks/:id` | Obrigatória | Atualiza uma tarefa |
| DELETE | `/api/tasks/:id` | Obrigatória | Exclui uma tarefa |

**GET `/api/tasks`**

Lista as tarefas pertencentes ao usuário autenticado, ordenadas da mais recente para a mais antiga.

Não exige corpo na requisição.

Resposta principal:

- `200`: retorna um array com as tarefas do usuário.
- `401`: token ausente, inválido ou expirado.

**POST `/api/tasks`**

Cria uma tarefa vinculada ao usuário autenticado.

Corpo esperado:

```json
{
  "title": "Estudar desenvolvimento web",
  "description": "Revisar os conteúdos da stack MERN",
  "status": "pendente"
}
```

O campo `title` é obrigatório.

Os campos `description` e `status` são opcionais. Quando não informados, a descrição recebe uma string vazia e o status recebe `pendente`.

Status permitidos:

- `pendente`
- `concluída`

Respostas principais:

| Código HTTP | Descrição |
|---|---|
| 201 | Tarefa criada com sucesso |
| 400 | Dados inválidos |
| 401 | Token ausente, inválido ou expirado |
| 500 | Erro interno do servidor |

**PUT `/api/tasks/:id`**

Atualiza uma tarefa existente pertencente ao usuário autenticado.

Exemplo de endpoint:

```text
PUT /api/tasks/ID_DA_TAREFA
```

Corpo esperado — exemplo:

```json
{
  "title": "Estudar React",
  "description": "Revisar hooks e componentes",
  "status": "concluída"
}
```

É possível enviar somente os campos que precisam ser atualizados.

Respostas principais:

| Código HTTP | Descrição |
|---|---|
| 200 | Tarefa atualizada com sucesso |
| 400 | ID ou dados inválidos, ou nenhum campo informado |
| 401 | Token ausente, inválido ou expirado |
| 404 | Tarefa não encontrada ou não pertencente ao usuário |
| 500 | Erro interno do servidor |

**DELETE `/api/tasks/:id`**

Exclui uma tarefa pertencente ao usuário autenticado.

Exemplo:

```text
DELETE /api/tasks/ID_DA_TAREFA
```

Não exige corpo na requisição.

Respostas principais:

| Código HTTP | Descrição |
|---|---|
| 200 | Tarefa excluída com sucesso |
| 400 | ID inválido |
| 401 | Token ausente, inválido ou expirado |
| 404 | Tarefa não encontrada ou não pertencente ao usuário |
| 500 | Erro interno do servidor |

### Verificação da API

**GET `/api/health`**

Endpoint público para verificar se a API está respondendo.

Não exige autenticação nem corpo na requisição.

Resposta:

```json
{
  "message": "API funcionando"
}
```

Código HTTP: `200`.

## Banco de dados

A persistência é realizada no MongoDB por meio do Mongoose.

O projeto possui dois modelos principais: `User` e `Task`.

### Coleção User

Representa os usuários cadastrados no sistema.

Modelo: `backend/src/models/User.js`

| Campo | Tipo | Validação e configuração |
|---|---|---|
| `_id` | ObjectId | Identificador gerado pelo MongoDB |
| `name` | String | Obrigatório, trim e máximo de 100 caracteres |
| `email` | String | Obrigatório, único, minúsculo, trim e formato validado |
| `password` | String | Obrigatório, mínimo de 6 caracteres e não selecionado por padrão |
| `createdAt` | Date | Gerado automaticamente |
| `updatedAt` | Date | Atualizado automaticamente |

As senhas são armazenadas em formato de hash utilizando bcrypt, com fator de custo 10.

O campo `password` não é retornado nas consultas normais do Mongoose, pois utiliza `select: false`.

### Coleção Task

Representa as tarefas cadastradas pelos usuários.

Modelo: `backend/src/models/Task.js`

| Campo | Tipo | Validação e configuração |
|---|---|---|
| `_id` | ObjectId | Identificador gerado pelo MongoDB |
| `title` | String | Obrigatório, trim e máximo de 100 caracteres |
| `description` | String | Opcional, trim e máximo de 500 caracteres |
| `status` | String | Enum: `pendente` ou `concluída`; padrão `pendente` |
| `user` | ObjectId | Obrigatório, referência ao modelo `User` |
| `createdAt` | Date | Gerado automaticamente |
| `updatedAt` | Date | Atualizado automaticamente |

### Relacionamento entre usuários e tarefas

O relacionamento é estabelecido pelo campo `user` do modelo `Task`, que armazena o identificador do usuário responsável pela tarefa.

Cada tarefa pertence a um usuário.

As operações de listagem, atualização e exclusão utilizam o identificador do usuário autenticado para restringir o acesso aos registros.

Dessa maneira, um usuário não consegue consultar, alterar ou excluir tarefas pertencentes a outra conta por meio das rotas implementadas.

## Telas da aplicação

O front-end possui três rotas principais.

### 1. Login

Rota:

```text
/
```

Arquivo: `frontend/src/pages/Login.jsx`

Funcionalidades:

- Informar email e senha.
- Realizar autenticação.
- Exibir mensagens de erro.
- Armazenar o token JWT e os dados do usuário após o login.
- Navegar para o painel de tarefas após autenticação bem-sucedida.
- Acessar a tela de cadastro.

### 2. Cadastro

Rota:

```text
/cadastro
```

Arquivo: `frontend/src/pages/Cadastro.jsx`

Funcionalidades:

- Informar nome, email e senha.
- Validar os campos do formulário.
- Enviar os dados para a API.
- Exibir mensagens de sucesso ou erro.
- Redirecionar para a tela de login após o cadastro.

### 3. Dashboard

Rota:

```text
/dashboard
```

Arquivo: `frontend/src/pages/Dashboard.jsx`

Funcionalidades:

- Exibir as tarefas do usuário autenticado.
- Apresentar indicadores de quantidade total, pendentes e concluídas.
- Criar novas tarefas.
- Editar tarefas existentes.
- Excluir tarefas.
- Concluir ou reabrir tarefas.
- Pesquisar tarefas pelo título ou descrição.
- Filtrar tarefas por status.
- Encerrar a sessão.

O acesso à rota é protegido pelo componente `RotaProtegida`, implementado em `frontend/src/App.jsx`.

### Componentes reutilizáveis

**TaskCard.jsx**

Localização: `frontend/src/pages/TaskCard.jsx`

Responsável pela apresentação individual de uma tarefa e pelas ações de concluir, reabrir, editar e excluir.

**TaskForm.jsx**

Localização: `frontend/src/pages/TaskForm.jsx`

Responsável pelo formulário de criação e edição de tarefas, incluindo validações dos campos e seleção de status.

## Segurança

O projeto implementa mecanismos básicos de segurança nas operações de autenticação e gerenciamento de tarefas.

### Hash de senhas

A biblioteca bcrypt é utilizada para gerar o hash das senhas durante o cadastro.

A verificação das credenciais é realizada com `bcrypt.compare`, evitando a necessidade de armazenar ou comparar senhas em texto puro.

### Autenticação JWT

A biblioteca jsonwebtoken é utilizada para gerar e validar tokens de autenticação.

O token é assinado utilizando a variável `JWT_SECRET` e possui expiração configurada para um dia (`1d`).

As rotas de gerenciamento de tarefas são protegidas pelo middleware `authMiddleware.js`, que verifica o token enviado no cabeçalho Authorization.

Tokens inválidos ou expirados resultam em resposta HTTP 401.

### CORS

O CORS é configurado no servidor Express utilizando a variável `FRONTEND_URL`.

A configuração permite definir uma ou mais origens autorizadas, separadas por vírgulas.

Os métodos permitidos são GET, POST, PUT e DELETE.

Os cabeçalhos autorizados são Content-Type e Authorization.

### Validação de entrada

O back-end realiza validações de tipos, campos obrigatórios, formatos e tamanhos.

Entre as validações implementadas estão:

- Nome obrigatório e com limite de 100 caracteres.
- Email com formato validado e unicidade no banco.
- Senha com tamanho entre 6 e 128 caracteres no cadastro.
- Título de tarefa obrigatório e com limite de 100 caracteres.
- Descrição de tarefa com limite de 500 caracteres.
- Status limitado aos valores `pendente` e `concluída`.
- Validação dos identificadores das tarefas.
- Rejeição de atualizações sem campos informados.

Os schemas Mongoose também possuem validações próprias.

### Sanitização de textos

O controlador de tarefas implementa a função `sanitizeText`, que remove tags HTML, caracteres de controle e espaços externos dos textos recebidos para título e descrição.

O React também realiza o escape de texto ao renderizar valores como conteúdo textual dos componentes.

### Limite de requisições JSON

O Express utiliza:

```javascript
express.json({ limit: "10kb" })
```

Essa configuração limita o tamanho dos corpos JSON recebidos pela aplicação.

### Isolamento dos dados

As consultas e operações sobre tarefas consideram o identificador do usuário obtido a partir do token JWT.

Isso restringe o acesso aos registros pertencentes à conta autenticada.

### Proteção de arquivos sensíveis

As pastas `backend/` e `frontend/` possuem arquivos `.gitignore`.

O `.env` do back-end e o `.env` do front-end são ignorados pelo Git, evitando o versionamento desses arquivos de configuração.

O repositório disponibiliza `backend/.env.example` para orientar a configuração inicial.

## Como testar a aplicação

Após iniciar o back-end e o front-end, acesse:

```text
http://localhost:5173
```

O fluxo abaixo permite verificar as principais funcionalidades da aplicação.

### 1. Cadastrar um usuário

1. Na tela de login, clique em Cadastre-se.
2. Informe nome, email e senha.
3. Utilize um email ainda não cadastrado.
4. Clique em Cadastrar.
5. Verifique a mensagem de sucesso.
6. Aguarde o redirecionamento para o login.

### 2. Realizar login

1. Informe o email cadastrado.
2. Informe a senha correspondente.
3. Clique em Entrar.
4. Verifique o redirecionamento para o Dashboard.

O token JWT e os dados do usuário serão armazenados no `localStorage`.

### 3. Criar uma tarefa

1. Clique em Nova tarefa.
2. Informe o título.
3. Preencha a descrição, se desejar.
4. Selecione o status.
5. Clique em Criar tarefa.

A tarefa deverá aparecer na listagem.

### 4. Listar tarefas

Verifique se as tarefas cadastradas aparecem no Dashboard.

Confira também os indicadores de total, pendentes e concluídas.

### 5. Editar uma tarefa

1. Escolha uma tarefa.
2. Clique em Editar.
3. Modifique o título, a descrição ou o status.
4. Clique em Salvar alterações.

Verifique se as alterações aparecem na listagem.

### 6. Concluir ou reabrir uma tarefa

1. Escolha uma tarefa pendente.
2. Clique em Concluir.
3. Verifique a atualização do status e dos indicadores.
4. Clique em Reabrir para retornar ao status pendente.

### 7. Pesquisar e filtrar tarefas

1. Utilize o campo Buscar tarefa para pesquisar pelo título ou descrição.
2. Selecione Todas para exibir todos os registros.
3. Selecione Pendentes para visualizar somente tarefas pendentes.
4. Selecione Concluídas para visualizar somente tarefas concluídas.

A pesquisa e o filtro podem ser utilizados simultaneamente.

### 8. Excluir uma tarefa

1. Escolha uma tarefa.
2. Clique em Excluir.
3. Confirme a operação na caixa de diálogo.
4. Verifique se a tarefa foi removida da listagem.

### 9. Encerrar a sessão

1. Clique em Sair no cabeçalho do Dashboard.
2. Verifique o redirecionamento para a tela de login.
3. Tente acessar diretamente `/dashboard`.
4. Verifique se o sistema redireciona para a tela de login.

### 10. Verificar o isolamento entre usuários

1. Cadastre um segundo usuário com outro email.
2. Encerre a sessão do primeiro usuário.
3. Entre com a segunda conta.
4. Verifique se as tarefas do primeiro usuário não aparecem no Dashboard.

Esse teste permite verificar o isolamento dos dados implementado nas consultas da API.

## Observações

- O back-end precisa estar conectado ao MongoDB para iniciar o servidor.
- O arquivo `backend/.env` deve ser criado localmente a partir de `backend/.env.example`.
- O front-end não possui `.env.example`; a variável `VITE_API_URL` é opcional quando utilizada a configuração padrão.
- O endereço padrão da API é `http://localhost:3000/api`.
- O endereço padrão do front-end é `http://localhost:5173`.
- O back-end e o front-end devem permanecer em execução simultaneamente.
- Os dados das contas e tarefas são persistidos no MongoDB.
- O cadastro não realiza login automático: após criar a conta, o usuário deve acessar a tela de login.
- O token JWT possui validade de um dia.
- O comando `npm run build` deve ser executado na pasta `frontend`.
- As credenciais reais do MongoDB e a chave JWT não devem ser publicadas no repositório.

## Considerações finais

O TaskFlow foi desenvolvido para atender aos requisitos de um sistema web de gerenciamento de tarefas com autenticação, utilizando a arquitetura MERN.

- Users: informações dos usuários.
- Tasks: tarefas relacionadas aos usuários, com título, descrição, status, prioridade e categoria.
A aplicação integra uma interface React, uma API REST desenvolvida com Node.js e Express e persistência de dados em MongoDB por meio do Mongoose.

O projeto contempla cadastro e autenticação de usuários, operações CRUD, relacionamento entre usuários e tarefas, validação de dados e mecanismos básicos de segurança.

Juan Carlos Ribeiro Vieira e João Pedro de Melo Bezerra.
O objetivo é oferecer uma aplicação funcional, organizada e acessível, permitindo que cada usuário gerencie suas próprias tarefas de maneira simples e independente.
