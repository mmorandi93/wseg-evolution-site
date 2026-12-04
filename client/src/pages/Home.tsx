import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Check,
  ChevronDown,
  CircuitBoard,
  Clock3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MonitorCog,
  Phone,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";

const WHATSAPP = "5516992887987";
const whatsappBase = `https://wa.me/${WHATSAPP}`;

const services = [
  {
    icon: Camera,
    number: "01",
    title: "Câmeras e segurança eletrônica",
    description: "Projeto e instalação de câmeras para casas e empresas.",
    accent: "lime",
  },
  {
    icon: CircuitBoard,
    number: "02",
    title: "Instalação e manutenção elétrica",
    description: "Pontos, circuitos e reparos em casas e empresas.",
    accent: "aqua",
  },
  {
    icon: MonitorCog,
    number: "03",
    title: "Manutenção de computadores",
    description: "Reparo de computadores, notebooks, impressoras e periféricos.",
    accent: "sand",
  },
];

const benefits = [
  ["Atendimento próximo", "Você fala com quem entende do serviço, sem respostas genéricas."],
  ["Uma equipe para várias necessidades", "Mais praticidade para resolver segurança, elétrica e tecnologia."],
  ["Compromisso com o acabamento", "Organização, orientação e atenção aos detalhes em cada visita."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [form, setForm] = useState({
    name: "",
    service: "",
    property: "",
    description: "",
    contact: "WhatsApp",
  });

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  const updateForm = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleQuoteSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      "Olá, Wseg Evolution! Gostaria de solicitar um orçamento.",
      form.name && `Nome: ${form.name}`,
      form.service && `Serviço: ${form.service}`,
      form.property && `Tipo de imóvel: ${form.property}`,
      form.description && `O que preciso: ${form.description}`,
      `Prefiro retorno por: ${form.contact}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${whatsappBase}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const openWhatsApp = (text: string) => {
    window.open(`${whatsappBase}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#inicio" aria-label="Wseg Evolution, início" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark" aria-hidden="true">W</span>
            <span>Wseg <strong>Evolution</strong></span>
          </a>
          <button ref={menuButtonRef} className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((current) => !current)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav id="main-navigation" className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
            <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
            <a href="#avaliacoes" onClick={() => setMenuOpen(false)}>Avaliações</a>
            <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
            <a className="button button-small button-dark nav-cta" href="#orcamento" onClick={() => setMenuOpen(false)}>Montar orçamento <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero-aurora aurora-one" aria-hidden="true" />
          <div className="hero-aurora aurora-two" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="status-dot" aria-hidden="true" /> Atendimento em São Carlos</p>
              <h1>Proteção inteligente para o que importa.</h1>
              <p className="hero-lead">Conte o que você precisa. A Wseg organiza os detalhes e transforma sua necessidade em um pedido de orçamento claro.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#orcamento">Gerar meu orçamento <ArrowUpRight size={17} /></a>
                <a className="text-link" href="#servicos">Ver serviços <ArrowDown size={15} /></a>
              </div>
              <div className="trust-row" aria-label="Indicadores de confiança">
                <div><strong>5,0</strong><span>Nota no Google</span></div>
                <div><strong>8+</strong><span>Avaliações</span></div>
                <div><strong>2025</strong><span>Desde o início</span></div>
              </div>
            </div>
            <div className="hero-visual" aria-label="Painel visual de orçamento da Wseg Evolution">
              <div className="visual-orbit orbit-one" aria-hidden="true" />
              <div className="visual-orbit orbit-two" aria-hidden="true" />
              <div className="quote-preview">
                <div className="preview-top"><span className="preview-dot" /> <span>SEU PEDIDO</span><span className="preview-code">#WSEG</span></div>
                <div className="preview-title">Orçamento sob medida<span>.</span></div>
                <div className="preview-line"><span className="preview-icon"><ShieldCheck size={15} /></span><span><b>Proteção completa</b><small>Casa ou empresa</small></span><Check className="preview-check" size={16} /></div>
                <div className="preview-line"><span className="preview-icon aqua"><MessageCircle size={15} /></span><span><b>Resposta pelo WhatsApp</b><small>Atendimento próximo</small></span><ArrowUpRight className="preview-check" size={16} /></div>
                <div className="preview-footer">Feito para sua necessidade</div>
              </div>
              <div className="floating-note note-top"><span className="mini-icon"><Check size={15} /></span><span><b>Sem complicação</b><small>Você explica. A gente entende.</small></span></div>
              <div className="floating-note note-bottom"><span className="mini-icon aqua"><Clock3 size={15} /></span><span><b>Retorno no horário comercial</b><small>Seg a sex · 8h às 11h30 e 13h às 18h</small></span></div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="servicos">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">O que fazemos</p><h2>Uma solução completa para sua rotina.</h2><p>Escolha o serviço, conte o contexto e receba um atendimento mais objetivo desde a primeira mensagem.</p></div>
            <div className="service-grid">
              {services.map(({ icon: Icon, number, title, description, accent }) => (
                <button className={`service-card service-${accent}`} key={title} type="button" onClick={() => { updateForm("service", title); document.querySelector("#orcamento")?.scrollIntoView({ behavior: "smooth" }); }}>
                  <span className="service-number">{number}</span><span className="service-icon"><Icon size={34} strokeWidth={1.6} /></span><h3>{title}</h3><p>{description}</p><span className="card-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section" id="como-funciona">
          <div className="container process-grid">
            <div className="section-heading"><p className="eyebrow">Como funciona</p><h2>Do primeiro toque ao próximo passo.</h2><p>Um fluxo simples para você não perder tempo explicando a mesma coisa várias vezes.</p></div>
            <div className="process-list">
              <div className="process-step"><span>01</span><div><h3>Você descreve</h3><p>Selecione o serviço, o tipo de imóvel e conte o que está acontecendo.</p></div></div>
              <div className="process-step"><span>02</span><div><h3>A mensagem fica pronta</h3><p>O formulário organiza os detalhes em uma mensagem objetiva e contextualizada.</p></div></div>
              <div className="process-step"><span>03</span><div><h3>A conversa continua no WhatsApp</h3><p>A Wseg recebe seu pedido e combina o melhor próximo passo com você.</p></div></div>
            </div>
          </div>
        </section>

        <section className="quote-section" id="orcamento">
          <div className="container quote-layout">
            <div className="quote-intro"><p className="eyebrow">Gerador de orçamento</p><h2>Vamos deixar sua necessidade mais clara?</h2><p>Preencha o essencial. O WhatsApp abre com sua mensagem pronta — você ainda pode revisar antes de enviar.</p><div className="quote-points"><span><Check size={15} /> Sem cadastro</span></div></div>
            <form className="quote-form" onSubmit={handleQuoteSubmit}>
              <div className="form-heading"><span>Seu pedido</span></div>
              <label>Como podemos chamar você?<input required value={form.name} onChange={(event) => updateForm("name", event.target.value)} placeholder="Seu nome" autoComplete="name" /></label>
              <div className="form-row"><label>Qual serviço você precisa?<select required value={form.service} onChange={(event) => updateForm("service", event.target.value)}><option value="">Selecione uma opção</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select><ChevronDown className="select-icon" size={17} aria-hidden="true" /></label><label>Tipo de imóvel<select required value={form.property} onChange={(event) => updateForm("property", event.target.value)}><option value="">Selecione</option><option>Casa</option><option>Apartamento</option><option>Comércio</option><option>Empresa</option><option>Outro</option></select><ChevronDown className="select-icon" size={17} aria-hidden="true" /></label></div>
              <label>O que você precisa resolver?<textarea required value={form.description} onChange={(event) => updateForm("description", event.target.value)} placeholder="Ex.: preciso instalar 4 câmeras na área externa..." rows={4} /></label>
              <fieldset><legend>Como prefere receber o retorno?</legend><div className="contact-options">{["WhatsApp", "Ligação", "E-mail"].map((option) => <label className={`radio-option ${form.contact === option ? "selected" : ""}`} key={option}><input type="radio" name="contact" value={option} checked={form.contact === option} onChange={(event) => updateForm("contact", event.target.value)} />{option}</label>)}</div></fieldset>
              <button className="button button-primary form-submit" type="submit">Enviar pedido pelo WhatsApp <ArrowUpRight size={17} /></button>
              <p className="form-note">Sua preferência de retorno será incluída na mensagem. O WhatsApp será aberto para você revisar e decidir se deseja enviar.</p>
            </form>
          </div>
        </section>

        <section className="section benefits-section">
          <div className="container benefits-grid"><div className="section-heading"><p className="eyebrow">Por que escolher a Wseg</p><h2>Clareza no orçamento. Cuidado na execução.</h2></div><div className="benefit-list">{benefits.map(([title, description], index) => <div className="benefit" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></div>
        </section>

        <section className="section testimonials-section" id="avaliacoes">
          <div className="container"><div className="section-heading inline-heading"><div><p className="eyebrow">Quem já contratou</p><h2>Confiança construída no atendimento.</h2></div><a className="text-link" href="https://share.google/V9WYYjAGyikq1spRW" target="_blank" rel="noopener noreferrer">Ver avaliações no Google <ArrowUpRight size={15} /></a></div><div className="testimonial-grid"><blockquote><div className="stars" aria-label="5 de 5 estrelas">★★★★★</div><p>“Serviço de primeira e muito atencioso!”</p><cite>Cliente, avaliação no Google</cite></blockquote><blockquote><div className="stars" aria-label="5 de 5 estrelas">★★★★★</div><p>“Serviços excelentes e de qualidade.”</p><cite>Cliente, avaliação no Google</cite></blockquote></div></div>
        </section>

        <section className="contact-section" id="contato"><div className="container contact-box"><div><p className="eyebrow">Vamos conversar</p><h2>Conte o que você precisa proteger.</h2><p>Respondemos pelo WhatsApp no horário comercial e ajudamos a encontrar o melhor caminho.</p></div><button className="button button-primary" type="button" onClick={() => openWhatsApp("Olá, quero falar com a Wseg Evolution sobre um orçamento.")}>Falar com a Wseg <ArrowUpRight size={17} /></button></div></section>
        <section className="section contact-details"><div className="container details-grid"><div><span>Telefone e WhatsApp</span><a href={`${whatsappBase}`} target="_blank" rel="noopener noreferrer"><Phone size={15} /> (16) 99288-7987</a></div><div><span>E-mail</span><a href="mailto:wsegevolution@gmail.com"><Mail size={15} /> wsegevolution@gmail.com</a></div><div><span>Endereço</span><p><MapPin size={15} /> Rua Carlos Marra, 284 · Jardim Tangará<br />São Carlos, SP · 13568-090</p></div><div><span>Horário</span><p><Clock3 size={15} /> Segunda a sexta<br />8h às 11h30 · 13h às 18h</p></div></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-wrap"><span>© 2025 Wseg Evolution LTDA · CNPJ 59.435.355/0001-56</span><a href="https://www.facebook.com/people/WSeg-Evolution/61571391853605/" target="_blank" rel="noopener noreferrer">Facebook <ArrowUpRight size={13} /></a></div></footer>
      <button className="floating-whatsapp" type="button" onClick={() => openWhatsApp("Olá, quero falar com a Wseg Evolution sobre um orçamento.")} aria-label="Falar com a Wseg Evolution pelo WhatsApp"><MessageCircle size={25} /></button>
    </div>
  );
}
