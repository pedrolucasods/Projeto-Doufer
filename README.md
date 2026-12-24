# Sistema de Gerenciamento Doufer

O Doufer é uma aplicação Node.js para gerenciamento de clientes, funcionários, pedidos, itens de pedido, pagamentos e medidas padrão ou sob medida. A interface utiliza Express e Handlebars e também pode ser executada como aplicação desktop com Electron.

## Funcionalidades

- Cadastro, edição, listagem, consulta e exclusão de clientes
- Cadastro, edição, listagem e exclusão de funcionários
- Gerenciamento de pedidos e itens de pedido
- Registro de pagamentos
- Medidas padrão e sob medida para clientes, funcionários e itens de pedido
- Fluxos separados para medidas sob medida masculinas e femininas
- Validação de requisições com Zod
- Migrations do banco de dados SQLite gerenciadas pelo Sequelize
- Mensagens temporárias e rastreamento do histórico de navegação
- Inicialização da aplicação pelo Electron

## Tecnologias utilizadas

- Node.js
- Express
- Electron
- Sequelize e Sequelize CLI
- SQLite
- Handlebars
- Zod
- Bootstrap
- JavaScript

## Estrutura do projeto

```text
Projeto-Doufer/
├── src/
│   ├── backend/
│   │   ├── associations/
│   │   ├── config/
│   │   │   └── container/
│   │   ├── controllers/
│   │   ├── exceptions/
│   │   ├── helpers/
│   │   ├── middlewares/
│   │   ├── migrations/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   │   └── medidas/
│   │   ├── validators/
│   │   ├── database.js
│   │   ├── loja.sqlite
│   │   └── server.js
│   └── frontend/
│       ├── public/
│       │   ├── css/
│       │   └── javascript/
│       └── views/
│           ├── layouts/
│           └── medidas/
├── Dockerfile
├── docker-compose.yml
├── main.js
├── package.json
└── package-lock.json
```

## Requisitos

- Node.js 20 ou superior
- npm
- Docker e Docker Compose para desenvolvimento em containers

## Configuração do ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
DB_DIALECT=sqlite
DB_STORAGE=loja.sqlite
SESSION_SECRET=substitua_por_um_valor_aleatorio_seguro
```

Pela configuração atual, o banco SQLite fica em `src/backend/loja.sqlite`.

## Instalação

```bash
git clone https://github.com/pedrolucasods/Projeto-Doufer.git
cd Projeto-Doufer
npm install
```

## Como executar

### Servidor web e modo de desenvolvimento

Inicie o servidor com Nodemon:

```bash
npm run dev
```

Depois, acesse:

```text
http://localhost:3000
```

O servidor de desenvolvimento também expõe o inspetor Node.js na porta `9229`.

### Aplicação desktop com Electron

Inicie a aplicação Electron:

```bash
npm start
```

O Electron inicia o servidor Express e abre a aplicação em uma janela desktop.

### Docker

Crie e inicie o container de desenvolvimento:

```bash
docker compose up --build
```

A aplicação ficará disponível em `http://localhost:3000`. O inspetor Node.js ficará disponível na porta `9229`.

Para parar o container:

```bash
docker compose down
```

## Migrations do banco

Execute todas as migrations pendentes:

```bash
npx sequelize-cli db:migrate
```

Verifique o status das migrations:

```bash
npx sequelize-cli db:migrate:status
```

Desfaça a migration mais recente:

```bash
npx sequelize-cli db:migrate:undo
```

A configuração das migrations está em `.sequelizerc`, e os arquivos ficam em `src/backend/migrations`.

## Principais áreas da aplicação

- `/clientes`: gerenciamento de clientes
- `/funcionarios`: gerenciamento de funcionários
- `/pedidos`: gerenciamento de pedidos
- `/medidas/clientes`: medidas dos clientes
- `/medidas/funcionarios`: medidas dos funcionários
- `/medidas/itens-pedidos`: medidas dos itens de pedido

## Informações para desenvolvimento

- As rotas Express ficam em `src/backend/routes/routes.js`.
- Os models Sequelize ficam em `src/backend/models`.
- A lógica de negócio fica organizada em `src/backend/services`.
- Os schemas de validação Zod ficam em `src/backend/validators/schemas`.
- Os templates Handlebars ficam em `src/frontend/views`.
- Os arquivos CSS e JavaScript do frontend ficam em `src/frontend/public`.

## Licença

Este projeto está licenciado pela MIT License. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.

## Autor

Pedro Lucas

- GitHub: https://github.com/pedrolucasods
