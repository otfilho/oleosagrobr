(function () {
  "use strict";
  var todos = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var um = function (s) { return document.querySelector(s); };

  /* Oferta: tudo vem de config.js */
  var o = window.OFERTA || {};
  var preco = typeof o.preco === "number" && o.preco > 0 ? o.preco : null;
  var dias = Number.isInteger(o.garantiaDias) && o.garantiaDias >= 7 ? o.garantiaDias : null;
  var checkout = null;
  try {
    var url = new URL(o.checkoutUrl);
    if (url.protocol === "https:") checkout = url;
  } catch (e) { /* vazio ou inválido: a compra continua desativada */ }

  if (preco) {
    var valor = "R$\u00a0" + preco.toLocaleString("pt-BR", {
      minimumFractionDigits: preco % 1 ? 2 : 0, maximumFractionDigits: 2
    });
    um("[data-preco]").textContent = valor;
    um("[data-preco]").hidden = false;
    um("[data-preco-legenda]").hidden = false;
    todos("[data-preco-botao]").forEach(function (e) { e.textContent = " por " + valor; });
  }

  if (checkout && preco) {
    /* Repassa a origem do anúncio ao checkout, sem trocar o que já está no link */
    new URLSearchParams(location.search).forEach(function (v, k) {
      if (/^(utm_[a-z_]+|src|sck|xcod|fbclid|gclid|ttclid)$/i.test(k) && !checkout.searchParams.has(k)) {
        checkout.searchParams.set(k, v);
      }
    });
    var comprar = um("[data-comprar]");
    comprar.href = checkout.href;
    comprar.removeAttribute("aria-disabled");
    comprar.removeAttribute("role");
    comprar.textContent = "Comprar a apostila";
    um("[data-aviso]").textContent = "Você vai para a página segura de pagamento.";
  }

  if (dias) {
    um("[data-garantia-titulo]").textContent = "Garantia de " + dias + " dias";
    um("[data-garantia-texto]").textContent = "Leia a apostila e veja as fichas. Se em até " + dias +
      " dias você achar que ela não ajuda a montar o seu teste, peça o reembolso e receba de volta 100% do que pagou.";
  }

  /* Exemplo da testemunha */
  var sa = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 37V20" stroke="#2c5a22" stroke-width="3"/><path d="M20 24C8 24 4 16 4 8c10 0 16 5 16 16Z" fill="#7cc04f"/><path d="M20 21C20 10 26 4 36 4c0 11-6 17-16 17Z" fill="#a3d873"/></svg>';
  var doente = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 37V22" stroke="#4b3a1c" stroke-width="3"/><path d="M20 23C9 17 3 24 3 35c9 0 15-3 17-12Z" fill="#e0b54a"/><path d="M20 23c11-6 17 1 17 12-9 0-15-3-17-12Z" fill="#f0cd6b"/><circle cx="11" cy="28" r="2.6" fill="#5a2d12"/><circle cx="29" cy="28" r="2.6" fill="#5a2d12"/></svg>';
  var plantar = function (id, lista) {
    var h = "";
    for (var i = 0; i < 20; i++) h += lista.indexOf(i) < 0 ? sa : doente;
    um(id).innerHTML = h;
  };
  var igual = [1, 8, 10, 14, 17], pior = [0, 1, 3, 5, 7, 8, 10, 12, 13, 16, 18, 19];
  var casos = {
    so: { conta: "não foi marcada", lista: [], titulo: "Não dá para saber.", texto: "Pode ter sido o produto, o clima, a variedade ou a época do ano. Falta uma área igual, sem aplicação, para comparar." },
    igual: { conta: "5 de 20 plantas com o problema", lista: igual, titulo: "O produto não mostrou diferença.", texto: "Quem não recebeu nada ficou do mesmo jeito. Sem a testemunha, você poderia comprar de novo achando que funcionou." },
    pior: { conta: "12 de 20 plantas com o problema", lista: pior, titulo: "É um bom indício.", texto: "A área sem aplicação ficou pior. Falta conferir se a diferença se repete nas outras parcelas e se a planta não sofreu dano." }
  };
  var mostrar = function (nome) {
    var c = casos[nome];
    plantar("#testemunha", c.lista);
    um(".testemunha").classList.toggle("vazia", nome === "so");
    um("#conta").textContent = c.conta;
    var b = document.createElement("b");
    b.textContent = c.titulo;
    um("#leitura").replaceChildren(b, " " + c.texto);
    todos("[data-caso]").forEach(function (e) { e.setAttribute("aria-pressed", String(e.dataset.caso === nome)); });
  };
  plantar("#tratada", [2, 6, 11, 13, 19]);
  mostrar("so");
  todos("[data-caso]").forEach(function (e) {
    e.addEventListener("click", function () { mostrar(e.dataset.caso); });
  });

  /* Botão fixo no celular: aparece depois do topo e some na oferta e no final */
  if ("IntersectionObserver" in window) {
    var visiveis = new Set();
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { visiveis[e.isIntersecting ? "add" : "delete"](e.target); });
      um("#barra").hidden = visiveis.size > 0;
    });
    [".topo", "#oferta", ".final", ".rodape"].forEach(function (s) { obs.observe(um(s)); });
  }
})();
