import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE } from "@/const";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Star, MessageSquare, BookOpen, Award, ChevronRight, Phone, Mail } from "lucide-react";

/**
 * Professional landing page for Fernanda Marcondes' psychology practice
 */
export default function Home() {
  const { user } = useAuth();
  const { data: services = [] } = trpc.services.list.useQuery();
  const { data: testimonials = [] } = trpc.testimonials.list.useQuery();
  const { data: blogPosts = [] } = trpc.blog.list.useQuery();

  const whatsappNumber = "5511945501319";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá%20Fernanda%2C%20gostaria%20de%20agendar%20uma%20consulta.`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {APP_LOGO && <img src={APP_LOGO} alt="Logo" className="h-10 w-10 rounded-lg" />}
            <span className="font-bold text-lg text-slate-900">{APP_TITLE}</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#servicos" className="text-slate-600 hover:text-slate-900 transition">
              Serviços
            </a>
            <a href="/testes" className="text-slate-600 hover:text-slate-900 transition">
              Testes
            </a>
            <a href="/faq" className="text-slate-600 hover:text-slate-900 transition">
              FAQ
            </a>
            <a href="#sobre" className="text-slate-600 hover:text-slate-900 transition">
              Sobre
            </a>
            <a href="#depoimentos" className="text-slate-600 hover:text-slate-900 transition">
              Depoimentos
            </a>
            <a href="#blog" className="text-slate-600 hover:text-slate-900 transition">
              Blog
            </a>
            <a href="#contato" className="text-slate-600 hover:text-slate-900 transition">
              Contato
            </a>
          </div>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button className="bg-green-600 hover:bg-green-700">
              <Phone className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Psicologia Jurídica com <span className="text-blue-600">Excelência Técnica</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Assistência técnica especializada em processos judiciais, avaliações psicológicas precisas e pareceres fundamentados que contribuem para decisões judiciais justas e equitativas.
            </p>
            <div className="flex gap-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  <Phone className="w-5 h-5 mr-2" />
                  Agendar Consulta
                </Button>
              </a>
              <a href="/servicos-mais-pedidos">
                <Button size="lg" variant="outline">
                  Serviços Mais Pedidos
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-12 h-96 flex items-center justify-center">
              <div className="text-center">
                <Award className="w-24 h-24 text-blue-600 mx-auto mb-4" />
                <p className="text-slate-600 text-lg font-semibold">Psicóloga Especializada em Psicologia Jurídica</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Serviços Oferecidos</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Soluções especializadas em psicologia clínica e assistência técnica judicial
            </p>
          </div>

          {services.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service) => (
                <Card key={service.id} className="bg-slate-800 border-slate-700 hover:border-blue-500 transition">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <span className="text-2xl">{service.icon || "📋"}</span>
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {/* Default services */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 text-blue-400" />
                    Psicologia Clínica
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300">
                    Atendimento clínico especializado para avaliação, diagnóstico e tratamento de questões psicológicas.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Award className="w-6 h-6 text-purple-400" />
                    Assistência Técnica Judicial
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300">
                    Avaliações especializadas em processos judiciais, perícias psicológicas e pareceres técnicos fundamentados.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-green-400" />
                    Consultoria Jurídica
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300">
                    Consultoria especializada para advogados e profissionais do sistema jurídico em questões psicológicas.
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12 h-96 flex items-center justify-center">
            <div className="text-center">
              <Award className="w-24 h-24 text-blue-600 mx-auto mb-4" />
              <p className="text-slate-600 text-lg font-semibold">Fernanda Marcondes</p>
              <p className="text-slate-500">Psicóloga Especializada</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Sobre a Psicóloga</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Atuação Especializada</h3>
                <p className="text-slate-600">
                  A psicóloga Fernanda Marcondes oferece serviços de assistência técnica em processos judiciais, incluindo avaliações de risco, capacidade jurídica e análises psicojurídicas que auxiliam na tomada de decisões judiciais. Seu trabalho é fundamentado em princípios éticos e na precisão técnica, contribuindo para a justiça com confiabilidade.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Psicologia na Justiça</h3>
                <p className="text-slate-600">
                  Com uma abordagem ética e técnica, Fernanda Marcondes busca oferecer pareceres e avaliações que atendam às exigências do Direito, garantindo respaldo técnico para decisões judiciais. Sua expertise é uma valiosa ferramenta para advogados, juízes e demais profissionais do sistema jurídico.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Consultoria Jurídica</h3>
                <p className="text-slate-600">
                  A profissional também realiza consultorias jurídicas, propondo avaliações especializadas, perícias psicológicas e pareceres fundamentados que contribuem para a compreensão aprofundada dos aspectos psíquicos envolvidos em processos judiciais, promovendo justiça e equidade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section id="depoimentos" className="bg-slate-50 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Depoimentos de Clientes</h2>
              <p className="text-xl text-slate-600">Veja o que nossos clientes e parceiros dizem</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="hover:shadow-lg transition">
                  <CardHeader>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(testimonial.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <CardTitle className="text-slate-900">{testimonial.clientName}</CardTitle>
                    <CardDescription>{testimonial.clientRole}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 italic">"{testimonial.content}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Section */}
      {blogPosts.length > 0 && (
        <section id="blog" className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Blog de Notícias</h2>
            <p className="text-xl text-slate-600">Artigos e insights sobre psicologia jurídica</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.slice(0, 3).map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="cursor-pointer hover:shadow-lg transition h-full">
                  {post.imageUrl && (
                    <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden">
                      <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <CardHeader>
                    <CardDescription>{post.category}</CardDescription>
                    <CardTitle className="text-slate-900">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">{post.excerpt}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Pronto para Agendar uma Consulta?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Entre em contato conosco via WhatsApp ou preencha o formulário de contato para agendar sua consulta.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
                <Phone className="w-5 h-5 mr-2" />
                WhatsApp: (11) 94550-1319
              </Button>
            </a>
            <a href="#contato">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                <Mail className="w-5 h-5 mr-2" />
                Enviar Mensagem
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Entre em Contato</h2>
          <p className="text-center text-slate-600 mb-12">
            Preencha o formulário abaixo e entraremos em contato em breve.
          </p>

          <ContactForm />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-50 py-20" id="faq">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Perguntas Frequentes</h2>
          <FaqSection />
          <div className="text-center mt-12">
            <a href="/faq">
              <Button className="bg-primary hover:bg-primary-dark text-white">Ver Todas as Perguntas</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-white mb-4">Sobre</h3>
              <p className="text-sm">Psicóloga especializada em assistência técnica judicial e psicologia clínica.</p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Serviços</h3>
              <ul className="text-sm space-y-2">
                <li><a href="#servicos" className="hover:text-white transition">Psicologia Clínica</a></li>
                <li><a href="#servicos" className="hover:text-white transition">Assistência Técnica</a></li>
                <li><a href="#servicos" className="hover:text-white transition">Consultoria</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Contato</h3>
              <ul className="text-sm space-y-2">
                <li><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">WhatsApp</a></li>
                <li><a href="mailto:contato@fernandamarcondespsicologa.com" className="hover:text-white transition">Email</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Redes Sociais</h3>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white transition">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition">LinkedIn</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 text-center text-sm">
            <p>&copy; 2024 Fernanda Marcondes Psicóloga. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/**
 * Contact Form Component
 */
function ContactForm() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    serviceType: "",
  });
  const [submitted, setSubmitted] = React.useState(false);

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "", serviceType: "" });
      setTimeout(() => setSubmitted(false), 5000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitted && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
          ✓ Mensagem enviada com sucesso! Entraremos em contato em breve.
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Nome *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Seu nome"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="seu@email.com"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Telefone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="(11) 9 9999-9999"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Tipo de Serviço</label>
          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Selecione um serviço</option>
            <option value="Psicologia Clínica">Psicologia Clínica</option>
            <option value="Assistência Técnica Judicial">Assistência Técnica Judicial</option>
            <option value="Consultoria Jurídica">Consultoria Jurídica</option>
            <option value="Outro">Outro</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-900 mb-2">Assunto *</label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Assunto da sua mensagem"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-900 mb-2">Mensagem *</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Descreva sua solicitação..."
        />
      </div>

      <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700" disabled={submitMutation.isPending}>
        {submitMutation.isPending ? "Enviando..." : "Enviar Mensagem"}
      </Button>
    </form>
  );
}

/**
 * FAQ Section Component
 */
function FaqSection() {
  const { data: faqItems = [] } = trpc.faq.list.useQuery();
  const [expandedId, setExpandedId] = React.useState<number | null>(null);

  if (faqItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        {/* Default FAQ items */}
        {[
          {
            id: 1,
            question: "Qual é o processo para solicitar assistência técnica judicial?",
            answer: "O processo começa com uma consulta inicial para entender suas necessidades. Após isso, realizamos uma avaliação completa e elaboramos um parecer técnico fundamentado que atenda às exigências do Direito.",
          },
          {
            id: 2,
            question: "Quanto tempo leva para receber um laudo pericial?",
            answer: "O tempo varia conforme a complexidade do caso. Geralmente, um laudo simples leva entre 2 a 4 semanas. Casos mais complexos podem levar mais tempo. Discutiremos prazos específicos durante a consulta inicial.",
          },
          {
            id: 3,
            question: "Como funciona a avaliação de alienação parental?",
            answer: "A avaliação envolve entrevistas detalhadas com as partes envolvidas, análise de documentação relevante e aplicação de instrumentos psicológicos validados. O resultado é um parecer técnico que auxilia na tomada de decisões judiciais.",
          },
          {
            id: 4,
            question: "Posso agendar uma consulta online?",
            answer: "Sim! Oferecemos consultas online para sua conveniência. Você pode agendar diretamente pelo WhatsApp ou preenchendo o formulário de contato.",
          },
        ].map((item) => (
          <FaqItem
            key={item.id}
            id={item.id}
            question={item.question}
            answer={item.answer}
            isExpanded={expandedId === item.id}
            onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqItems.map((item) => (
        <FaqItem
          key={item.id}
          id={item.id}
          question={item.question}
          answer={item.answer}
          isExpanded={expandedId === item.id}
          onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
        />
      ))}
    </div>
  );
}

/**
 * FAQ Item Component
 */
function FaqItem({
  id,
  question,
  answer,
  isExpanded,
  onToggle,
}: {
  id: number;
  question: string;
  answer: string;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 text-left font-semibold text-slate-900 hover:bg-slate-100 transition flex items-center justify-between"
      >
        {question}
        <ChevronRight className={`w-5 h-5 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
      </button>
      {isExpanded && <div className="px-6 py-4 bg-slate-50 text-slate-600 border-t border-slate-200">{answer}</div>}
    </div>
  );
}

import React from "react";

