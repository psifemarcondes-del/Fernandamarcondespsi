import { drizzle } from "drizzle-orm/mysql2";
import { blogPosts } from "./drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

async function addBlogPost() {
  await db.insert(blogPosts).values({
    title: "Avaliação Psicológica para Pilotos: A Importância da Aptidão Mental na Aviação Civil",
    slug: "avaliacao-psicologica-pilotos-anac",
    excerpt: "Entenda por que a avaliação psicológica é fundamental para garantir a segurança aérea e a aptidão de pilotos conforme requisitos da ANAC.",
    content: `A aviação civil é uma das atividades mais críticas e regulamentadas do mundo. Quando você embarca em um avião, confia sua vida a profissionais altamente treinados. Para garantir essa segurança, a Agência Nacional de Aviação Civil (ANAC) estabelece rigorosos critérios de seleção e avaliação de pilotos, incluindo a avaliação psicológica. Mas por que essa avaliação é tão importante?

## A RESPONSABILIDADE DO PILOTO

Um piloto não é apenas um operador de máquinas. Ele é responsável pela vida de centenas de pessoas, pela segurança da aeronave e pela integridade das operações aéreas. Essa responsabilidade exige não apenas conhecimento técnico e habilidades de voo, mas também estabilidade emocional, capacidade de tomada de decisão sob pressão e saúde mental adequada.

Situações de emergência em voo podem ocorrer a qualquer momento. Um piloto pode enfrentar falhas de equipamento, condições climáticas adversas, emergências médicas de passageiros ou outras situações críticas. Nessas circunstâncias, a capacidade de manter a calma, pensar com clareza e tomar decisões rápidas e corretas é absolutamente essencial.

## OS REQUISITOS PSICOLÓGICOS DA ANAC

A ANAC, seguindo as recomendações internacionais da ICAO (International Civil Aviation Organization), estabelece que candidatos a pilotos devem passar por uma avaliação psicológica completa. Essa avaliação não é apenas um formalismo burocrático – ela é um componente crítico do processo de seleção.

Os requisitos psicológicos incluem:

**Estabilidade Emocional:** O piloto deve demonstrar capacidade de manter o controle emocional em situações de stress, evitando reações impulsivas ou inadequadas.

**Capacidade Cognitiva:** Inclui atenção, concentração, memória, raciocínio lógico e capacidade de processamento rápido de informações – essencial para gerenciar múltiplos sistemas de aeronave simultaneamente.

**Aptidão para Trabalho em Equipe:** Pilotos trabalham com co-pilotos, comissários de bordo e equipes de terra. A capacidade de comunicação, cooperação e liderança é fundamental.

**Julgamento e Tomada de Decisão:** A capacidade de avaliar riscos, tomar decisões apropriadas e seguir procedimentos é crítica para a segurança operacional.

**Motivação e Atitude:** O candidato deve demonstrar motivação genuína para a carreira de piloto e atitude profissional adequada.

**Ausência de Transtornos Psicológicos Significativos:** A avaliação identifica qualquer transtorno mental que pudesse comprometer a segurança operacional.

## O PROCESSO DE AVALIAÇÃO PSICOLÓGICA

A avaliação psicológica para pilotos é um processo abrangente que vai muito além de um simples questionário. Envolve:

**Entrevista Clínica Estruturada:** O psicólogo realiza uma entrevista detalhada para compreender o histórico pessoal, educacional, profissional e de saúde mental do candidato.

**Testes Psicométricos Padronizados:** Incluem testes de personalidade, inteligência, aptidão cognitiva e avaliação de stress. Esses testes são validados internacionalmente e específicos para a aviação.

**Avaliação de Habilidades Cognitivas:** Testes que avaliam atenção, concentração, memória, raciocínio espacial e capacidade de processamento de informações.

**Simuladores e Testes Práticos:** Em alguns casos, podem incluir simuladores de voo para avaliar como o candidato responde a situações de stress simuladas.

**Análise de Comportamento:** Observação do comportamento durante as entrevistas e testes para identificar padrões de comportamento relevantes.

## POR QUE ESSA AVALIAÇÃO SALVA VIDAS

A história da aviação comercial mostra que muitos acidentes aéreos não ocorrem por falhas técnicas, mas por fatores humanos. Fadiga, stress, depressão, transtornos de ansiedade e outros problemas psicológicos podem comprometer a capacidade de um piloto de operar a aeronave com segurança.

A avaliação psicológica rigorosa:

- **Previne Acidentes:** Identificando candidatos que podem não ter a estabilidade emocional ou capacidade cognitiva necessária para operações aéreas seguras.

- **Protege Vidas:** Garantindo que apenas pilotos psicologicamente aptos estejam no comando de aeronaves comerciais.

- **Mantém Padrões Internacionais:** Alinhando-se com os requisitos da ICAO e garantindo consistência global na segurança aérea.

- **Promove Confiança Pública:** Aumentando a confiança dos passageiros na segurança da aviação civil.

## A IMPORTÂNCIA DA AVALIAÇÃO CONTÍNUA

É importante notar que a avaliação psicológica não é apenas para candidatos iniciais. Pilotos em atividade também passam por avaliações periódicas para garantir que continuam psicologicamente aptos. Mudanças na saúde mental, desenvolvimento de transtornos ou outros fatores podem afetar a aptidão ao longo da carreira.

## CONCLUSÃO

A avaliação psicológica para pilotos da ANAC não é um obstáculo burocrático – é uma medida essencial de segurança. Ela garante que apenas profissionais psicologicamente aptos, emocionalmente estáveis e cognitivamente capazes estejam no comando de aeronaves comerciais. 

Para candidatos a pilotos, passar por essa avaliação com sucesso é uma validação importante de sua aptidão para uma das profissões mais exigentes e responsáveis do mundo. Para o público viajante, é a garantia de que aqueles que operam seus voos foram rigorosamente avaliados e considerados aptos para essa responsabilidade crítica.

A segurança aérea é construída sobre múltiplas camadas de proteção, e a avaliação psicológica é uma das mais importantes.`,
    category: "Aviação Civil",
    isPublished: true,
    publishedAt: new Date(),
  });
  console.log("Artigo sobre avaliação psicológica para pilotos ANAC adicionado com sucesso!");
  process.exit(0);
}

addBlogPost().catch((error) => {
  console.error("Erro:", error);
  process.exit(1);
});

