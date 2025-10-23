import { drizzle } from "drizzle-orm/mysql2";
import { testimonials, blogPosts, faqEntries, services } from "./drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

async function seedData() {
  console.log("Iniciando seed de dados...");

  // Seed services
  const servicesData = [
    {
      title: "Psicologia Clínica",
      slug: "psicologia-clinica",
      description: "Atendimento clínico especializado para avaliação, diagnóstico e tratamento de questões psicológicas.",
      icon: "💬",
      order: 1,
      isPublished: true,
    },
    {
      title: "Assistência Técnica Judicial Independente",
      slug: "assistencia-tecnica-judicial",
      description: "Avaliações especializadas em processos judiciais, perícias psicológicas e pareceres técnicos fundamentados.",
      icon: "⚖️",
      order: 2,
      isPublished: true,
    },
    {
      title: "Assistência Técnica em Perícia",
      slug: "assistencia-tecnica-pericia",
      description: "Acompanhamento completo em processos com perícia, desde entrevistas até elaboração de quesitos.",
      icon: "📋",
      order: 3,
      isPublished: true,
    },
  ];

  for (const service of servicesData) {
    await db.insert(services).values(service);
  }
  console.log("Serviços adicionados");

  // Seed testimonials
  const testimonialsData = [
    {
      clientName: "Dra. Ana Silva",
      clientRole: "Advogada Especialista em Direito de Família",
      content: "A assistência técnica da Fernanda foi fundamental para o sucesso do caso. Seu parecer foi preciso e bem fundamentado, contribuindo significativamente para a decisão judicial.",
      rating: 5,
      isPublished: true,
    },
    {
      clientName: "Dr. Carlos Mendes",
      clientRole: "Juiz de Direito",
      content: "Trabalho com a Fernanda há anos. Sua expertise em psicologia jurídica é inigualável. Sempre oferece pareceres técnicos de alta qualidade.",
      rating: 5,
      isPublished: true,
    },
    {
      clientName: "Mariana Costa",
      clientRole: "Cliente",
      content: "Fernanda foi muito atenciosa e profissional. Seu trabalho me ajudou a entender melhor a situação e a tomar as melhores decisões para minha família.",
      rating: 5,
      isPublished: true,
    },
  ];

  for (const testimonial of testimonialsData) {
    await db.insert(testimonials).values(testimonial);
  }
  console.log("Depoimentos adicionados");

  // Seed blog posts
  const blogPostsData = [
    {
      title: "Entendendo a Alienação Parental",
      slug: "entendendo-alienacao-parental",
      excerpt: "Saiba mais sobre o conceito de alienação parental e como identificar sinais dessa prática prejudicial.",
      content: "A alienação parental é um fenômeno complexo que ocorre quando um dos genitores tenta afastar a criança do outro progenitor. Neste artigo, exploraremos os sinais, as consequências psicológicas e como a avaliação técnica pode auxiliar na identificação desse problema.\n\nA alienação parental pode resultar em danos psicológicos significativos para a criança, incluindo ansiedade, depressão e problemas de relacionamento. A avaliação psicológica especializada é fundamental para documentar esses efeitos e orientar as decisões judiciais.",
      category: "Psicologia Jurídica",
      isPublished: true,
      publishedAt: new Date("2024-01-15"),
    },
    {
      title: "Perícia Psicológica em Casos de Guarda",
      slug: "pericia-psicologica-guarda",
      excerpt: "Como funciona a perícia psicológica em disputas de guarda e qual é sua importância para o processo judicial.",
      content: "A perícia psicológica em casos de guarda é um instrumento fundamental para auxiliar o juiz na tomada de decisões que afetam a vida das crianças. Este artigo explora o processo de avaliação, os instrumentos utilizados e como os resultados contribuem para decisões mais justas e equitativas.\n\nA avaliação inclui entrevistas com os genitores, observação do relacionamento com a criança, e aplicação de testes psicológicos validados. O resultado é um parecer técnico que fornece informações cruciais sobre a capacidade parental e o melhor interesse da criança.",
      category: "Assistência Técnica",
      isPublished: true,
      publishedAt: new Date("2024-01-10"),
    },
    {
      title: "Violência Sexual: Avaliação e Documentação",
      slug: "violencia-sexual-avaliacao",
      excerpt: "Procedimentos para avaliação de suspeita de violência sexual e a importância da documentação técnica.",
      content: "A avaliação de suspeita de violência sexual é uma tarefa delicada que requer expertise, sensibilidade e conhecimento técnico profundo. Este artigo aborda os procedimentos, as considerações éticas e como a documentação adequada pode ser crucial para a justiça.\n\nA avaliação deve ser realizada por profissional qualificado, em ambiente seguro e acolhedor. A documentação cuidadosa dos achados é essencial para que a informação seja útil no processo judicial e para proteger os direitos da vítima.",
      category: "Proteção",
      isPublished: true,
      publishedAt: new Date("2024-01-05"),
    },
  ];

  for (const post of blogPostsData) {
    await db.insert(blogPosts).values(post);
  }
  console.log("Posts de blog adicionados");

  // Seed FAQ
  const faqData = [
    {
      question: "Qual é o processo para solicitar assistência técnica judicial?",
      answer: "O processo começa com uma consulta inicial para entender suas necessidades. Após isso, realizamos uma avaliação completa e elaboramos um parecer técnico fundamentado que atenda às exigências do Direito.",
      category: "Geral",
      order: 1,
      isPublished: true,
    },
    {
      question: "Quanto tempo leva para receber um laudo pericial?",
      answer: "O tempo varia conforme a complexidade do caso. Geralmente, um laudo simples leva entre 2 a 4 semanas. Casos mais complexos podem levar mais tempo. Discutiremos prazos específicos durante a consulta inicial.",
      category: "Prazos",
      order: 2,
      isPublished: true,
    },
    {
      question: "Como funciona a avaliação de alienação parental?",
      answer: "A avaliação envolve entrevistas detalhadas com as partes envolvidas, análise de documentação relevante e aplicação de instrumentos psicológicos validados. O resultado é um parecer técnico que auxilia na tomada de decisões judiciais.",
      category: "Avaliações",
      order: 3,
      isPublished: true,
    },
    {
      question: "Posso agendar uma consulta online?",
      answer: "Sim! Oferecemos consultas online para sua conveniência. Você pode agendar diretamente pelo WhatsApp ou preenchendo o formulário de contato.",
      category: "Agendamento",
      order: 4,
      isPublished: true,
    },
    {
      question: "Qual é o valor da consultoria?",
      answer: "Os valores variam conforme o tipo de serviço e a complexidade do caso. Oferecemos uma consulta inicial gratuita para discutir suas necessidades e fornecer um orçamento personalizado.",
      category: "Valores",
      order: 5,
      isPublished: true,
    },
  ];

  for (const faq of faqData) {
    await db.insert(faqEntries).values(faq);
  }
  console.log("FAQ adicionado");

  console.log("Seed de dados concluído com sucesso!");
  process.exit(0);
}

seedData().catch((error) => {
  console.error("Erro ao fazer seed:", error);
  process.exit(1);
});

