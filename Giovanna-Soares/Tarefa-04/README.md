Tarefa 04 - Implementação de API REST com Fastify (CRUD de Pets)

Objetivo
Desenvolvimento de uma API REST funcional para gerenciamento de dados de pets, com foco no entendimento do ciclo de vida de requisições HTTP e na estruturação de rotas utilizando o framework Fastify.

Decisões Técnicas
Framework: A escolha pelo Fastify fundamenta-se na sua performance superior e no suporte nativo simplificado para operações assíncronas via async/await, facilitando a legibilidade do código em comparação ao Express.

Padrão de Módulos: O projeto utiliza ES Modules (type: module), mantendo a consistência com padrões modernos de desenvolvimento JavaScript e TypeScript.

Persistência de Dados: Implementada através de um array em memória para cumprir os requisitos de agilidade da tarefa, utilizando IDs baseados no tamanho do array para indexação.

Tratamento de Erros: As rotas incluem validações básicas para garantir o retorno de status codes apropriados, como 404 para recursos não encontrados e 201 para criações bem-sucedidas.

Rotas Disponíveis:
GET /pets: Retorna a listagem completa de pets.

GET /pets/:id: Busca um pet específico através do parâmetro de rota.

POST /pets: Registra um novo pet, recebendo nome, espécie e e-mail do tutor via corpo da requisição.

PUT /pets/:id: Atualiza os dados de um registro existente com base no ID fornecido.

DELETE /pets/:id: Remove o registro indicado, retornando status 204 após a conclusão.

!!Instruções de Execução!!
Navegue até o diretório: cd Giovanna-Soares/Tarefa-04.

Instale as dependências necessárias: npm install.

Inicie a aplicação em modo de desenvolvimento: npm run dev.

O servidor estará operacional no endereço: http://localhost:3000/pets.