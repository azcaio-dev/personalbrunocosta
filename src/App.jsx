import React from 'react'
import {
  Activity, ArrowRight, BarChart3, ChevronDown, Dumbbell, HeartPulse, Instagram,
  Menu, MessageCircle, MonitorPlay, ShieldCheck, Sparkles, Target, Trophy,
  Users, Weight, X, Zap
} from 'lucide-react'

const WHATSAPP = 'https://wa.me/message/77WXZO2IDIHRN1'
const INSTAGRAM = 'https://www.instagram.com/brunocosta.personal/'

function WhatsAppButton({ children = 'Falar com Bruno', className = '' }) {
  return <a className={`button button-primary ${className}`} href={WHATSAPP} target="_blank" rel="noreferrer">
    {children}<ArrowRight size={17} />
  </a>
}

function Header() {
  const [open, setOpen] = React.useState(false)
  const close = () => setOpen(false)
  return <header className="header">
    <a href="#inicio" className="brand" aria-label="Bruno Costa, início">
      <span className="brand-mark"><Dumbbell size={28} strokeWidth={2.7}/></span>
      <span><strong>BRUNO COSTA</strong><small>PERSONAL TRAINER</small></span>
    </a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
      {open ? <X/> : <Menu/>}
    </button>
    <nav className={open ? 'nav nav-open' : 'nav'}>
      <a href="#sobre" onClick={close}>Sobre</a>
      <a href="#consultoria" onClick={close}>Consultoria</a>
      <a href="#como-funciona" onClick={close}>Como funciona</a>
      <a href="#duvidas" onClick={close}>Dúvidas</a>
      <a href="#contato" onClick={close}>Contato</a>
      <WhatsAppButton className="header-cta">WhatsApp</WhatsAppButton>
    </nav>
  </header>
}

function Hero() {
  return <section className="hero" id="inicio">
    <div className="hero-grid"></div>
    <div className="hero-copy">
      <div className="eyebrow"><span className="eyebrow-line"/> BRUNO COSTA <span>•</span> PERSONAL TRAINER</div>
      <h1>MUSCULAÇÃO<br/><em>SEM COMPLICAÇÃO.</em></h1>
      <p className="hero-lead">Treino de musculação e emagrecimento com consultoria online: você sabe o que fazer em cada treino e tem o Bruno acompanhando sua evolução.</p>
      <div className="hero-points">
        <div><BarChart3/><span>Foco nos<br/>resultados</span></div>
        <div><ShieldCheck/><span>Acompanhamento<br/>personalizado</span></div>
        <div><Zap/><span>Treino com<br/>estratégia</span></div>
      </div>
      <WhatsAppButton className="hero-button">Quero começar agora</WhatsAppButton>
      <div className="social-proof"><Users size={17}/><strong>40,1 mil seguidores</strong> no Instagram</div>
    </div>
    <div className="hero-photo-wrap">
      <div className="photo-glow"/>
      <img className="hero-photo" width="1080" height="1080" fetchpriority="high" src="/images/bruno-costa.webp" alt="Bruno Costa, personal trainer, sorrindo na academia" />
      <div className="photo-tag"><span className="tag-dot"/> CONSULTORIA ONLINE</div>
    </div>
  </section>
}

function SectionLabel({ children }) {
  return <div className="section-label"><span/>{children}</div>
}

function About() {
  return <section className="about section" id="sobre">
    <div className="about-visual">
      <div className="about-frame"/>
      <img src="/images/bruno-costa.webp" width="1080" height="1080" loading="lazy" alt="Bruno Costa na academia" />
      <div className="about-stamp"><Dumbbell/><strong>BRUNO<br/>COSTA</strong><small>PERSONAL TRAINER</small></div>
    </div>
    <div className="about-copy">
      <SectionLabel>QUEM É BRUNO COSTA?</SectionLabel>
      <h2>DISCIPLINA, FOCO<br/><em>E RESULTADO.</em></h2>
      <p>Treinar pode ser mais simples quando você tem orientação e um caminho definido. Bruno Costa trabalha com musculação e emagrecimento, ajudando você a buscar uma rotina de treino alinhada aos seus objetivos.</p>
      <p>O primeiro passo é entender onde você está e aonde quer chegar. A partir daí, construir constância e evolução.</p>
      <a className="text-link" href={INSTAGRAM} target="_blank" rel="noreferrer">Conheça o trabalho no Instagram <ArrowRight size={17}/></a>
    </div>
  </section>
}

const services = [
  { icon: <Dumbbell/>, title: 'Musculação', desc: 'Treinos direcionados para desenvolver força e massa muscular.' },
  { icon: <Weight/>, title: 'Emagrecimento', desc: 'Estratégia de treino para apoiar sua jornada de perda de peso.' },
  { icon: <Activity/>, title: 'Construção de shape', desc: 'Trabalho consistente para evoluir composição e condicionamento.' },
  { icon: <MonitorPlay/>, title: 'Consultoria online', desc: 'Orientação para treinar com mais direção, onde você estiver.' },
]

function Services() {
  return <section className="services section" id="consultoria">
    <div className="services-intro">
      <SectionLabel>COMO POSSO TE AJUDAR</SectionLabel>
      <h2>TREINAMENTO<br/>COM <em>PROPÓSITO.</em></h2>
      <p>Encontre uma direção para seus treinos e construa uma rotina que faça sentido para você.</p>
      <WhatsAppButton>Conhecer a consultoria</WhatsAppButton>
    </div>
    <div className="service-grid">
      {services.map((service, i) => <article className="service-card" key={service.title}>
        <div className="service-number">0{i + 1}</div>
        <div className="service-icon">{service.icon}</div>
        <h3>{service.title}</h3>
        <p>{service.desc}</p>
        
      </article>)}
    </div>
  </section>
}

function Method() {
  const benefits = [
    { icon: <Target/>, title: 'Objetivo definido', text: 'Treino orientado para a meta que você deseja alcançar.' },
    { icon: <ShieldCheck/>, title: 'Mais direção', text: 'Mais clareza para organizar sua rotina de treinamento.' },
    { icon: <HeartPulse/>, title: 'Evolução consistente', text: 'Constância e acompanhamento ao longo do processo.' },
    { icon: <Sparkles/>, title: 'Sua melhor versão', text: 'Um plano de evolução que respeita seu ponto de partida.' },
  ]
  return <section className="method section" id="metodo">
    <div className="method-heading">
      <SectionLabel>O QUE FAZ A DIFERENÇA</SectionLabel>
      <h2>MENOS ACHISMO.<br/><em>MAIS ESTRATÉGIA.</em></h2>
      <p>Não existe atalho: existe orientação, consistência e trabalho bem direcionado.</p>
    </div>
    <div className="benefit-grid">
      {benefits.map((b, i) => <div className="benefit" key={b.title}>
        <span className="benefit-icon">{b.icon}</span>
        <div><h3>{b.title}</h3><p>{b.text}</p></div>
      </div>)}
    </div>
  </section>
}

function SocialProof() {
  return <section className="proof section">
    <div className="proof-top">
      <div><SectionLabel>UMA COMUNIDADE EM MOVIMENTO</SectionLabel><h2>EVOLUÇÃO COMEÇA<br/><em>COM UMA ESCOLHA.</em></h2></div>
      <div className="followers"><strong>40,1<span> mil</span></strong><small>SEGUIDORES NO INSTAGRAM</small><a href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={16}/> @brunocosta.personal</a></div>
    </div>
    <div className="proof-bottom">
      <div className="proof-note"><Trophy/><span>Inspire-se, aprenda e acompanhe conteúdos sobre treino e evolução.</span></div>
      <a className="button button-outline" href={INSTAGRAM} target="_blank" rel="noreferrer">Acompanhar no Instagram <ArrowRight size={17}/></a>
    </div>
    <p className="proof-disclaimer">Resultados variam de pessoa para pessoa. O acompanhamento deve respeitar as necessidades e condições individuais.</p>
  </section>
}

const steps = [
  { title: 'Você chama no WhatsApp', text: 'Conta seu objetivo, sua rotina e onde você treina hoje.' },
  { title: 'Recebe um plano para o seu caso', text: 'Treino montado com base no seu ponto de partida e na sua meta.' },
  { title: 'Treina com acompanhamento', text: 'Você segue o plano e tira dúvidas com o Bruno ao longo do processo.' },
]

function HowItWorks() {
  return <section className="how section" id="como-funciona">
    <div className="how-head">
      <SectionLabel>Como funciona</SectionLabel>
      <h2>Do primeiro contato<br/>ao <em>primeiro treino.</em></h2>
    </div>
    <div className="how-body">
    <ol className="steps">
      {steps.map((st, i) => <li className="step" key={st.title}>
        <span className="step-n">{i + 1}</span>
        <div><h3>{st.title}</h3><p>{st.text}</p></div>
      </li>)}
    </ol>
    <WhatsAppButton className="how-button">Começar pelo WhatsApp</WhatsAppButton>
    </div>
  </section>
}

const faqs = [
  { q: 'Preciso treinar em uma academia específica?', a: 'Não. A consultoria é online, então o treino é pensado para o local onde você treina. Informe sua realidade no primeiro contato.' },
  { q: 'Serve para iniciante?', a: 'Sim. O plano parte do seu nível atual, seja você iniciante ou já treine há tempo.' },
  { q: 'Como é o acompanhamento?', a: 'Você conversa direto com o Bruno. Os detalhes de formato e frequência são combinados no WhatsApp.' },
  { q: 'Quanto custa?', a: 'Os valores e planos são passados pelo Bruno no WhatsApp, de acordo com o seu objetivo.' },
]

function FAQ() {
  return <section className="faq section" id="duvidas">
    <div className="faq-head">
      <SectionLabel>Dúvidas frequentes</SectionLabel>
      <h2>Antes de <em>chamar.</em></h2>
    </div>
    <div className="faq-list">
      {faqs.map(f => <details key={f.q}>
        <summary>{f.q}<ChevronDown size={20}/></summary>
        <p>{f.a}</p>
      </details>)}
    </div>
  </section>
}

function Contact() {
  return <section className="contact section" id="contato">
    <div className="contact-bg"/>
    <div className="contact-content">
      <SectionLabel>SEU PRÓXIMO PASSO COMEÇA AQUI</SectionLabel>
      <h2>VAMOS CONSTRUIR<br/>SUA <em>MELHOR VERSÃO?</em></h2>
      <p>Entre em contato para conhecer a consultoria online e entender como começar.</p>
      <WhatsAppButton className="contact-button">Falar com Bruno no WhatsApp</WhatsAppButton>
    </div>
    <div className="contact-mark"><Dumbbell size={118}/></div>
  </section>
}

function Footer() {
  return <footer className="footer">
    <a href="#inicio" className="brand">
      <span className="brand-mark"><Dumbbell size={26}/></span>
      <span><strong>BRUNO COSTA</strong><small>PERSONAL TRAINER</small></span>
    </a>
    <span className="footer-copy">© {new Date().getFullYear()} Bruno Costa. Todos os direitos reservados.</span>
    <a className="footer-social" href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={18}/> @brunocosta.personal</a>
  </footer>
}

export default function App() {
  return <div className="site-shell">
    <Header/>
    <main>
      <Hero/>
      <About/>
      <Services/>
      <Method/>
      <HowItWorks/>
      <SocialProof/>
      <FAQ/>
      <Contact/>
    </main>
    <Footer/>
    <a className="floating-whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Falar com Bruno pelo WhatsApp"> <span>Fale comigo</span><MessageCircle size={20}/></a>
  </div>
}