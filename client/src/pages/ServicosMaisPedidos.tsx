import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, Phone } from "lucide-react";
import { Link } from "wouter";

export default function ServicosMaisPedidos() {
  const whatsappUrl = "https://wa.me/5511945501319?text=Olá%20Fernanda%2C%20gostaria%20de%20agendar%20uma%20consulta.";

  const servicos = [
    {
      id: 1,
      titulo: "Avaliação Psicológica para Pilotos (ANAC)",
      descricao: "Avaliação especializada para candidatos a pilotos conforme requisitos da Agência Nacional de Aviação Civil.",
      detalhes: [
        "Avaliação de aptidão psicológica",
        "Testes de personalidade e capacidade cognitiva",
        "Parecer técnico para ANAC",
        "Documentação completa e fundamentada",
      ],
      icone: "✈️",
    },
    {
      id: 2,
      titulo: "Avaliação Psicológica para Interdição",
      descricao: "Avaliação completa da capacidade mental para processos de interdição judicial.",
      detalhes: [
        "Avaliação de capacidade mental",
        "Análise de funcionalidade psicológica",
        "Parecer técnico para Justiça",
        "Acompanhamento processual",
      ],
      icone: "⚖️",
    },
    {
      id: 3,
      titulo: "Avaliação Psicológica para INSS",
      descricao: "Avaliação para afastamento por motivos psicológicos junto ao INSS.",
      detalhes: [
        "Avaliação de incapacidade psicológica",
        "Documentação conforme requisitos INSS",
        "Parecer técnico fundamentado",
        "Suporte em processos administrativos",
      ],
      icone: "📋",
    },
    {
      id: 4,
      titulo: "Avaliação Psicológica para Concursos",
      descricao: "Comprovação de aptidão psicológica para tomar posse em concursos públicos.",
      detalhes: [
        "Avaliação de aptidão psicológica",
        "Testes psicométricos",
        "Parecer técnico para órgão público",
        "Certificação de aptidão",
      ],
      icone: "📚",
    },
    {
      id: 5,
      titulo: "Avaliação de Adoção Intuito Personae",
      descricao: "Avaliação especializada em casos de adoção dirigida ou consensual.",
      detalhes: [
        "Avaliação da dinâmica familiar",
        "Análise de vínculos afetivos",
        "Parecer sobre melhor interesse da criança",
        "Suporte em regularização judicial",
      ],
      icone: "👨‍👩‍👧",
    },
  ];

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Serviços Mais Pedidos</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Conheça as avaliações psicológicas especializadas mais solicitadas por advogados, clientes e órgãos públicos.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid gap-8">
          {servicos.map((servico) => (
            <Card key={servico.id} className="card-premium hover:shadow-lg transition-shadow overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/4 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center p-8">
                  <div className="text-6xl">{servico.icone}</div>
                </div>
                <div className="md:w-3/4 p-8">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-2xl text-primary">{servico.titulo}</CardTitle>
                    <CardDescription className="text-base mt-2">{servico.descricao}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-foreground">O que está incluído:</h4>
                      <ul className="space-y-2">
                        {servico.detalhes.map((detalhe, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-accent font-bold mt-1">✓</span>
                            <span className="text-foreground">{detalhe}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <Card className="card-premium">
            <CardHeader>
              <CardTitle className="text-primary">Processo de Avaliação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">1. Consulta Inicial</h4>
                <p className="text-secondary-dark">Entendimento das necessidades e esclarecimento de dúvidas.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">2. Avaliação Completa</h4>
                <p className="text-secondary-dark">Realização de testes, entrevistas e análises psicológicas.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">3. Parecer Técnico</h4>
                <p className="text-secondary-dark">Elaboração de documento fundamentado para fins judiciais ou administrativos.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">4. Suporte Processual</h4>
                <p className="text-secondary-dark">Acompanhamento e suporte durante o processo judicial ou administrativo.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="card-premium">
            <CardHeader>
              <CardTitle className="text-primary">Por Que Escolher Fernanda Marcondes?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-accent text-xl">✓</span>
                <div>
                  <h4 className="font-semibold text-foreground">Especialização</h4>
                  <p className="text-secondary-dark">Expertise em psicologia jurídica e avaliações especializadas.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-accent text-xl">✓</span>
                <div>
                  <h4 className="font-semibold text-foreground">Precisão Técnica</h4>
                  <p className="text-secondary-dark">Pareceres fundamentados que atendem às exigências do Direito.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-accent text-xl">✓</span>
                <div>
                  <h4 className="font-semibold text-foreground">Ética Profissional</h4>
                  <p className="text-secondary-dark">Compromisso com princípios éticos e sigilo profissional.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-accent text-xl">✓</span>
                <div>
                  <h4 className="font-semibold text-foreground">Confiabilidade</h4>
                  <p className="text-secondary-dark">Reconhecida por advogados, juízes e profissionais do sistema jurídico.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-primary to-primary-light rounded-xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Pronto para Agendar sua Avaliação?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Entre em contato conosco para discutir sua situação e agendar uma consulta especializada.
          </p>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button className="bg-accent hover:bg-accent-light text-primary font-bold px-8 py-3">
              <Phone className="w-5 h-5 mr-2" />
              Agendar via WhatsApp
            </Button>
          </a>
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

