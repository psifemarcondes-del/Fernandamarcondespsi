import { drizzle } from "drizzle-orm/mysql2";
import { blogPosts } from "./drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

async function addBlogPost() {
  await db.insert(blogPosts).values({
    title: "Adoção Intuito Personae: Regularização e Melhor Interesse da Criança",
    slug: "adocao-intuito-personae",
    excerpt: "Entenda como funciona a adoção dirigida e o papel da avaliação psicológica na sua regularização judicial.",
    content: "A adoção intuito personae, também conhecida como adoção dirigida ou consensual, é um processo onde os pais biológicos escolhem pessoalmente a família que vai adotar seu filho. Diferentemente do processo padrão do Cadastro Nacional de Adoção (CNA), essa modalidade permite que os genitores selecionem diretamente os adotantes.\n\nEmbora seja considerada ilegal pela falta de participação da Justiça no processo inicial, a adoção intuito personae pode ser regularizada caso a adoção seja avaliada judicialmente e comprovada como sendo a melhor opção para a criança.\n\nO PRINCÍPIO DO MELHOR INTERESSE DA CRIANÇA\n\nO fundamento principal para a regularização da adoção intuito personae é o princípio do melhor interesse da criança. Este princípio estabelece que, em qualquer decisão que afete uma criança, seu bem-estar e desenvolvimento devem ser prioridades.\n\nEm muitos casos, quando a criança já está vivendo com a família escolhida pelos pais biológicos e estabeleceu vínculos afetivos significativos, a ordem cronológica do cadastro de adoção pode ter prioridade reduzida em favor da manutenção desses vínculos.\n\nO PAPEL DA AVALIAÇÃO PSICOLÓGICA\n\nA avaliação psicológica é fundamental nestes casos. A psicóloga especializada em psicologia jurídica realiza uma avaliação completa que inclui:\n\n- Entrevistas com os pais biológicos para compreender as motivações e circunstâncias\n- Avaliação da família adotante quanto à capacidade de cuidar e educar a criança\n- Análise dos vínculos afetivos já estabelecidos entre a criança e a família\n- Avaliação do desenvolvimento psicológico da criança\n- Parecer técnico fundamentado sobre o melhor interesse da criança\n\nEste parecer técnico é essencial para que o juiz tome uma decisão informada que proteja os direitos e o bem-estar da criança, mesmo que isso signifique regularizar uma adoção que não seguiu o processo padrão.\n\nCONCLUSÃO\n\nA adoção intuito personae representa uma situação complexa que exige análise cuidadosa de múltiplos fatores. A avaliação psicológica especializada fornece as informações técnicas necessárias para que a Justiça possa tomar decisões que realmente protejam o melhor interesse da criança, considerando sua saúde psicológica, vínculos afetivos e desenvolvimento integral.",
    category: "Direito de Família",
    isPublished: true,
    publishedAt: new Date(),
  });
  console.log("Artigo sobre adoção intuito personae adicionado!");
  process.exit(0);
}

addBlogPost().catch((error) => {
  console.error("Erro:", error);
  process.exit(1);
});

