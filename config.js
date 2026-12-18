/* =====================================================================
   CONFIGURAÇÃO DO CLIENTE
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que muda de uma garagem para outra
   (junto com o logo em assets/img/ e o estoque em estoque.js).
   Altere os textos entre aspas e salve. Não apague vírgulas nem aspas.
   ===================================================================== */

window.GARAGEM = {
  // Nome que aparece no título da aba, no rodapé e nas mensagens
  nome: "V-Car Motors",

  // Frase curta abaixo do logo na página inicial
  slogan: "Caminhonetes seminovas em Goiânia",

  // Caminho do logo (coloque o arquivo em assets/img/)
  // Formatos aceitos: .svg, .png ou .jpg (PNG com fundo transparente fica melhor)
  logo: "assets/img/logo-vcar.png",

  // Versão do logo para o rodapé escuro (opcional). Se ficar "", o site
  // deixa o logo principal todo branco automaticamente.
  logoRodape: "assets/img/logo-vcar-branco.png",

  // WhatsApp da garagem: só números, com 55 + DDD + número
  // Exemplo: (11) 98765-4321  ->  "5511987654321"
  whatsapp: "5562985874877",

  // Mensagem enviada quando o cliente clica em "Tenho interesse".
  // {veiculo} é trocado automaticamente pelo carro escolhido.
  mensagemWhatsapp: "Olá! Vi no site o {veiculo} e gostaria de mais informações.",

  // Tema do site: "escuro" (fundo preto) ou "claro" (fundo branco)
  tema: "escuro",

  // Cores da marca (use códigos hexadecimais, ex: #C8102E)
  cores: {
    principal: "#232021",   // títulos, botões, rodapé
    destaque: "#D9302B",    // preços e detalhes
    fundo: "#FFFFFF",       // fundo do site (só no tema "claro")

    // Seção "Explore nossos modelos" (fundo com brilho e leque de raios)
    modelosCor: "#7A0F1A",      // cor do centro do fundo
    modelosEscuro: "#1A0205",   // cor das bordas (bem escura)
    modelosBrilho: "rgba(214, 40, 56, .42)" // brilho atrás do carro
  },

  // Dados de contato exibidos no rodapé (deixe "" para esconder)
  endereco: "Av. República do Líbano, 799, Qd. 30A - Setor Aeroporto, Goiânia - GO",
  telefone: "(62) 98587-4877",
  horario: "",
  instagram: "https://www.instagram.com/v_carmotors/",
  facebook: "",

  // Link do Google Maps (opcional). Deixe "" para esconder.
  mapa: "https://www.google.com/maps/search/?api=1&query=-16.673297,-49.2687673",

  // Página com os créditos das fotos de internet (deixe "" para esconder o link)
  creditosImagens: "creditos.html",

  /* -------------------------------------------------------------------
     SEÇÃO "EXPLORE OS MODELOS" (carrossel com setas)
     Cada item é um slide. O botão "Ver no estoque" filtra o estoque
     pela marca e modelo do slide (escreva igual ao estoque.js).
     Para esconder a seção inteira, deixe: modelos: []
     Imagem: de preferência PNG com fundo transparente, carro de lado
     ou de 3/4, na pasta assets/img/modelos/.
     ------------------------------------------------------------------- */
  tituloModelos: "Explore nossas caminhonetes",
  modelos: [
    { marca: "Toyota", modelo: "Hilux", chamada: "A MAIS PROCURADA.",
      descricao: "SR, SRX e SRX Plus 4x4 diesel no nosso estoque.",
      imagem: "assets/img/modelos/hilux.webp" },
    { marca: "RAM", modelo: "RAM 2500", chamada: "TAMANHO É DOCUMENTO.",
      descricao: "Motor 6.7 turbodiesel, Laramie e Rodeo Edition.",
      imagem: "assets/img/modelos/ram.webp" },
    { marca: "Ford", modelo: "Ranger", chamada: "FORÇA PARA O TRABALHO.",
      descricao: "Da XLS à Limited V6, todas 4x4 automáticas.",
      imagem: "assets/img/modelos/ranger.webp" },
    { marca: "Chevrolet", modelo: "S10", chamada: "ROBUSTA E COMPLETA.",
      descricao: "S10 LTZ 2.8 diesel 4x4 automática.",
      imagem: "assets/img/modelos/s10.webp" },
    { marca: "Volkswagen", modelo: "Amarok", chamada: "CONFORTO DE SEDÃ.",
      descricao: "Amarok Highline 4Motion automática.",
      imagem: "assets/img/modelos/amarok.webp" },
    { marca: "Nissan", modelo: "Frontier", chamada: "PRONTA PARA A AVENTURA.",
      descricao: "Frontier PRO-4X biturbo diesel.",
      imagem: "assets/img/modelos/frontier.webp" },
    { marca: "Fiat", modelo: "Toro", chamada: "VERSÁTIL NO DIA A DIA.",
      descricao: "Picape com dirigibilidade de carro.",
      imagem: "assets/img/modelos/toro.webp" },
    { marca: "Fiat", modelo: "Strada", chamada: "ECONOMIA QUE TRABALHA.",
      descricao: "Cabine dupla, ideal para o trabalho e a família.",
      imagem: "assets/img/modelos/strada.webp" }
  ]
};
