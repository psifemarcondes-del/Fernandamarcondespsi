import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft } from "lucide-react";
import { Link } from "wouter";

export default function Testes() {
  const testes = [
    {
      id: 1,
      nome: "Escala de Desregulação Emocional (EDE-A)",
      descricao: "Avaliação de dificuldades no controle emocional e regulação afetiva em adultos.",
      aplicacoes: ["Transtornos de humor", "Ansiedade", "Impulsividade"],
    },
    {
      id: 2,
      nome: "Inventário de Sintomas de Stress para Adultos de Lipp (ISSL-R)",
      descricao: "Instrumento para avaliação de sintomas de stress em adultos, identificando fases e manifestações.",
      aplicacoes: ["Avaliação de stress", "Burnout", "Adaptação psicológica"],
    },
    {
      id: 3,
      nome: "Teste de Aprendizagem Auditivo-Verbal de Rey (RAVLT)",
      descricao: "Avaliação de memória verbal, aprendizagem e capacidade de retenção de informações.",
      aplicacoes: ["Avaliação cognitiva", "Memória", "Demência"],
    },
    {
      id: 4,
      nome: "Técnica de Apercepção Infantil (CAT-H)",
      descricao: "Teste projetivo para avaliação de dinâmica psicológica, conflitos e funcionamento emocional em crianças.",
      aplicacoes: ["Avaliação infantil", "Dinâmica familiar", "Traumas"],
    },
    {
      id: 5,
      nome: "Inventário de Frases no Diagnóstico de Violência Doméstica (IFVD)",
      descricao: "Instrumento especializado para identificação e avaliação de violência doméstica e relacionamentos abusivos.",
      aplicacoes: ["Violência doméstica", "Relações familiares", "Proteção"],
    },
    {
      id: 6,
      nome: "Emissão de CMA (Certificado Médico de Aptidão)",
      descricao: "Emissão de certificados de aptidão psicológica para 2ª, 4ª e 5ª classes conforme requisitos legais.",
      aplicacoes: ["Aptidão profissional", "Segurança do trabalho", "Certificação"],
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Testes Psicológicos Realizados</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Conheça os principais instrumentos psicológicos utilizados em nossas avaliações especializadas.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid gap-8">
          {testes.map((teste) => (
            <Card key={teste.id} className="card-premium hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">{teste.nome}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground text-lg">{teste.descricao}</p>
                
                <div>
                  <h4 className="font-semibold text-primary mb-3">Aplicações:</h4>
                  <div className="flex flex-wrap gap-2">
                    {teste.aplicacoes.map((app, idx) => (
                      <span
                        key={idx}
                        className="bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-primary to-primary-light rounded-xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Precisa de uma Avaliação Psicológica?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Entre em contato conosco para agendar uma consulta e conhecer qual teste é mais adequado para sua situação.
          </p>
          <a href="https://wa.me/5511945501319?text=Olá%20Fernanda%2C%20gostaria%20de%20agendar%20uma%20avaliação%20psicológica." target="_blank" rel="noopener noreferrer">
            <Button className="bg-accent hover:bg-accent-light text-primary font-bold px-8 py-3">
              Agendar Avaliação via WhatsApp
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

