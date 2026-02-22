# Tarefa 08 - API RESTful de Usuários

## 💻 Sobre o Projeto
Esta é uma API RESTful desenvolvida com **NestJS** para o gerenciamento de usuários (CRUD). O objetivo principal do projeto é demonstrar a aplicação prática de fluxos assíncronos (`async/await` e Promises), conexão com banco de dados relacional e boas práticas de validação e tratamento de erros.

## 🛠️ Tecnologias Utilizadas
* **Node.js** com **NestJS** (Framework)
* **TypeScript** (Tipagem estática)
* **PostgreSQL** (Banco de Dados Relacional)
* **TypeORM** (ORM para mapeamento e persistência de dados)
* **class-validator** e **class-transformer** (Validação de dados)

## ✨ Funcionalidades Implementadas
* **CRUD Completo:** Criação, leitura, atualização e exclusão de usuários.
* **Fluxo Assíncrono:** Uso intensivo de `Promises` e `async/await` para operações de I/O (I/O non-blocking) no banco de dados.
* **Validação de DTOs:** Garantia de integridade dos dados de entrada (ex: verificação de e-mails válidos e campos obrigatórios).
* **Tratamento de Exceções:** Mapeamento correto de HTTP Status Codes:
  * `201 Created` e `200 OK` para sucessos.
  * `400 Bad Request` para erros de validação.
  * `404 Not Found` para consultas de IDs inexistentes.
  * `409 Conflict` para tentativas de cadastro com e-mails já existentes.

## 🚀 Como Executar o Projeto

### Pré-requisitos
* Node.js instalado.
* PostgreSQL instalado e rodando (pgAdmin recomendado).

### Passo a Passo

1. **Clone o repositório e instale as dependências:**
   ```bash
   npm install

   O Gemini disse
Que excelente notícia! Ver o banco de dados populado depois de debugar a aplicação é uma das melhores sensações no desenvolvimento.

Um README bem estruturado é o cartão de visitas do seu projeto. Ele mostra organização e capricho, qualidades essenciais para quem está construindo um plano de carreira sólido, passando de trainee para posições mais analíticas.

Aqui está um modelo resumido, objetivo e profissional, ideal para documentar a sua entrega da Tarefa 08. Você pode copiar o conteúdo abaixo e colar no arquivo README.md na raiz do seu projeto:

Markdown
# Tarefa 08 - API RESTful de Usuários

## 💻 Sobre o Projeto
Esta é uma API RESTful desenvolvida com **NestJS** para o gerenciamento de usuários (CRUD). O objetivo principal do projeto é demonstrar a aplicação prática de fluxos assíncronos (`async/await` e Promises), conexão com banco de dados relacional e boas práticas de validação e tratamento de erros.

## 🛠️ Tecnologias Utilizadas
* **Node.js** com **NestJS** (Framework)
* **TypeScript** (Tipagem estática)
* **PostgreSQL** (Banco de Dados Relacional)
* **TypeORM** (ORM para mapeamento e persistência de dados)
* **class-validator** e **class-transformer** (Validação de dados)

## ✨ Funcionalidades Implementadas
* **CRUD Completo:** Criação, leitura, atualização e exclusão de usuários.
* **Fluxo Assíncrono:** Uso intensivo de `Promises` e `async/await` para operações de I/O (I/O non-blocking) no banco de dados.
* **Validação de DTOs:** Garantia de integridade dos dados de entrada (ex: verificação de e-mails válidos e campos obrigatórios).
* **Tratamento de Exceções:** Mapeamento correto de HTTP Status Codes:
  * `201 Created` e `200 OK` para sucessos.
  * `400 Bad Request` para erros de validação.
  * `404 Not Found` para consultas de IDs inexistentes.
  * `409 Conflict` para tentativas de cadastro com e-mails já existentes.

## 🚀 Como Executar o Projeto

### Pré-requisitos
* Node.js instalado.
* PostgreSQL instalado e rodando (pgAdmin recomendado).

### Passo a Passo

1. **Clone o repositório e instale as dependências:**
   ```bash
   npm install

2. **Configure o Banco de Dados:**
Crie um banco de dados no PostgreSQL chamado tarefa08_db. As tabelas serão geradas automaticamente pelo TypeORM ao iniciar a aplicação.

3. **Inicie o servidor (Modo Desenvolvimento):**
    ```bash
    npm run start:dev

**A API estará disponível em http://localhost:3000.**