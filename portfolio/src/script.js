window.addEventListener('load', () => {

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
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      targetEl.setAttribute('tabindex', '-1');
      targetEl.focus({ preventScroll: true });
    }, 500);
  });

  const header = document.querySelector('header');
  let lastScrollTop = 0;

  window.addEventListener('scroll', () => {
    let scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop) {
      header.classList.add('header-hide');
    } else {
      header.classList.remove('header-hide');
    }
    lastScrollTop = scrollTop;
  });

  const sobreSection = document.querySelector('#sobre');
  const headerHeight = header.offsetHeight;
  sobreSection.style.paddingTop = `${headerHeight + 20}px`;

  window.addEventListener('resize', () => {
    const headerHeight = header.offsetHeight;
    sobreSection.style.paddingTop = `${headerHeight + 20}px`;
  });

  const formulario = document.querySelector('#meu-formulario');

  formulario.addEventListener('submit', (event) => {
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
  });

});