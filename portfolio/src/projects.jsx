const projectsData = [
  {
    id: 1,
    titulo: "Projeto 01 - Landing Page",
    descricao: "Portfólio pessoal construído com foco em boas práticas de HTML, CSS e JavaScript, responsividade e uso de Git/GitHub.",
    link: "https://github.com/alinesavia/landin-page-portfolio"
  },
  {
    id: 2,
    titulo: "Projeto 02 - Calculadora Interativa",
    descricao: "Calculadora simples com operações aritméticas básicas e alternância entre modo claro e escuro.",
    link: "https://github.com/alinesavia/Calculadora-interativa"
  },
  {
    id: 3,
    titulo: "Projeto 03 - WeatherPro",
    descricao: "Aplicação de consulta climática com JavaScript, Node.js e Express, consumindo a API da OpenWeatherMap.",
    link: "https://github.com/alinesavia/weather-app-pro"
  }
]

function Projects() {
  return (
    <section id="projetos">
      <div className="container">
        <h2>Projetos</h2>
        <div className="grade-projetos">
          {projectsData.map((projeto) => (
            <article key={projeto.id} className="card-projeto">
              <h3>{projeto.titulo}</h3>
              <p>{projeto.descricao}</p>
              <a href={projeto.link} target="_blank" rel="noopener noreferrer">Ver no GitHub</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects