import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { MessageSquare, BookOpen, HelpCircle, Award, Mail, LogOut } from "lucide-react";
import { Link } from "wouter";

export default function Admin() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"testimonials" | "blog" | "faq" | "services" | "contacts">("testimonials");

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Acesso Negado</CardTitle>
            <CardDescription>Você não tem permissão para acessar esta página.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/">
              <Button className="w-full">Voltar para Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Painel de Administração</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">{user.name || user.email}</span>
            <Button variant="outline" size="sm" onClick={() => logout()}>
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          <TabButton
            icon={<MessageSquare className="w-4 h-4" />}
            label="Depoimentos"
            isActive={activeTab === "testimonials"}
            onClick={() => setActiveTab("testimonials")}
          />
          <TabButton
            icon={<BookOpen className="w-4 h-4" />}
            label="Blog"
            isActive={activeTab === "blog"}
            onClick={() => setActiveTab("blog")}
          />
          <TabButton
            icon={<HelpCircle className="w-4 h-4" />}
            label="FAQ"
            isActive={activeTab === "faq"}
            onClick={() => setActiveTab("faq")}
          />
          <TabButton
            icon={<Award className="w-4 h-4" />}
            label="Serviços"
            isActive={activeTab === "services"}
            onClick={() => setActiveTab("services")}
          />
          <TabButton
            icon={<Mail className="w-4 h-4" />}
            label="Contatos"
            isActive={activeTab === "contacts"}
            onClick={() => setActiveTab("contacts")}
          />
        </div>

        {/* Content */}
        {activeTab === "testimonials" && <TestimonialsSection />}
        {activeTab === "blog" && <BlogSection />}
        {activeTab === "faq" && <FaqSection />}
        {activeTab === "services" && <ServicesSection />}
        {activeTab === "contacts" && <ContactsSection />}
      </div>
    </div>
  );
}

function TabButton({
  icon,
  label,
  isActive,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition whitespace-nowrap ${
        isActive ? "bg-blue-600 text-white" : "bg-white text-slate-600 hover:bg-slate-100"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function TestimonialsSection() {
  const { data: testimonials = [] } = trpc.testimonials.all.useQuery();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Depoimentos</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600">
          {showForm ? "Cancelar" : "+ Novo Depoimento"}
        </Button>
      </div>

      {showForm && <TestimonialForm onSuccess={() => setShowForm(false)} />}

      <div className="grid gap-4">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{testimonial.clientName}</CardTitle>
                  <CardDescription>{testimonial.clientRole}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Editar
                  </Button>
                  <Button variant="destructive" size="sm">
                    Deletar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">"{testimonial.content}"</p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500">Avaliação: {testimonial.rating} ⭐</span>
                <span className={`text-xs px-2 py-1 rounded ${testimonial.isPublished ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
                  {testimonial.isPublished ? "Publicado" : "Rascunho"}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function TestimonialForm({ onSuccess }: { onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    clientName: "",
    clientRole: "",
    content: "",
    rating: 5,
    isPublished: false,
  });

  const createMutation = trpc.testimonials.create.useMutation({
    onSuccess: () => {
      setFormData({ clientName: "", clientRole: "", content: "", rating: 5, isPublished: false });
      onSuccess();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Novo Depoimento</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Nome do Cliente</label>
            <input
              type="text"
              value={formData.clientName}
              onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Profissão/Cargo</label>
            <input
              type="text"
              value={formData.clientRole}
              onChange={(e) => setFormData({ ...formData, clientRole: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Depoimento</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={4}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Avaliação (1-5)</label>
            <input
              type="number"
              min="1"
              max="5"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="published"
              checked={formData.isPublished}
              onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="published" className="text-sm font-medium text-slate-900">
              Publicar
            </label>
          </div>
          <Button type="submit" className="w-full bg-blue-600" disabled={createMutation.isPending}>
            {createMutation.isPending ? "Salvando..." : "Salvar Depoimento"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function BlogSection() {
  const { data: posts = [] } = trpc.blog.all.useQuery();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Posts de Blog</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600">
          {showForm ? "Cancelar" : "+ Novo Post"}
        </Button>
      </div>

      {showForm && <BlogForm onSuccess={() => setShowForm(false)} />}

      <div className="grid gap-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                  <CardDescription>{post.category}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Editar
                  </Button>
                  <Button variant="destructive" size="sm">
                    Deletar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">{post.excerpt}</p>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-1 rounded ${post.isPublished ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
                  {post.isPublished ? "Publicado" : "Rascunho"}
                </span>
                {post.publishedAt && (
                  <span className="text-xs text-slate-500">
                    {new Date(post.publishedAt).toLocaleDateString("pt-BR")}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function BlogForm({ onSuccess }: { onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    imageUrl: "",
    isPublished: false,
  });

  const createMutation = trpc.blog.create.useMutation({
    onSuccess: () => {
      setFormData({ title: "", slug: "", excerpt: "", content: "", category: "", imageUrl: "", isPublished: false });
      onSuccess();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      ...formData,
      publishedAt: formData.isPublished ? new Date() : undefined,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Novo Post de Blog</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Título</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Slug (URL)</label>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Resumo</label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={2}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Conteúdo</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={6}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Categoria</label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="published"
              checked={formData.isPublished}
              onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="published" className="text-sm font-medium text-slate-900">
              Publicar
            </label>
          </div>
          <Button type="submit" className="w-full bg-blue-600" disabled={createMutation.isPending}>
            {createMutation.isPending ? "Salvando..." : "Salvar Post"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function FaqSection() {
  const { data: faqs = [] } = trpc.faq.all.useQuery();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Perguntas Frequentes</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600">
          {showForm ? "Cancelar" : "+ Nova FAQ"}
        </Button>
      </div>

      {showForm && <FaqForm onSuccess={() => setShowForm(false)} />}

      <div className="grid gap-4">
        {faqs.map((faq) => (
          <Card key={faq.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                  <CardDescription>{faq.category}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Editar
                  </Button>
                  <Button variant="destructive" size="sm">
                    Deletar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">{faq.answer}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function FaqForm({ onSuccess }: { onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
    category: "",
    order: 0,
    isPublished: true,
  });

  const createMutation = trpc.faq.create.useMutation({
    onSuccess: () => {
      setFormData({ question: "", answer: "", category: "", order: 0, isPublished: true });
      onSuccess();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nova Pergunta Frequente</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Pergunta</label>
            <input
              type="text"
              value={formData.question}
              onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Resposta</label>
            <textarea
              value={formData.answer}
              onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={4}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Categoria</label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button type="submit" className="w-full bg-blue-600" disabled={createMutation.isPending}>
            {createMutation.isPending ? "Salvando..." : "Salvar FAQ"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function ServicesSection() {
  const { data: servicesList = [] } = trpc.services.all.useQuery();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Serviços</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600">
          {showForm ? "Cancelar" : "+ Novo Serviço"}
        </Button>
      </div>

      {showForm && <ServiceForm onSuccess={() => setShowForm(false)} />}

      <div className="grid gap-4">
        {servicesList.map((service) => (
          <Card key={service.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="text-2xl">{service.icon}</span>
                    {service.title}
                  </CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Editar
                  </Button>
                  <Button variant="destructive" size="sm">
                    Deletar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ServiceForm({ onSuccess }: { onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    description: "",
    icon: "📋",
    order: 0,
    isPublished: true,
  });

  const createMutation = trpc.services.create.useMutation({
    onSuccess: () => {
      setFormData({ title: "", slug: "", description: "", icon: "📋", order: 0, isPublished: true });
      onSuccess();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Novo Serviço</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Título</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Slug</label>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Descrição</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={4}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">Ícone (emoji)</label>
            <input
              type="text"
              value={formData.icon}
              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              maxLength={2}
            />
          </div>
          <Button type="submit" className="w-full bg-blue-600" disabled={createMutation.isPending}>
            {createMutation.isPending ? "Salvando..." : "Salvar Serviço"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function ContactsSection() {
  const { data: contacts = [] } = trpc.contact.list.useQuery();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Mensagens de Contato</h2>

      <div className="grid gap-4">
        {contacts.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-500">Nenhuma mensagem de contato ainda.</p>
            </CardContent>
          </Card>
        ) : (
          contacts.map((contact) => (
            <Card key={contact.id} className={contact.isRead ? "" : "border-blue-500"}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{contact.name}</CardTitle>
                    <CardDescription>{contact.email}</CardDescription>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${contact.isRead ? "bg-gray-100 text-gray-700" : "bg-blue-100 text-blue-700"}`}>
                    {contact.isRead ? "Lido" : "Não lido"}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  {contact.phone && <p className="text-sm text-slate-600"><strong>Telefone:</strong> {contact.phone}</p>}
                  {contact.serviceType && <p className="text-sm text-slate-600"><strong>Serviço:</strong> {contact.serviceType}</p>}
                  <p className="text-sm text-slate-600"><strong>Assunto:</strong> {contact.subject}</p>
                </div>
                <p className="text-slate-600 mb-4">{contact.message}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{new Date(contact.createdAt).toLocaleDateString("pt-BR")}</span>
                  {!contact.isRead && <Button size="sm" variant="outline">Marcar como lido</Button>}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

