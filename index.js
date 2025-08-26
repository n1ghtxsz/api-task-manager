const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors'); // 1. Importe o pacote cors

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json()); // Habilita o uso de JSON no corpo das requisições

const PORT = process.env.PORT || 3000;

// Rota de teste
app.get('/', (req, res) => {
  res.send('API Escolar está no ar! 🚀');
});


app.get('/perfis', async (req, res) => {
    try {
      const perfis = await prisma.perfil.findMany();
      res.json(perfis);
    } catch (error) {
      res.status(500).json({ error: 'Não foi possível buscar os perfis.' });
    }
  });
  
  /*
   * GET /perfis/:id
   * Retorna um perfil específico pelo seu ID, incluindo suas matérias.
   */
  app.get('/perfis/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const perfil = await prisma.perfil.findUnique({
        where: { id: Number(id) },
        include: {
          materias: true, // Inclui a lista de matérias associadas ao perfil
        },
      });
  
      if (!perfil) {
        return res.status(404).json({ error: 'Perfil não encontrado.' });
      }
  
      res.json(perfil);
    } catch (error) {
      res.status(500).json({ error: 'Não foi possível buscar o perfil.' });
    }
  });
  
  /*
   * NOVA ROTA: GET /perfis/:idPerfil/materias
   * Retorna todas as matérias de um perfil específico.
   */
  app.get('/perfis/:idPerfil/materias', async (req, res) => {
    try {
      const { idPerfil } = req.params;
  
      // Primeiro, verifica se o perfil realmente existe
      const perfilExiste = await prisma.perfil.findUnique({
        where: { id: Number(idPerfil) },
      });
  
      if (!perfilExiste) {
        return res.status(404).json({ error: 'Perfil não encontrado.' });
      }
  
      // Se o perfil existe, busca as matérias associadas a ele
      const materias = await prisma.materia.findMany({
        where: {
          idPerfil: Number(idPerfil),
        },
      });
  
      res.json(materias);
    } catch (error) {
      res.status(500).json({ error: 'Não foi possível buscar as matérias do perfil.' });
    }
  });
  
  
  /*
   * GET /materias
   * Retorna todas as matérias de todos os perfis (uso geral ou administrativo).
   */
  app.get('/perfis/:idPerfil/tarefas', async (req, res) => {
    try {
        const { idPerfil } = req.params;

        // Valida se o perfil existe
        const perfilExiste = await prisma.perfil.findUnique({
            where: { id: Number(idPerfil) }
        });

        if (!perfilExiste) {
            return res.status(404).json({ error: 'Perfil não encontrado.' });
        }

        // Busca todas as tarefas onde a matéria associada pertence ao perfil especificado.
        const tarefas = await prisma.tarefa.findMany({
            where: {
                materia: {
                    idPerfil: Number(idPerfil),
                },
            },
            // Opcional: inclui o nome da matéria em cada tarefa para dar mais contexto.
            include: {
                materia: {
                    select: {
                        nome: true
                    }
                }
            }
        });

        res.json(tarefas);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Não foi possível buscar as tarefas do perfil.' });
    }
});
  
  /*
   * GET /materias/:id
   * Retorna uma matéria específica pelo seu ID, incluindo suas tarefas.
   */
  app.get('/materias/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const materia = await prisma.materia.findUnique({
        where: { id: Number(id) },
        include: {
          tarefas: true, // Inclui a lista de tarefas da matéria
        },
      });
  
      if (!materia) {
        return res.status(404).json({ error: 'Matéria não encontrada.' });
      }
  
      res.json(materia);
    } catch (error) {
      res.status(500).json({ error: 'Não foi possível buscar a matéria.' });
    }
  });
  
  /*
   * GET /materias/:idMateria/tarefas
   * Retorna todas as tarefas de uma matéria específica.
   */
  app.get('/materias/:idMateria/tarefas', async (req, res) => {
    try {
      const { idMateria } = req.params;
      
      // É importante verificar se a matéria existe antes de retornar as tarefas
      const materiaExiste = await prisma.materia.findUnique({
          where: { id: Number(idMateria) }
      });
  
      if (!materiaExiste) {
          return res.status(404).json({ error: 'Matéria não encontrada.' });
      }
  
      const tarefas = await prisma.tarefa.findMany({
        where: {
          idMateria: Number(idMateria),
        },
      });
  
      res.json(tarefas);
    } catch (error) {
      res.status(500).json({ error: 'Não foi possível buscar as tarefas.' });
    }
  });
  
  
  /*
   * GET /tarefas/:id
   * Retorna uma tarefa específica pelo seu ID.
   */
  app.get('/tarefas/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const tarefa = await prisma.tarefa.findUnique({
        where: { id: Number(id) },
      });
  
      if (!tarefa) {
        return res.status(404).json({ error: 'Tarefa não encontrada.' });
      }
  
      res.json(tarefa);
    } catch (error) {
      res.status(500).json({ error: 'Não foi possível buscar a tarefa.' });
    }
  });
/*
 * ROTA PARA PERFIL
 */
// POST /perfis - Cria um novo perfil
app.post('/perfis', async (req, res) => {
    try {
      const { nome } = req.body;
      if (!nome) {
        return res.status(400).json({ error: 'O nome do perfil é obrigatório.' });
      }
  
      const novoPerfil = await prisma.perfil.create({
        data: { nome },
      });
      res.status(201).json(novoPerfil);
    } catch (error) {
      res.status(500).json({ error: 'Não foi possível criar o perfil.' });
    }
  });
  
  /*
   * POST /materias - Adiciona uma nova matéria a um perfil (Sem alterações, já estava correta)
   */
  app.post('/materias', async (req, res) => {
    try {
      const { nome, idPerfil } = req.body;
      if (!nome || !idPerfil) {
        return res.status(400).json({ error: 'Nome da matéria e idPerfil são obrigatórios.' });
      }
  
      const novaMateria = await prisma.materia.create({
        data: {
          nome,
          idPerfil: Number(idPerfil)
        },
      });
      res.status(201).json(novaMateria);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Não foi possível adicionar a matéria.' });
    }
  });
  
  /*
   * ATUALIZADO: POST /tarefas - Adiciona uma tarefa a uma matéria específica
   * O idMateria agora é passado no corpo do JSON.
   */
  app.post('/tarefas', async (req, res) => {
    try {
      // Extrai todos os dados do corpo da requisição
      const { nome, descricao, validade, idMateria } = req.body;
  
      // Validação dos campos obrigatórios
      if (!nome || !idMateria) {
        return res.status(400).json({ error: 'O nome da tarefa e o idMateria são obrigatórios.' });
      }
  
      const novaTarefa = await prisma.tarefa.create({
        data: {
          nome,
          descricao,
          validade: validade ? new Date(validade) : null,
          idMateria: Number(idMateria), // Usa o idMateria vindo do JSON
        },
      });
      res.status(201).json(novaTarefa);
    } catch (error) {
      console.error(error);
      // Erro comum: a matéria com o id informado não existe.
      if (error.code === 'P2025') {
          return res.status(404).json({ error: 'A matéria especificada com idMateria não foi encontrada.' });
      }
      res.status(500).json({ error: 'Não foi possível adicionar a tarefa.' });
    }
  });
  

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});