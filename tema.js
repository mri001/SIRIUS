/* Camada visual da OmniLab: não altera a lógica do sistema (Firebase, login etc.) */
(() => {
  const SVG = `<svg class="ilus" viewBox="0 0 240 240" aria-hidden="true">
    <g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M96 212h104"/><path d="M130 212c46-6 60-70 24-108"/>
      <rect x="112" y="46" width="30" height="74" rx="8" transform="rotate(24 127 83)"/>
      <path d="M100 168h52"/><path d="M92 82l22-12"/></g>
    <path d="M30 118h26l16 44a11 11 0 0 1-10 15H24a11 11 0 0 1-10-15z" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M22 150h42l8 12a7 7 0 0 1-6 11H20a7 7 0 0 1-6-11z" fill="#2f9e63"/>
    <circle cx="40" cy="96" r="6" fill="#fff" opacity=".8"/><circle cx="54" cy="78" r="4" fill="#fff" opacity=".6"/>
  </svg>`;

  const mols = n => Array.from({ length: n }, () =>
    `<i class="mol" style="--s:${8 + Math.random() * 26 | 0}px;--d:${6 + Math.random() * 8 | 0}s;left:${Math.random() * 100 | 0}%;top:${Math.random() * 100 | 0}%;animation-delay:-${Math.random() * 8 | 0}s"></i>`
  ).join("");

  // Tela de login: painel com visual de laboratório ao lado do formulário
  document.querySelector("#tela-login")?.insertAdjacentHTML("afterbegin", `
    <div class="login-hero">${mols(12)}
      <div class="hero-txt">
        <h2>Seu laboratório, organizado e conectado.</h2>
        <p>Pacientes, exames, resultados e financeiro em um só lugar. O paciente acompanha o resultado pelo celular.</p>
      </div>${SVG}
    </div>`);

  // Página Início: banner de destaque
  document.querySelector("#aba-inicio")?.insertAdjacentHTML("afterbegin", `
    <div class="hero">${mols(10)}
      <div class="hero-txt">
        <h2>Diagnósticos com precisão, gestão sem papelada.</h2>
        <p>Cadastre pacientes, lance resultados e acompanhe o financeiro do laboratório com poucos cliques.</p>
        <div class="botoes">
          <button class="acao" data-ir="pacientes">Ver pacientes</button>
          <button class="secundario" data-ir="resultados">Lançar resultados</button>
        </div>
      </div>${SVG}
    </div>`);

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-ir]");
    if (b) document.querySelector(`nav.tabs [data-aba="${b.dataset.ir}"]`)?.click();
  });

  // Cards aparecem suavemente ao entrar na tela
  const io = new IntersectionObserver(es => es.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add("vis"); io.unobserve(x.target); }
  }), { threshold: 0.06 });
  document.querySelectorAll(".card").forEach(c => { c.classList.add("rv"); io.observe(c); });
})();
