/*
  ÚNICO PONTO DE CONFIGURAÇÃO DA OFERTA
  Preencha os três campos antes de publicar. A página inteira se ajusta sozinha.
  Enquanto um campo estiver vazio, a página não inventa nada:
    - sem preço: o valor não aparece;
    - sem link de checkout: o botão de compra fica desativado, com aviso;
    - sem garantia: aparece só o direito previsto no art. 49 do Código de Defesa do Consumidor.
*/
window.OFERTA = {
  // Preço em reais, só o número. Exemplo: 17 ou 17.90
  preco: null,

  // Link completo do checkout, começando com https://
  // Os parâmetros do anúncio (utm_*, src, sck, fbclid...) são repassados automaticamente.
  checkoutUrl: "",

  // Garantia em dias, só o número (7 ou mais). Use o mesmo prazo configurado no checkout.
  garantiaDias: null
};
