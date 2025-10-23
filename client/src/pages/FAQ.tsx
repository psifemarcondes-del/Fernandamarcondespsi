import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const whatsappUrl = "https://wa.me/5511945501319?text=Olá%20Fernanda%2C%20tenho%20uma%20dúvida%20sobre%20os%20serviços.";

  const faqs = [
    {
      id: 1,
      pergunta: "Qual é a diferença entre Psicologia Clínica e Psicologia Jurídica?",
      resposta: "A Psicologia Clínica atua no tratamento de transtornos mentais e bem-estar psicológico do indivíduo. A Psicologia Jurídica aplica conhecimentos psicológicos em contextos legais, realizando avaliações, perícias e pareceres para fins judiciais. Fernanda Marcondes oferece ambas as modalidades.",
    },
    {
      id: 2,
      pergunta: "Como funciona a Assistência Técnica Judicial Independente?",
      resposta: "A Assistência Técnica Judicial Independente é realizada a pedido de uma das partes no processo (advogado ou cliente). A psicóloga realiza avaliações, entrevistas e elabora um parecer técnico que auxilia na defesa dos direitos da parte que a contratou, sempre respeitando princípios éticos.",
    },
    {
      id: 3,
      pergunta: "Qual é a diferença entre Assistência Técnica Independente e Perícia?",
      resposta: "Na Perícia, a psicóloga é designada pelo juiz e atua de forma imparcial para toda a Justiça. Na Assistência Técnica Independente, a psicóloga é contratada por uma das partes para defender seus interesses. Ambas exigem rigor técnico e fundamentação, mas com papéis diferentes no processo.",
    },
    {
      id: 4,
      pergunta: "Quanto tempo leva uma avaliação psicológica?",
      resposta: "O tempo varia conforme o tipo de avaliação. Geralmente, uma avaliação completa envolve 2 a 4 sessões de 1 a 2 horas cada, mais o tempo para análise de resultados e elaboração do parecer. Avaliações mais complexas podem levar mais tempo. Discutiremos o cronograma específico na consulta inicial.",
    },
    {
      id: 5,
      pergunta: "Qual é o custo de uma avaliação psicológica?",
      resposta: "Os valores variam conforme o tipo e complexidade da avaliação. Recomendamos agendar uma consulta inicial para discutir sua situação específica e receber um orçamento personalizado. Entre em contato via WhatsApp para maiores informações.",
    },
    {
      id: 6,
      pergunta: "Como agendar uma avaliação?",
      resposta: "Você pode agendar diretamente pelo WhatsApp (11 94550-1319) ou enviando um e-mail para contato@fernandamarcondespsicologa.com. Na consulta inicial, discutiremos suas necessidades, o tipo de avaliação adequado e os próximos passos.",
    },
    {
      id: 7,
      pergunta: "As avaliações são sigilosas?",
      resposta: "Sim, absolutamente. O sigilo profissional é um princípio fundamental da psicologia. Todas as informações coletadas durante as avaliações são confidenciais e protegidas. Os pareceres são entregues apenas às partes autorizadas conforme determinado judicialmente.",
    },
    {
      id: 8,
      pergunta: "Qual é a qualificação profissional de Fernanda Marcondes?",
      resposta: "Fernanda Marcondes é psicóloga especializada em Psicologia Jurídica com experiência comprovada em avaliações psicológicas, perícias e assistência técnica em processos judiciais. Sua expertise é reconhecida por advogados, juízes e profissionais do sistema jurídico.",
    },
    {
      id: 9,
      pergunta: "Posso usar a avaliação em múltiplos processos?",
      resposta: "Geralmente, uma avaliação é realizada para um contexto específico. Se você precisar usar os resultados em múltiplos processos, discuta isso na consulta inicial. Pode haver necessidade de avaliações adicionais ou adaptações conforme o contexto.",
    },
    {
      id: 10,
      pergunta: "Como funciona a avaliação para adoção intuito personae?",
      resposta: "A avaliação inclui entrevistas com os pais biológicos, análise da família adotante, avaliação do desenvolvimento da criança e análise dos vínculos afetivos. O parecer técnico fundamenta-se no princípio do melhor interesse da criança para auxiliar a Justiça na decisão.",
    },
    {
      id: 11,
      pergunta: "Quais testes psicológicos são utilizados?",
      resposta: "Utilizamos diversos testes validados internacionalmente, incluindo: EDE-A, ISSL-R, RAVLT, CAT-H, IFVD e outros conforme necessário. A seleção de testes depende do tipo de avaliação e dos objetivos específicos.",
    },
    {
      id: 12,
      pergunta: "Quanto tempo leva para receber o parecer?",
      resposta: "Após a conclusão das avaliações, geralmente o parecer fica pronto em 2 a 4 semanas, dependendo da complexidade. Prazos mais curtos podem ser negociados conforme necessidade processual. Discutiremos o cronograma na consulta inicial.",
    },
  ];

  const toggleExpanded = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Perguntas Frequentes</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Encontre respostas para as dúvidas mais comuns sobre nossos serviços de avaliação psicológica e assistência técnica judicial.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <Card
              key={faq.id}
              className="card-premium cursor-pointer hover:shadow-md transition-shadow overflow-hidden"
              onClick={() => toggleExpanded(faq.id)}
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-primary pr-4">
                      {faq.pergunta}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-accent flex-shrink-0 transition-transform duration-300 ${
                      expandedId === faq.id ? "transform rotate-180" : ""
                    }`}
                  />
                </div>

                {expandedId === faq.id && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-foreground leading-relaxed">
                      {faq.resposta}
                    </p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Help Section */}
        <div className="mt-16 max-w-3xl mx-auto">
          <Card className="card-premium bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-primary mb-4">Não encontrou sua resposta?</h2>
              <p className="text-foreground mb-6">
                Se sua dúvida não está entre as perguntas frequentes, entre em contato conosco. Estamos aqui para ajudar!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Button className="bg-green-600 hover:bg-green-700 w-full sm:w-auto">
                    Conversar no WhatsApp
                  </Button>
                </a>
                <a href="mailto:contato@fernandamarcondespsicologa.com">
                  <Button variant="outline" className="w-full sm:w-auto">
                    Enviar E-mail
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Categories Info */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-primary mb-8 text-center">Categorias de Perguntas</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="card-premium text-center">
              <CardContent className="p-6">
                <div className="text-4xl mb-4">📋</div>
                <h3 className="font-semibold text-primary mb-2">Serviços</h3>
                <p className="text-sm text-secondary-dark">
                  Dúvidas sobre tipos de avaliação e assistência técnica
                </p>
              </CardContent>
            </Card>
            <Card className="card-premium text-center">
              <CardContent className="p-6">
                <div className="text-4xl mb-4">⏱️</div>
                <h3 className="font-semibold text-primary mb-2">Processo</h3>
                <p className="text-sm text-secondary-dark">
                  Informações sobre agendamento e cronograma
                </p>
              </CardContent>
            </Card>
            <Card className="card-premium text-center">
              <CardContent className="p-6">
                <div className="text-4xl mb-4">🔒</div>
                <h3 className="font-semibold text-primary mb-2">Confidencialidade</h3>
                <p className="text-sm text-secondary-dark">
                  Sigilo profissional e proteção de dados
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Fernanda Marcondes Psicóloga. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

