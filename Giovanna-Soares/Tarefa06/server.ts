import Fastify, { FastifyRequest, FastifyReply } from 'fastify';

// 1. tipagens das entidades
interface Pet {
  id: string;
  nome: string;
  especie: string;
  tutorEmail: string;
}

interface LoginBody {
  usuario: string;
}

interface PetBody {
  nome: string;
  especie: string;
  tutorEmail: string;
}

interface PetParams {
  id: string;
}

const app = Fastify({ logger: true });

// Stateful session simples em memória
let usuarioLogado: string | null = null;

// banco de dados em memória
let pets: Pet[] = [
  { id: '1', nome: "Aurora", especie: "cachorro", tutorEmail: "tutoraurora@gmail.com" },
  { id: '2', nome: "Luna", especie: "gato", tutorEmail: "tutorluna@gmail.br" },
  { id: '3', nome: "Nina", especie: "coelho", tutorEmail: "tutornina@gmail.com" }
];

// middleware de autenticação
app.addHook('onRequest', async (request, reply) => {
  // Se tentar acessar /pets sem estar logado:
  if (!usuarioLogado && request.url.startsWith('/pets')) {
    // 401 Unauthorized: O cliente deve se autenticar para obter a resposta solicitada.
    return reply.status(401).send({ 
      erro: "Unauthorized", 
      mensagem: "Acesso negado. Faça login em /login primeiro." 
    });
  }
});

// rotas de acesso

// Rota raiz (Home)
app.get('/', async () => {
  return { hello: 'Bem-vindo à API de Pets da Giovanna!' };
});

// Login (Status 200 ou 400)
app.post<{ Body: LoginBody }>('/login', async (request, reply) => {
  const { usuario } = request.body;
  
  if (!usuario) {
    // 400 Bad Request: O servidor não pode processar a requisição devido a erro do cliente (faltou dado).
    return reply.status(400).send({ erro: "Bad Request", mensagem: "Campo 'usuario' é obrigatório." });
  }

  usuarioLogado = usuario;
  // 200 OK: A requisição foi bem sucedida.
  return reply.status(200).send({ mensagem: `Bem-vinda, ${usuarioLogado}. Login realizado!` });
});

// Logout (Status 200)
app.get('/logout', async (request, reply) => {
  usuarioLogado = null;
  return reply.status(200).send({ mensagem: "Logout realizado com sucesso." });
});

// rotas de pets (CRUD RESTful)

// 1. listar (Status 200)
app.get('/pets', async (request, reply) => {
  // 200 OK: Retorno padrão de sucesso com dados.
  return reply.status(200).send(pets);
});

// 2. buscar por ID (Status 200 ou 404)
app.get<{ Params: PetParams }>('/pets/:id', async (request, reply) => {
  const { id } = request.params;
  const pet = pets.find(p => p.id === id);

  if (!pet) {
    // 404 Not Found: O servidor não encontrou o recurso solicitado.
    return reply.status(404).send({ erro: "Not Found", mensagem: "Pet não encontrado." });
  }
  
  return reply.status(200).send(pet);
});

// 3. criar (Status 201 ou 400)
app.post<{ Body: PetBody }>('/pets', async (request, reply) => {
  const { nome, especie, tutorEmail } = request.body;

  if (!nome || !especie) {
    // 400 Bad Request
    return reply.status(400).send({ erro: "Bad Request", mensagem: "Nome e espécie são obrigatórios." });
  }

  const novoPet: Pet = { 
    id: String(pets.length + 1),
    nome, 
    especie, 
    tutorEmail 
  };
  
  pets.push(novoPet);
  
  // 201 Created: A requisição foi bem sucedida e um novo recurso foi criado.
  return reply.status(201).send(novoPet);
});

// 4. atualizar (Status 200 ou 404)
app.put<{ Params: PetParams; Body: PetBody }>('/pets/:id', async (request, reply) => {
  const { id } = request.params;
  const { nome, especie, tutorEmail } = request.body;
  
  const index = pets.findIndex(p => p.id === id);

  if (index === -1) {
    return reply.status(404).send({ erro: "Not Found", mensagem: "Pet não encontrado." });
  }

  pets[index] = { 
    ...pets[index], 
    nome: nome ?? pets[index].nome, 
    especie: especie ?? pets[index].especie, 
    tutorEmail: tutorEmail ?? pets[index].tutorEmail
  };
  
  return reply.status(200).send(pets[index]);
});

// 5. remover (Status 204 ou 404)
app.delete<{ Params: PetParams }>('/pets/:id', async (request, reply) => {
  const { id } = request.params;
  const index = pets.findIndex(p => p.id === id);

  if (index === -1) {
    return reply.status(404).send({ erro: "Not Found", mensagem: "Pet não encontrado." });
  }

  pets.splice(index, 1);

  // 204 No Content: Sucesso, mas não há conteúdo para retornar no corpo da resposta.
  return reply.status(204).send();
});

// Inicialização
const start = async () => {
  try {
    await app.listen({ port: 3000, host: '0.0.0.0' });
    console.log('🚀 Servidor TypeScript rodando em http://localhost:3000');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();