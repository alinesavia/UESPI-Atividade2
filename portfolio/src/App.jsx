import './index.css'
import Projects from './projects.jsx'

function App() {
  return (
    <>
      <header>
        <div className="header-top">
          <div className="logo">
            <h1>Aline Sávia Lima</h1>
            <span className="tagline">Desenvolvedora Frontend</span>
          </div>
          <nav>
            <ul>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#habilidades">Habilidades</a></li>
              <li><a href="#projetos">Projetos</a></li>
              <li><a href="#contato">Contato</a></li>
              <li><button id="btn-tema">Escuro</button></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="sobre">
          <div className="container">
            <img src="/Imagem/foto-perfil-melhorada-2.png" alt="Foto Aline" className="foto-perfil" />
            <div className="texto-sobre">
              <h2>Sobre mim</h2>
              <p>Sou estudante de Tecnologia em Sistemas para Internet...</p>
            </div>
          </div>
        </section>

        <section id="habilidades">
          <div className="container">
            <h2>Habilidades</h2>
            <div className="lista-habilidades">
              {['HTML','CSS','JavaScript','React','Node.js','Git/GitHub','Express','API Rest'].map(hab => (
                <div key={hab} className="card">{hab}</div>
              ))}
            </div>
          </div>
        </section>

        <Projects />

        <section id="contato">
          <div className="container">
            <h2>Contato</h2>
            <p>Gostou do meu trabalho? Envie uma mensagem!</p>
            <form id="meu-formulario">
              <div className="campo">
                <label htmlFor="nome">Nome:</label>
                <input type="text" id="nome" required />
              </div>
              <div className="campo">
                <label htmlFor="email">E-mail:</label>
                <input type="email" id="email" required />
              </div>
              <div className="campo">
                <label htmlFor="msg">Mensagem:</label>
                <textarea id="msg"></textarea>
              </div>
              <button type="submit">Enviar Mensagem</button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Aline — Desenvolvedora Frontend</p>
        <div className="social">
          <a href="https://github.com/alinesavia" target="_blank" rel="noopener noreferrer">GitHub</a> |
          <a href="https://www.linkedin.com/in/alinesavia-tech" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </footer>
    </>
  )
}

export default App