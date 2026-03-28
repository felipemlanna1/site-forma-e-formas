import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Star, WhatsappLogo, InstagramLogo, Barbell, Lightning, PersonSimpleRun, Heart, Fire, Timer, MapPin } from '@phosphor-icons/react'
import './App.css'

const WA = 'https://wa.me/5548991224475?text=Oi! Quero conhecer a Academia Forma e Formas!'
const IG = 'https://www.instagram.com/forma_e_formas/'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
}
const stagger = { visible: { transition: { staggerChildren: 0.08 } } }

function Stars({ size = 14 }) {
  return <div style={{ display: 'flex', gap: 2 }}>{[0,1,2,3,4].map(i => <Star key={i} size={size} weight="fill" color="#F59E0B" />)}</div>
}

function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-logo">FORMA <span>e FORMAS</span></div>
      <a href={WA} target="_blank" rel="noopener noreferrer" className="nb">
        <WhatsappLogo size={16} weight="duotone" /> Matricular
      </a>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero">
      <motion.div className="hero-badge" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
        <Lightning size={14} weight="fill" /> NOTA 4.9 NO GOOGLE
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
        FORMA E<br /><span className="a">FORMAS</span>
      </motion.h1>
      <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        Academia completa em Palhoça com 2 unidades. Musculação, ginástica,
        condicionamento físico e muito mais. Transforme seu corpo e sua vida.
      </motion.p>
      <motion.a href={WA} target="_blank" rel="noopener noreferrer" className="big" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} whileHover={{ scale: 1.05 }}>
        <WhatsappLogo size={22} weight="duotone" /> Aula Grátis
      </motion.a>
      <motion.a href={IG} target="_blank" rel="noopener noreferrer" className="hero-ig" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
        <InstagramLogo size={18} weight="duotone" /> @forma_e_formas · 3.600+ seguidores
      </motion.a>
    </section>
  )
}

const modalidades = [
  { icon: <Barbell size={26} weight="duotone" />, title: 'Musculação', desc: 'Equipamentos modernos e acompanhamento personalizado para todos os níveis.' },
  { icon: <Lightning size={26} weight="duotone" />, title: 'Funcional', desc: 'Treinos dinâmicos que trabalham força, resistência e mobilidade.' },
  { icon: <PersonSimpleRun size={26} weight="duotone" />, title: 'Ginástica', desc: 'Aulas em grupo com energia e motivação para queimar calorias.' },
  { icon: <Fire size={26} weight="duotone" />, title: 'Condicionamento', desc: 'Programas intensivos para melhorar resistência e performance geral.' },
  { icon: <Heart size={26} weight="duotone" />, title: 'Alongamento', desc: 'Flexibilidade e prevenção de lesões com sessões guiadas.' },
  { icon: <Timer size={26} weight="duotone" />, title: 'Cross Training', desc: 'Alta intensidade para resultados rápidos e duradouros.' },
]

function Modalidades() {
  return (
    <section className="srv sp" id="modalidades">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Modalidades</span>
          <h2>Treino para todos</h2>
          <p>Do iniciante ao avançado, temos o treino ideal para você</p>
        </motion.div>
        <motion.div className="srv-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {modalidades.map((m, i) => (
            <motion.div key={i} className="sc" variants={fadeUp} custom={i}>
              <div className="si">{m.icon}</div>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const reviews = [
  { text: 'Melhor academia de Palhoça! Professores atenciosos e ambiente muito limpo.', author: 'Lucas M.' },
  { text: 'Frequento a unidade São Sebastião há 2 anos. Evolução total no meu condicionamento.', author: 'Gabriela S.' },
  { text: 'Preço justo e qualidade excelente. Equipamentos sempre em dia.', author: 'Ricardo P.' },
  { text: 'Os professores são muito dedicados e acompanham de perto. Recomendo!', author: 'Fernanda T.' },
  { text: 'Aberta desde cedo! Perfeita para quem treina antes do trabalho.', author: 'André L.' },
  { text: 'Já passei por várias academias e a Forma e Formas é a mais completa.', author: 'Patrícia R.' },
]

function Reviews() {
  return (
    <section className="sp" id="avaliacoes">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Avaliações</span>
          <h2>Alunos aprovam</h2>
          <p>Nota 4.9 no Google — referência em Palhoça</p>
        </motion.div>
        <motion.div className="rev-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {reviews.map((r, i) => (
            <motion.div key={i} className="rc" variants={fadeUp} custom={i}>
              <div className="rc-stars"><Stars /></div>
              <p className="rc-txt">&ldquo;{r.text}&rdquo;</p>
              <div className="rc-auth">{r.author}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Units() {
  return (
    <section className="units sp">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Unidades</span>
          <h2>2 academias em Palhoça</h2>
        </motion.div>
        <motion.div className="units-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.div className="uc" variants={fadeUp} custom={0}>
            <h3><MapPin size={16} weight="duotone" /> São Sebastião</h3>
            <p>R. Tomaz Domingos da Silveira, 4695<br />Seg-Sex 05h–12h / 13h–23h<br />Sáb 08h–12h</p>
          </motion.div>
          <motion.div className="uc" variants={fadeUp} custom={1}>
            <h3><MapPin size={16} weight="duotone" /> Alto Aririú</h3>
            <p>R. Evaldo Carlos Broering, 74<br />Seg-Sex 05h–12h / 13h–23h<br />Sáb 08h–12h</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta sp">
      <div className="mx">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2>Bora treinar<br /><span className="a">em Palhoça?</span></h2>
          <p>Agende sua aula experimental grátis pelo WhatsApp.</p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="big">
            <WhatsappLogo size={22} weight="duotone" /> Quero Começar
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="mx">
        <div className="footer-brand">FORMA <span>e FORMAS</span></div>
        <div className="footer-info">Palhoça, SC · (48) 99122-4475 · (48) 3247-7789</div>
        <div className="footer-links">
          <a href={IG} target="_blank" rel="noopener noreferrer" className="fl"><InstagramLogo size={14} weight="duotone" /> @forma_e_formas</a>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="fl"><WhatsappLogo size={14} weight="duotone" /> WhatsApp</a>
        </div>
        <div className="footer-copy">© 2026 Academia Forma e Formas. Todos os direitos reservados.</div>
      </div>
    </footer>
  )
}

function FloatingCta() {
  return (
    <motion.a href={WA} target="_blank" rel="noopener noreferrer" className="fbtn" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} whileHover={{ scale: 1.05 }}>
      <WhatsappLogo size={18} weight="duotone" /> Matricular
    </motion.a>
  )
}

function App() {
  return (
    <>
      <Helmet>
        <title>Academia Forma e Formas | Palhoça, SC</title>
        <meta name="description" content="Academia em Palhoça. Nota 4.9 no Google. Musculação, funcional, ginástica. 2 unidades: São Sebastião e Alto Aririú." />
      </Helmet>
      <Navbar />
      <Hero />
      <Modalidades />
      <Reviews />
      <Units />
      <Cta />
      <Footer />
      <FloatingCta />
    </>
  )
}

export default App
