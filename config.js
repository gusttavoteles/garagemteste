/* =====================================================================
   CONFIGURAÇÃO DO CLIENTE
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que muda de uma garagem para outra
   (junto com o logo em assets/img/ e o estoque em estoque.js).
   Altere os textos entre aspas e salve. Não apague vírgulas nem aspas.
   ===================================================================== */

window.GARAGEM = {
  // Nome que aparece no título da aba, no rodapé e nas mensagens
  nome: "Garagem Modelo",

  // Frase curta abaixo do logo na página inicial
  slogan: "Camionetes seminovas selecionadas, prontas para você.",

  // Caminho do logo (coloque o arquivo em assets/img/)
  // Formatos aceitos: .svg, .png ou .jpg (PNG com fundo transparente fica melhor)
  logo: "assets/img/logo.svg",

  // WhatsApp da garagem: só números, com 55 + DDD + número
  // Exemplo: (11) 98765-4321  ->  "5511987654321"
  whatsapp: "5511999999999",

  // Mensagem enviada quando o cliente clica em "Tenho interesse".
  // {veiculo} é trocado automaticamente pelo carro escolhido.
  mensagemWhatsapp: "Olá! Vi no site o {veiculo} e gostaria de mais informações.",

  // Cores da marca (use códigos hexadecimais, ex: #C8102E)
  cores: {
    principal: "#111111",   // títulos, botões, rodapé
    destaque: "#C8102E",    // preços e detalhes
    fundo: "#FFFFFF",       // fundo do site

    // Seção "Explore nossos modelos" (fundo com brilho e leque de raios)
    modelosCor: "#7A0F1A",      // cor do centro do fundo
    modelosEscuro: "#1A0205",   // cor das bordas (bem escura)
    modelosBrilho: "rgba(214, 40, 56, .42)" // brilho atrás do carro
  },

  // Dados de contato exibidos no rodapé (deixe "" para esconder)
  endereco: "Av. Exemplo, 1000 - Centro, São Paulo - SP",
  telefone: "(11) 99999-9999",
  horario: "Seg a Sex: 9h às 18h | Sáb: 9h às 13h",
  instagram: "https://instagram.com/garagemmodelo",
  facebook: "",

  // Link do Google Maps (opcional). Deixe "" para esconder.
  mapa: "https://maps.google.com/?q=Av.+Exemplo,+1000+São+Paulo",

  /* -------------------------------------------------------------------
     SEÇÃO "EXPLORE OS MODELOS" (carrossel com setas)
     Cada item é um slide. O botão "Ver no estoque" filtra o estoque
     pela marca e modelo do slide (escreva igual ao estoque.js).
     Para esconder a seção inteira, deixe: modelos: []
     Imagem: de preferência PNG com fundo transparente, carro de lado
     ou de 3/4, na pasta assets/img/modelos/.
     ------------------------------------------------------------------- */
  tituloModelos: "Explore nossos modelos",
  modelos: [
    {
      marca: "Toyota", modelo: "Hilux",
      chamada: "INDESTRUTÍVEL.",
      descricao: "A picape mais vendida do Brasil, pronta para qualquer terreno.",
      imagem: "assets/img/modelos/hilux.svg"
    },
    {
      marca: "Ford", modelo: "Ranger",
      chamada: "FORÇA V6.",
      descricao: "Tecnologia e desempenho para o trabalho e para a estrada.",
      imagem: "assets/img/modelos/ranger.svg"
    },
    {
      marca: "Chevrolet", modelo: "S10",
      chamada: "PRONTA PARA TUDO.",
      descricao: "Robustez a diesel com conforto de SUV.",
      imagem: "assets/img/modelos/s10.svg"
    },
    {
      marca: "Volkswagen", modelo: "Amarok",
      chamada: "PREMIUM DE VERDADE.",
      descricao: "Motor V6 e acabamento refinado em uma picape média.",
      imagem: "assets/img/modelos/amarok.svg"
    },
    {
      marca: "Mitsubishi", modelo: "L200 Triton",
      chamada: "NASCIDA NA TRILHA.",
      descricao: "Tração 4x4 de verdade para quem não tem medo de lama.",
      imagem: "assets/img/modelos/l200.svg"
    },
    {
      marca: "Nissan", modelo: "Frontier",
      chamada: "AVENTURA SEM LIMITE.",
      descricao: "Conforto, segurança e capacidade off-road na mesma picape.",
      imagem: "assets/img/modelos/frontier.svg"
    },
    {
      marca: "Fiat", modelo: "Toro",
      chamada: "VERSÁTIL.",
      descricao: "Dirigibilidade de carro com caçamba de picape.",
      imagem: "assets/img/modelos/toro.svg"
    }
  ]
};
