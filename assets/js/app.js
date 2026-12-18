/* =====================================================================
   LÓGICA DO CATÁLOGO
   Não é preciso mexer neste arquivo para trocar de cliente.
   Ele lê window.GARAGEM (config.js) e window.ESTOQUE (estoque.js).
   ===================================================================== */
(function () {
  "use strict";

  var G = window.GARAGEM || {};
  var ESTOQUE = window.ESTOQUE || [];

  /* ---------- utilitários ---------- */
  function $(sel, raiz) { return (raiz || document).querySelector(sel); }
  function $$(sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); }

  function esc(txt) {
    return String(txt == null ? "" : txt).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function preco(v) {
    if (v === "" || v == null || isNaN(Number(v))) return "Consulte";
    return Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  }

  function km(v) {
    if (v === "" || v == null) return "";
    return Number(v).toLocaleString("pt-BR") + " km";
  }

  function nomeCompleto(c) {
    return [c.marca, c.modelo, c.versao].filter(Boolean).join(" ") + (c.ano ? " " + c.ano : "");
  }

  function linkWhats(carro) {
    var numero = String(G.whatsapp || "").replace(/\D/g, "");
    var msg;
    if (carro) {
      msg = (G.mensagemWhatsapp || "Olá! Tenho interesse no {veiculo}.").replace("{veiculo}", nomeCompleto(carro));
    } else {
      msg = "Olá! Vim pelo site da " + (G.nome || "garagem") + " e gostaria de informações.";
    }
    return "https://wa.me/" + numero + "?text=" + encodeURIComponent(msg);
  }

  function linkVeiculo(c) { return "veiculo.html?id=" + encodeURIComponent(c.id); }

  function capa(c) { return (c.fotos && c.fotos[0]) || "assets/img/sem-foto.svg"; }

  /* ---------- identidade do cliente (cores, logo, rodapé) ---------- */
  function aplicarMarca() {
    var cores = G.cores || {};
    var raiz = document.documentElement.style;
    if (cores.principal) raiz.setProperty("--cor-principal", cores.principal);
    if (cores.destaque) raiz.setProperty("--cor-destaque", cores.destaque);
    if (cores.fundo && G.tema !== "escuro") raiz.setProperty("--cor-fundo", cores.fundo);
    if (cores.modelosCor) raiz.setProperty("--modelos-cor", cores.modelosCor);
    if (cores.modelosEscuro) raiz.setProperty("--modelos-escuro", cores.modelosEscuro);
    if (cores.modelosBrilho) raiz.setProperty("--modelos-brilho", cores.modelosBrilho);

    var escuro = G.tema === "escuro";
    document.documentElement.classList.toggle("tema-escuro", escuro);
    // No tema escuro o topo usa o logo claro (logoRodape), se existir
    var logoTopo = (escuro && G.logoRodape) ? G.logoRodape : G.logo;
    $$("[data-logo]").forEach(function (img) { img.src = logoTopo || ""; img.alt = G.nome || "Logo"; });
    $$("[data-slogan]").forEach(function (el) { el.textContent = G.slogan || ""; });
    $$("[data-whats-geral]").forEach(function (a) { a.href = linkWhats(null); });

    var rodape = $("#rodape");
    if (rodape) {
      var itens = [];
      if (G.endereco) itens.push(G.mapa
        ? '<a href="' + esc(G.mapa) + '" target="_blank" rel="noopener">' + esc(G.endereco) + "</a>"
        : esc(G.endereco));
      if (G.telefone) itens.push('<a href="' + esc(linkWhats(null)) + '" target="_blank" rel="noopener">' + esc(G.telefone) + "</a>");
      if (G.horario) itens.push(esc(G.horario));
      var redes = [];
      if (G.instagram) redes.push('<a href="' + esc(G.instagram) + '" target="_blank" rel="noopener">Instagram</a>');
      if (G.facebook) redes.push('<a href="' + esc(G.facebook) + '" target="_blank" rel="noopener">Facebook</a>');
      rodape.innerHTML =
        '<div class="rodape-conteudo">' +
          '<img class="rodape-logo' + (G.logoRodape ? " rodape-logo-original" : "") + '" src="' + esc(G.logoRodape || G.logo || "") + '" alt="' + esc(G.nome || "") + '">' +
          '<div class="rodape-info">' + itens.map(function (i) { return "<p>" + i + "</p>"; }).join("") + "</div>" +
          (redes.length ? '<div class="rodape-redes">' + redes.join("") + "</div>" : "") +
        "</div>" +
        '<p class="rodape-copy">&copy; ' + new Date().getFullYear() + " " + esc(G.nome || "") +
        (G.creditosImagens ? ' &middot; <a href="' + esc(G.creditosImagens) + '">Créditos das imagens</a>' : "") + "</p>";
    }
  }

  /* ---------- cartão da vitrine ---------- */
  function cartao(c) {
    var dados = [c.ano, km(c.km), c.cambio].filter(Boolean).map(esc).join(" &middot; ");
    return (
      '<article class="cartao">' +
        '<a href="' + linkVeiculo(c) + '" class="cartao-foto"><img loading="lazy" src="' + esc(capa(c)) + '" alt="' + esc(nomeCompleto(c)) + '"></a>' +
        '<div class="cartao-corpo">' +
          '<p class="cartao-marca">' + esc(c.marca) + "</p>" +
          '<h3 class="cartao-modelo"><a href="' + linkVeiculo(c) + '">' + esc(c.modelo) + "</a></h3>" +
          '<p class="cartao-versao">' + esc(c.versao || "") + "</p>" +
          '<p class="cartao-dados">' + dados + "</p>" +
          '<p class="cartao-preco">' + preco(c.preco) + "</p>" +
          '<div class="cartao-acoes">' +
            '<a class="btn btn-claro" href="' + linkVeiculo(c) + '">Detalhes</a>' +
            '<a class="btn btn-whats" target="_blank" rel="noopener" href="' + esc(linkWhats(c)) + '">WhatsApp</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function opcoes(select, valores, rotuloTodos) {
    var atual = select.value;
    select.innerHTML = '<option value="">' + rotuloTodos + "</option>" +
      valores.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("");
    if (valores.indexOf(atual) >= 0) select.value = atual;
  }

  function unicos(lista) {
    return lista.filter(function (v, i) { return v && lista.indexOf(v) === i; })
      .sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
  }

  /* ---------- página inicial ---------- */
  function paginaInicial() {
    aplicarMarca();
    document.title = (G.nome || "Catálogo") + " | Estoque de veículos";

    // Destaque
    var dest = ESTOQUE.filter(function (c) { return c.destaque; })[0] || ESTOQUE[0];
    if (dest) {
      $("#destaque").hidden = false;
      $("[data-hero-img]").src = capa(dest);
      $("[data-hero-img]").alt = nomeCompleto(dest);
      $("[data-hero-marca]").textContent = dest.marca;
      $("[data-hero-modelo]").textContent = dest.modelo + (dest.versao ? " " + dest.versao : "");
      $("[data-hero-dados]").textContent = [dest.ano, km(dest.km), dest.cambio, dest.combustivel].filter(Boolean).join("  ·  ");
      $("[data-hero-preco]").textContent = preco(dest.preco);
      $$("[data-hero-link]").forEach(function (a) { a.href = linkVeiculo(dest); });
      $("[data-hero-whats]").href = linkWhats(dest);
    }

    // Filtros
    var selMarca = $("#filtro-marca");
    var selModelo = $("#filtro-modelo");
    var params = new URLSearchParams(location.search);

    opcoes(selMarca, unicos(ESTOQUE.map(function (c) { return c.marca; })), "Todas as marcas");
    if (params.get("marca")) selMarca.value = params.get("marca");

    function atualizarModelos() {
      var base = selMarca.value ? ESTOQUE.filter(function (c) { return c.marca === selMarca.value; }) : ESTOQUE;
      opcoes(selModelo, unicos(base.map(function (c) { return c.modelo; })), "Todos os modelos");
    }

    function render() {
      var lista = ESTOQUE.filter(function (c) {
        return (!selMarca.value || c.marca === selMarca.value) && (!selModelo.value || c.modelo === selModelo.value);
      });
      $("#grade").innerHTML = lista.map(cartao).join("");
      $("#vazio").hidden = lista.length > 0;
      $("[data-contagem]").textContent = lista.length + (lista.length === 1 ? " veículo disponível" : " veículos disponíveis");
    }

    atualizarModelos();
    if (params.get("modelo")) selModelo.value = params.get("modelo");

    selMarca.addEventListener("change", function () { atualizarModelos(); selModelo.value = ""; render(); });
    selModelo.addEventListener("change", render);
    $("#limpar-filtros").addEventListener("click", function () {
      selMarca.value = ""; atualizarModelos(); selModelo.value = ""; render();
    });

    render();

    // Usado pelo carrossel de modelos para filtrar o estoque
    function filtrar(marca, modelo) {
      selMarca.value = marca || "";
      atualizarModelos();
      selModelo.value = modelo || "";
      render();
      $("#estoque").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    carrosselModelos(filtrar);
  }

  /* ---------- seção "Explore os modelos" (carrossel) ---------- */
  function carrosselModelos(filtrar) {
    var modelos = G.modelos || [];
    var secao = $("#modelos");
    if (!secao || !modelos.length) return;
    secao.hidden = false;
    $("[data-modelos-titulo]").textContent = G.tituloModelos || "Explore nossos modelos";

    var trilho = $("#modelos-trilho");
    var pontos = $("#modelos-pontos");
    trilho.innerHTML = modelos.map(function (m, i) {
      return '<div class="modelos-slide" aria-hidden="' + (i ? "true" : "false") + '">' +
        '<img src="' + esc(m.imagem || "assets/img/sem-foto.svg") + '" alt="' + esc([m.marca, m.modelo].join(" ")) + '"' + (i ? ' loading="lazy"' : "") + "></div>";
    }).join("");
    pontos.innerHTML = modelos.map(function (m, i) {
      return '<button type="button" data-i="' + i + '" aria-label="' + esc(m.modelo) + '"></button>';
    }).join("");

    var atual = 0;

    function mostrar(i) {
      atual = (i + modelos.length) % modelos.length;
      var m = modelos[atual];
      trilho.style.transform = "translateX(" + (-100 * atual) + "%)";
      $$(".modelos-slide", trilho).forEach(function (s, k) { s.setAttribute("aria-hidden", k === atual ? "false" : "true"); });
      $$("button", pontos).forEach(function (b, k) { b.classList.toggle("ativo", k === atual); });

      $("#modelo-chamada").textContent = m.chamada || "";
      $("#modelo-nome").textContent = m.modelo || "";
      $("#modelo-descricao").textContent = m.descricao || "";

      var qtd = ESTOQUE.filter(function (c) {
        return (!m.marca || c.marca === m.marca) && c.modelo === m.modelo;
      }).length;
      var btn = $("#modelo-estoque");
      btn.hidden = qtd === 0;
      btn.textContent = "Ver no estoque (" + qtd + ")";

      var numero = String(G.whatsapp || "").replace(/\D/g, "");
      var msg = "Olá! Vim pelo site da " + (G.nome || "garagem") + " e gostaria de saber se vocês têm " +
        [m.marca, m.modelo].filter(Boolean).join(" ") + " disponível.";
      $("#modelo-whats").href = "https://wa.me/" + numero + "?text=" + encodeURIComponent(msg);
    }

    $("#modelo-anterior").addEventListener("click", function () { mostrar(atual - 1); });
    $("#modelo-proximo").addEventListener("click", function () { mostrar(atual + 1); });
    pontos.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (b) mostrar(Number(b.getAttribute("data-i")));
    });
    $("#modelo-estoque").addEventListener("click", function (e) {
      e.preventDefault();
      var m = modelos[atual];
      filtrar(m.marca, m.modelo);
    });

    // Teclado (setas) quando o foco está na seção
    secao.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") mostrar(atual - 1);
      if (e.key === "ArrowRight") mostrar(atual + 1);
    });

    // Deslizar o dedo no celular
    var inicioX = null;
    var palco = $("#modelos-palco");
    palco.addEventListener("touchstart", function (e) { inicioX = e.touches[0].clientX; }, { passive: true });
    palco.addEventListener("touchend", function (e) {
      if (inicioX === null) return;
      var dx = e.changedTouches[0].clientX - inicioX;
      if (Math.abs(dx) > 40) mostrar(atual + (dx < 0 ? 1 : -1));
      inicioX = null;
    });

    mostrar(0);
  }

  /* ---------- página do veículo ---------- */
  function paginaVeiculo() {
    aplicarMarca();
    var id = new URLSearchParams(location.search).get("id");
    var c = ESTOQUE.filter(function (x) { return x.id === id; })[0];

    if (!c) {
      document.title = (G.nome || "Catálogo") + " | Veículo não encontrado";
      $("#nao-encontrado").hidden = false;
      return;
    }

    document.title = c.marca + " " + c.modelo + " | " + (G.nome || "");
    $("#detalhe-conteudo").hidden = false;

    var fotos = (c.fotos && c.fotos.length) ? c.fotos : [capa(c)];
    var principal = $("#foto-principal");
    principal.src = fotos[0];
    principal.alt = nomeCompleto(c);

    var mini = $("#miniaturas");
    if (fotos.length > 1) {
      mini.innerHTML = fotos.map(function (f, i) {
        return '<button type="button" class="miniatura' + (i === 0 ? " ativa" : "") + '" data-i="' + i + '"><img src="' + esc(f) + '" alt="Foto ' + (i + 1) + '"></button>';
      }).join("");
      mini.addEventListener("click", function (e) {
        var b = e.target.closest(".miniatura");
        if (!b) return;
        principal.src = fotos[Number(b.getAttribute("data-i"))];
        $$(".miniatura", mini).forEach(function (m) { m.classList.toggle("ativa", m === b); });
      });
    }

    $("#d-marca").textContent = c.marca;
    $("#d-modelo").textContent = c.modelo;
    $("#d-versao").textContent = c.versao || "";
    $("#d-preco").textContent = preco(c.preco);
    $("#d-whats").href = linkWhats(c);

    var dados = [
      ["Ano", c.ano], ["Quilometragem", km(c.km)], ["Câmbio", c.cambio],
      ["Combustível", c.combustivel], ["Cor", c.cor]
    ].filter(function (d) { return d[1]; });
    $("#d-dados").innerHTML = dados.map(function (d) {
      return "<div><dt>" + esc(d[0]) + "</dt><dd>" + esc(d[1]) + "</dd></div>";
    }).join("");

    if (c.descricao) $("#d-descricao").textContent = c.descricao;
    else $("#d-descricao-bloco").hidden = true;

    if (c.opcionais && c.opcionais.length) {
      $("#d-opcionais").innerHTML = c.opcionais.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("");
    } else {
      $("#d-opcionais-bloco").hidden = true;
    }
  }

  function paginaSimples() { aplicarMarca(); }

  window.Catalogo = { paginaInicial: paginaInicial, paginaVeiculo: paginaVeiculo, paginaSimples: paginaSimples };
})();
