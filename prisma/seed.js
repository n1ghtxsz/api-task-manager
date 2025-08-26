const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log(`Iniciando o seeding ...`);

  const materiasPadrao = [
    'Português', 'Matemática', 'Ciências', 'História', 'Geografia',
    'Artes', 'Educação Física', 'Inglês', 'Física', 'Química',
    'Biologia', 'Filosofia', 'Sociologia'
  ];

  // Cria um Perfil padrão para associar as matérias
  // Em um app real, você não faria isso aqui.
  const perfilPadrao = await prisma.perfil.upsert({
    where: { id: 1 },
    update: {},
    create: {
      nome: 'Perfil Padrão',
    },
  });

  for (const nomeMateria of materiasPadrao) {
    await prisma.materia.upsert({
      where: { nome_idPerfil: { nome: nomeMateria, idPerfil: perfilPadrao.id } }, // Chave única para evitar duplicatas
      update: {},
      create: {
        nome: nomeMateria,
        idPerfil: perfilPadrao.id,
      },
    });
    console.log(`Matéria criada: ${nomeMateria}`);
  }

  console.log(`Seeding finalizado.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });