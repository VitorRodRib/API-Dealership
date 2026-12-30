# API Concessionária

Uma API RESTful desenvolvida com Node.js, Express e MySQL para o gerenciamento de uma concessionária.

## Status do Projeto

Este projeto está em desenvolvimento.

Novas funcionalidades, otimizações e testes serão implementados progressivamente.

## Tecnologias

- Node.js
- Express.js
- Sequelize ORM
- MySQL
- Docker
- Docker Compose

## Pré-requisitos

Antes de executar o projeto, se certifique de ter instalado:

- Node.js
- npm
- Docker
- Docker Compose

## Execução

Com o repositório já clonado na sua máquina:

### 1. Instale as dependências
```bash
npm install
```

### 2. Configure as variáveis de ambiente
Crie um arquivo `.env` na raíz do projeto e configure as credenciais do banco de dados de acordo com a configuração do Docker Compose

### 3. Inicie o Banco de Dados
```bash
docker compose up -d
```
O MySQL é executado dentro de um container Docker.

### 4. Inicie a aplicação
```bash
npm start
```

## Docker

O Docker é utilizado para gerenciar o MySQL.

A aplicação em si é executada localmente. É planejada a containerização da API em futuras atalizações.

### Comandos Úteis

### Inicia o MySQL:
 ```bash
docker compose up -d
```

### Encerra os containers:
```bash
docker compose down
```

### Para visualizar logs:
```bash
docker compose logs -f
```