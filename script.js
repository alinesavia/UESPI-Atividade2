const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;

    e.preventDefault();

    const targetEl = document.querySelector(href);
    if (!targetEl) return;

    if (prefersReduced) {
        targetEl.scrollIntoView();

        targetEl.setAttribute('tabindex', '-1');
        targetEl.focus({ preventScroll: true });
        return;
    }

    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start'});

    setTimeout(() => {
        targetEl.setAttribute('tabindex', '-1');
        targetEl.focus({ preventScroll: true});
    }, 500);
});

let lastScrollTop = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    let scrollTop = window.scrollY || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        header.classList.add('header-hide');
    } else {
        header.classList.remove('header-hide');
    }
    lastScrollTop = scrollTop;
});

window.addEventListener('load', () => {
  const header = document.querySelector('header');
  const sobreSection = document.querySelector('#sobre');
  const headerHeight = header.offsetHeight;
  sobreSection.style.paddingTop = `${headerHeight + 20}px`; // +20 para espaçar um pouquinho mais
});

window.addEventListener('resize', () => {
  const header = document.querySelector('header');
  const sobreSection = document.querySelector('#sobre');
  const headerHeight = header.offsetHeight;
  sobreSection.style.paddingTop = `${headerHeight + 20}px`;
});

const formulario = document.querySelector('#meu-formulario');

function validarFormulario(event) {
    event.preventDefault(); 

    const nome = document.querySelector('#nome').value;
    const email = document.querySelector('#email').value;
    const msg = document.querySelector('#msg').value;

    if (nome === "" || email === "" || msg === "") {
        alert("Por favor, preencha todos os campos antes de enviar.");
    } else {
        alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
        formulario.reset(); 
    }
}

formulario.addEventListener('submit', validarFormulario);

const meusProjetos = [
    {
        titulo: "Projeto 01 - Landin Page",
        descricao: "Portifólio pessoal construído com foco em boas práticas de HTML, CSS e JavaScript. Além da interface, o objetivo é demonstrar conhecimentos em responsividade, organização do código e uso de Git/GitHub.",
        link: "https://github.com/alinesavia/landin-page-portfolio.git"
    },
    {
        titulo: "Projeto 02 - Calculadora Interativa ",
        descricao: "Calculadora simples e funcional desenvolvida com tecnologias web básicas: HTML, CSS e JavaScript. Realizar operações aritméticas básicas e possui um design limpo com a opção de alternar entre os modos claro e escuro.",
        link: "https://github.com/alinesavia/Calculadora-interativa"
    },
    {
        titulo: "Projeto 03 - WeatherPro - Aplicação web de consulta climática",
        descricao: "Aplicação web de consulta climática desenvolvida com JavaScript, Node.js e Express, consumindo dados da API da OpenWeatherMap. O projeto foi estruturado com separação entre frontend e backend, utilizando variáveis de ambiente para proteger a chave da API.",
        link: "https://github.com/alinesavia/weather-app-pro.git"
    }
];

function renderizarProjetos() {
    const container = document.querySelector('.grade-projetos');
    
    container.innerHTML = "";

    meusProjetos.forEach(projeto => {
        const cardHTML = `
            <article class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <a href="${projeto.link}" target="_blank">Ver no GitHub</a>
            </article>
        `;
        container.innerHTML += cardHTML;
    });
}

renderizarProjetos();

