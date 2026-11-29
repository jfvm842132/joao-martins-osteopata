(function () {
  "use strict";

  const UI = {
    pt: {
      nome: "João Martins Osteopata",
      titulo: "Guia de dor e movimento",
      intro: "Respostas claras às dúvidas mais comuns: o que é normal, o que pode fazer, gelo ou calor, e quando deve procurar ajuda. Baseado em evidência científica, com as fontes indicadas.",
      emergencia: "Emergência", ligar112: "Ligar 112", sns: "SNS 24", ligarSns: "808 24 24 24",
      pesquisa: "Pesquisar", placeholder: "Escreva o que sente, por exemplo: dor lombar, gelo, inchado…",
      todos: "Todos", semResultados: "Não encontrámos respostas para esta pesquisa. Experimente outras palavras ou veja os temas. Se estiver preocupado, ligue para o SNS 24 ou fale com o seu osteopata.",
      fontes: "Fontes", alerta112: "Emergência: ligue 112", alertaMedico: "Procure um médico em breve",
      aviso: "Informação geral, baseada em evidência científica. Não substitui uma consulta, um diagnóstico ou um tratamento.",
      sobre: "Criado por João Martins, osteopata. Conteúdo revisto com base em revisões sistemáticas e normas clínicas (PubMed, Cochrane, NICE).",
      privacidade: "Política de privacidade", resultados: (n) => n === 1 ? "1 resposta" : n + " respostas"
    },
    en: {
      nome: "João Martins Osteopath",
      titulo: "Pain and movement guide",
      intro: "Clear answers to the most common questions: what is normal, what you can do, ice or heat, and when to seek help. Based on scientific evidence, with sources listed.",
      emergencia: "Emergency", ligar112: "Call 112", sns: "Health advice", ligarSns: "SNS 24 (Portugal)",
      pesquisa: "Search", placeholder: "Type what you feel, e.g. low back pain, ice, swollen…",
      todos: "All", semResultados: "We could not find answers for this search. Try other words or browse the topics. If you are worried, contact your local health advice line or your osteopath.",
      fontes: "Sources", alerta112: "Emergency: call 112", alertaMedico: "See a doctor soon",
      aviso: "General information based on scientific evidence. It does not replace a consultation, diagnosis or treatment.",
      sobre: "Created by João Martins, osteopath. Content based on systematic reviews and clinical guidelines (PubMed, Cochrane, NICE).",
      privacidade: "Privacy policy", resultados: (n) => n === 1 ? "1 answer" : n + " answers"
    }
  };

  // ---------- Estado ----------
  function idiomaInicial() {
    try { const g = localStorage.getItem("jmo-idioma"); if (g === "pt" || g === "en") return g; } catch (e) { }
    return /^pt/i.test(navigator.language || "") ? "pt" : "en";
  }
  let idioma = idiomaInicial();
  let categoria = "todos";
  let pesquisa = "";
  let abertos = new Set(location.hash ? [location.hash.slice(1)] : []);

  const vista = document.getElementById("vista");
  const u = () => UI[idioma];
  function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  const normalizar = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  // Texto pesquisável de cada artigo, nas duas línguas (quem pesquisa em inglês na versão PT também encontra).
  const INDICE = Object.fromEntries(ARTIGOS.map((a) => [a.id,
    normalizar([a.pt.p, ...a.pt.r, ...a.pt.l, a.en.p, ...a.en.r, ...a.en.l].join(" "))]));

  function filtrados() {
    const termos = normalizar(pesquisa).split(/\s+/).filter((t) => t.length > 1);
    return ARTIGOS.filter((a) =>
      (categoria === "todos" || a.cat === categoria) &&
      termos.every((t) => INDICE[a.id].includes(t)));
  }

  // ---------- Desenho ----------
  function cartao(a) {
    const x = a[idioma];
    const aberto = abertos.has(a.id) || (pesquisa && filtrados().length <= 3);
    const selo = a.nivel === "112" ? `<span class="selo s112">${u().alerta112}</span>` : a.nivel === "medico" ? `<span class="selo smed">${u().alertaMedico}</span>` : "";
    return `
      <details class="artigo${a.nivel ? " nivel-" + a.nivel : ""}" id="${a.id}" ${aberto ? "open" : ""}>
        <summary><span class="q">${esc(x.p)}</span>${selo}</summary>
        <div class="corpo">
          ${x.r.map((p) => `<p>${esc(p)}</p>`).join("")}
          ${x.l.length ? `<ul>${x.l.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${a.nivel === "112" ? `<a class="btn b112" href="tel:112">${u().ligar112}</a>` : ""}
          <div class="fontes"><strong>${u().fontes}</strong><ol>${a.refs.map((r) => `<li><a href="${esc(REFS[r].url)}" target="_blank" rel="noopener">${esc(REFS[r].txt)}</a></li>`).join("")}</ol></div>
        </div>
      </details>`;
  }

  function desenhar(manterFoco) {
    const x = u();
    document.documentElement.lang = idioma === "pt" ? "pt-PT" : "en";
    document.title = x.nome;
    document.getElementById("nome-app").textContent = x.nome;
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === idioma)));

    const lista = filtrados();
    vista.innerHTML = `
      <section class="abertura"><h1>${x.titulo}</h1><p>${x.intro}</p></section>

      <section class="faixa-urgencia" aria-label="${x.emergencia}">
        <a class="btn b112" href="tel:112">${x.ligar112}</a>
        <a class="btn bsns" href="tel:808242424">${x.sns} · ${x.ligarSns}</a>
      </section>

      <section class="pesquisa">
        <label class="rotulo" for="campo-pesquisa">${x.pesquisa}</label>
        <input id="campo-pesquisa" type="search" autocomplete="off" placeholder="${x.placeholder}" value="${esc(pesquisa)}">
        <div class="temas" role="group">
          <button type="button" data-cat="todos" aria-pressed="${categoria === "todos"}">${x.todos}</button>
          ${CATEGORIAS.map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${categoria === c.id}" class="${c.id === "urgencia" ? "tema-urg" : ""}">${esc(c[idioma])}</button>`).join("")}
        </div>
      </section>

      <p class="contagem" aria-live="polite">${x.resultados(lista.length)}</p>
      <section class="lista">
        ${lista.length ? CATEGORIAS.filter((c) => lista.some((a) => a.cat === c.id)).map((c) => `
          <h2 class="tit-cat">${esc(c[idioma])}</h2>
          ${lista.filter((a) => a.cat === c.id).map(cartao).join("")}`).join("")
        : `<div class="vazio"><p>${x.semResultados}</p></div>`}
      </section>

      <p class="aviso-final">${x.aviso}</p>`;

    document.getElementById("rodape").innerHTML = `
      <img src="icons/logo-completo.png" alt="${esc(x.nome)}" width="140" height="136" class="logo-rodape">
      <p>${x.sobre}</p>
      <p><a href="privacidade.html#${idioma}">${x.privacidade}</a> · v${VERSAO_APP}</p>`;

    ligar();
    if (manterFoco) { const c = document.getElementById("campo-pesquisa"); c.focus(); c.setSelectionRange(c.value.length, c.value.length); }
  }

  function ligar() {
    const campo = document.getElementById("campo-pesquisa");
    let t;
    campo.oninput = (e) => { clearTimeout(t); t = setTimeout(() => { pesquisa = e.target.value; desenhar(true); }, 200); };
    vista.querySelectorAll("[data-cat]").forEach((b) => (b.onclick = () => { categoria = b.dataset.cat; desenhar(); }));
    vista.querySelectorAll("details.artigo").forEach((d) => d.addEventListener("toggle", () => { if (d.open) abertos.add(d.id); else abertos.delete(d.id); }));
  }

  const VERSAO_APP = "1.1.0";
  document.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => {
    idioma = b.dataset.lang;
    try { localStorage.setItem("jmo-idioma", idioma); } catch (e) { }
    desenhar();
  }));
  desenhar();
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }
})();
