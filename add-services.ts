import { drizzle } from "drizzle-orm/mysql2";
import { services } from "./drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

async function addServices() {
  const newServices = [
    {
      title: "Avaliação Psicológica para Pilotos (ANAC)",
      slug: "avaliacao-pilotos-anac",
      description: "Avaliação psicológica especializada para candidatos a pilotos conforme requisitos da ANAC (Agência Nacional de Aviação Civil). Inclui testes de aptidão, personalidade e capacidade cognitiva.",
      icon: "✈️",
      order: 4,
      isPublished: true,
    },
    {
      title: "Avaliação Psicológica para Interdição",
      slug: "avaliacao-interdicao",
      description: "Avaliação completa da capacidade mental e psicológica para processos de interdição judicial, com parecer técnico fundamentado.",
      icon: "⚖️",
      order: 5,
      isPublished: true,
    },
    {
      title: "Avaliação Psicológica para INSS",
      slug: "avaliacao-inss",
      description: "Avaliação psicológica para afastamento por motivos psicológicos junto ao INSS, com documentação técnica adequada aos requisitos previdenciários.",
      icon: "📋",
      order: 6,
      isPublished: true,
    },
    {
      title: "Avaliação Psicológica para Concursos",
      slug: "avaliacao-concursos",
      description: "Avaliação psicológica para candidatos que necessitam comprovação de aptidão psicológica para tomar posse em concursos públicos.",
      icon: "📚",
      order: 7,
      isPublished: true,
    },
    {
      title: "Avaliação de Adoção Intuito Personae",
      slug: "avaliacao-adocao-intuito-personae",
      description: "Avaliação especializada em casos de adoção dirigida ou consensual, onde os pais biológicos escolhem pessoalmente a família adotante. Fundamentada no princípio do melhor interesse da criança.",
      icon: "👨‍👩‍👧",
      order: 8,
      isPublished: true,
    },
  ];

  for (const service of newServices) {
    await db.insert(services).values(service);
  }
  console.log("Novos serviços adicionados com sucesso!");
  process.exit(0);
}

addServices().catch((error) => {
  console.error("Erro:", error);
  process.exit(1);
});

