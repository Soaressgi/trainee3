 API de Pets (Stateful + TypeScript)

Evolução da API REST para gerenciamento de pets. O projeto foi migrado para **TypeScript** visando tipagem estática e segurança, além de implementar lógica **Stateful** (sessão em memória) e padronização rigorosa de **Status Codes**.

##  Tecnologias
- **Node.js** (Runtime)
- **Fastify** (Framework Web)
- **TypeScript** (Linguagem & Tipagem)
- **TSX** (Execução em desenvolvimento)

##  Mudanças Implementadas

### 1. Migração para TypeScript
- Definição de **Interfaces** (`Pet`, `LoginBody`, `PetBody`) para garantir contratos de dados.
- Uso de **Generics** nas rotas do Fastify para validação de entrada (`Body` e `Params`).

### 2. Arquitetura Stateful
- Controle de sessão via variável em memória (`usuarioLogado`).
- **Middleware de Proteção:** Rotas `/pets` retornam `401 Unauthorized` se o usuário não estiver autenticado via `/login`.

### 3. Padrão RESTful
Adoção de verbos HTTP e códigos de retorno semânticos:
- `200 OK`: Sucesso geral.
- `201 Created`: Criação de recursos.
- `204 No Content`: Remoção com sucesso.
- `400 Bad Request`: Erro de validação/cliente.
- `401 Unauthorized`: Falta de autenticação.
- `404 Not Found`: Recurso não encontrado.

---

##  Endpoints

| Método   | Rota          | Descrição | Status Sucesso | Status Erro |
|          |               |           |                |             |
| `POST`   | **/login**    | Autentica o usuário na sessão. | **200** | 400 |
| `GET`    | **/logout**   | Encerra a sessão atual. | **200** | - |
| `GET`    | **/pets**     | Lista todos os pets. | **200** | 401 |
| `GET`    | **/pets/:id** | Busca um pet por ID. | **200** | 401, 404 |
| `POST`   | **/pets**     | Cria um novo pet. | **201** | 400, 401 |
| `PUT`    | **/pets/:id** | Atualiza dados de um pet. | **200** | 401, 404 |
| `DELETE` | **/pets/:id** | Remove um pet. | **204** | 401, 404 |

---

##  Como Rodar

1. instale as dependências:
   ```bash
   npm install

2. inicie o servidor:
    ```bash
    npm run dev

3. teste o fluxo:
    .O servidor rodará em http://localhost:3000.
    .Realize um POST em /login antes de tentar acessar os endpoints de /pets.