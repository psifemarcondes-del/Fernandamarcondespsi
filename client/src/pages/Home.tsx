import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, Phone, Mail } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";

export default function Home() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = "https://wa.me/5511945501319?text=Olá%20Fernanda%2C%20gostaria%20de%20agendar%20uma%20consulta.";

  const createContactMutation = trpc.contact.submit.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createContactMutation.mutateAsync({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      });
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const services = [
    {
      title: "Perícias e Avaliações",
      items: [
        "Avaliação psicológica para pilotos (ANAC)",
        "Avaliação psicológica para interdição",
        "Avaliação de alienação parental",
      ],
    },
    {
      title: "Empresas e Escritórios",
      items: [
        "Laudos e documentos",
        "Acompanhamento em processos",
        "Assistência técnica judicial",
      ],
    },
    {
      title: "Laudos e Documentos",
      items: [
        "Perícia INSS",
        "Afastamento por motivos psicológicos",
        "Certificação de aptidão",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header - Azul Petróleo */}
      <nav className="sticky top-0 z-50 bg-primary text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {APP_LOGO && <img src={APP_LOGO} alt="Logo" className="h-10 w-10 rounded" />}
              <span className="text-2xl font-serif font-bold">Psicóloga</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#servicos" className="text-white hover:text-accent transition">
                Perícias e Avaliações
              </a>
              <a href="#empresas" className="text-white hover:text-accent transition">
                Empresas e Escritórios
              </a>
              <a href="#laudos" className="text-white hover:text-accent transition">
                Laudos e Documentos
              </a>
            </div>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button className="bg-accent hover:bg-accent-light text-primary font-bold">
                <Phone className="w-4 h-4 mr-2" />
                Agendar
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Branco Gelo */}
      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-6">
                Psicóloga
              </h1>
              <p className="text-xl text-foreground mb-8 leading-relaxed">
                Atendimento a advogados, empresas e perícias
              </p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button className="bg-accent hover:bg-accent-light text-primary font-bold text-lg px-8 py-3">
                  AGENDAR CONSULTA
                </Button>
              </a>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md h-96 bg-gradient-to-br from-secondary to-secondary-dark rounded-lg shadow-lg flex items-center justify-center">
                <div className="text-center text-secondary-dark">
                  <p className="text-sm">Foto profissional</p>
                  <p className="text-xs mt-2">Tons frios e neutros</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-background py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {services.map((service, idx) => (
              <div key={idx} id={["servicos", "empresas", "laudos"][idx]}>
                <h3 className="text-2xl font-serif font-bold text-primary mb-6 uppercase tracking-wide">
                  {service.title}
                </h3>
                <ul className="space-y-4">
                  {service.items.map((item, i) => (
                    <li key={i} className="text-foreground leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-background py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                Contato Profissional
              </h2>
              <p className="text-lg text-foreground mb-8 leading-relaxed">
                Entre em contato para agendar uma consulta ou saber mais sobre os serviços.
              </p>
              <div className="space-y-4">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Button className="bg-accent hover:bg-accent-light text-primary font-bold w-full md:w-auto">
                    ENTRAR EM CONTATO
                  </Button>
                </a>
              </div>
            </div>
            <div className="bg-secondary rounded-lg p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                {submitted && (
                  <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                    ✓ Mensagem enviada com sucesso!
                  </div>
                )}
                <input
                  type="text"
                  name="name"
                  placeholder="Nome"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded bg-background text-foreground"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded bg-background text-foreground"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Telefone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border rounded bg-background text-foreground"
                />
                <textarea
                  name="message"
                  placeholder="Mensagem"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2 border border-border rounded bg-background text-foreground"
                />
                <Button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold">
                  Enviar Mensagem
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Azul Petróleo */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 Fernanda Marcondes Psicóloga. Todos os direitos reservados.</p>
          <p className="text-sm mt-2 text-white/80">Atendimento especializado em psicologia jurídica</p>
        </div>
      </footer>
    </div>
  );
}

