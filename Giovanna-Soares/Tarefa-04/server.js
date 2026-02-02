import Fastify from 'fastify';

const app = Fastify({ logger: true });

let usuarioLogado = null;  
// Dados iniciais
let pets = [
  { 
    id: '1', 
    nome: "Aurora", 
    especie: "cachorro", 
    tutorEmail: "tutoraurora@gmail.com" 
  },
  { 
    id: '2', 
    nome: "Luna", 
    especie: "gato", 
    tutorEmail: "tutorluna@gmail.br" 
  },
  { 
    id: '3', 
    nome: "Rex", 
    especie: "cachorro", 
    tutorEmail: "tutorrex@gmail.com" 
  }
];

//rota login
app.post('/login', async (request, reply) => {
  const { usuario } = request.body;

  if (usuario) {
  usuarioLogado = usuario;
  return reply.send({ message: `Usuário ${usuario} logado com sucesso!` });
}  
  return reply.status(400).send({ erro: "Usuário é obrigatório" });
});

//logout
app.post('/logout', async (request, reply) => {
  usuarioLogado = null;
  return reply.send({ message: 'Usuário deslogado com sucesso!' });
});

// Middleware de autenticação
app.addHook('onRequest', async (request, reply) => {

  if (!usuarioLogado && !request.url.startsWith('/pets')) {
    return reply.status(401).send({ error: 'Usuário não autenticado. Faça login primeiro.' });
  }
});


// GET /pets — listar todos
app.get('/pets', async () => {
  return pets;
});

// GET /pets/:id — buscar por id
app.get('/pets/:id', async (request, reply) => {
  const { id } = request.params;
  const pet = pets.find(p => p.id === id);
  
  if (!pet) return reply.status(404).send({ error: 'Pet não encontrado' });
  return pet;
});

// POST /pets — criar
app.post('/pets', async (request, reply) => {
  const { nome, especie, tutorEmail } = request.body;

  // Validação simples
  if (!nome || !especie || !tutorEmail) {
    return reply.status(400).send({ error: 'Nome, espécie e email do tutor são obrigatórios' });
  }

  const novoPet = { 
    id: String(pets.length + 1),
    nome, 
    especie, 
    tutorEmail 
  };
  
  pets.push(novoPet);
  return reply.status(201).send(novoPet);
});

// PUT /pets/:id — atualizar
app.put('/pets/:id', async (request, reply) => {
  const { id } = request.params;
  const { nome, especie, tutorEmail } = request.body;
  
  const index = pets.findIndex(p => p.id === id);

  if (index === -1) return reply.status(404).send({ error: 'Pet não encontrado' });

  pets[index] = { ...pets[index], nome, especie, tutorEmail };
  return pets[index];
});

// DELETE /pets/:id — deletar
app.delete('/pets/:id', async (request, reply) => {
  const { id } = request.params;
  const initialLength = pets.length;
  
  pets = pets.filter(p => p.id !== id);

  if (pets.length === initialLength) return reply.status(404).send({ error: 'Pet não encontrado' });
  return reply.status(204).send();
});

//iniciar servidor
const start = async () => {
  try {
    await app.listen({ port: 3000, host: '0.0.0.0' });
    console.log(' API de Pets rodando com sucesso na porta 3000!');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();