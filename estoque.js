/* =====================================================================
   ESTOQUE DE VEÍCULOS
   ---------------------------------------------------------------------
   Cada carro fica entre { } e é separado do próximo por vírgula.
   Para ADICIONAR: copie um bloco inteiro { ... }, cole no fim da lista
                   e troque os dados. O "id" precisa ser único.
   Para REMOVER (vendido): apague o bloco inteiro do carro.
   Fotos: coloque os arquivos na pasta fotos/ e escreva o nome aqui.
          A PRIMEIRA foto da lista é a capa (de preferência fundo branco).
   destaque: true  ->  o carro aparece em destaque no topo da página.
                       Deixe apenas UM carro com destaque: true.
   ===================================================================== */

window.ESTOQUE = [
  {
    id: "hilux-srx-2022",
    marca: "Toyota",
    modelo: "Hilux",
    versao: "SRX 2.8 4x4 Diesel",
    ano: "2022/2022",
    km: 45200,
    preco: 289900,
    cambio: "Automático",
    combustivel: "Diesel",
    cor: "Branco",
    destaque: true,
    fotos: ["fotos/exemplo-picape-branco.svg", "fotos/exemplo-picape-branco-2.svg"],
    descricao: "Único dono, revisões na concessionária, manual e chave reserva.",
    opcionais: ["Tração 4x4", "Bancos em couro", "Central multimídia", "Câmera de ré", "Capota marítima"]
  },
  {
    id: "hilux-srv-2019",
    marca: "Toyota",
    modelo: "Hilux",
    versao: "SRV 2.8 4x4 Diesel",
    ano: "2019/2019",
    km: 98000,
    preco: 199900,
    cambio: "Automático",
    combustivel: "Diesel",
    cor: "Prata",
    destaque: false,
    fotos: ["fotos/exemplo-picape-prata.svg", "fotos/exemplo-picape-prata-2.svg"],
    descricao: "Picape robusta, revisada, pronta para trabalho ou lazer.",
    opcionais: ["Tração 4x4", "Engate", "Bancos em couro"]
  },
  {
    id: "ranger-limited-2023",
    marca: "Ford",
    modelo: "Ranger",
    versao: "Limited 3.0 V6 4x4",
    ano: "2023/2024",
    km: 21500,
    preco: 319900,
    cambio: "Automático",
    combustivel: "Diesel",
    cor: "Azul",
    destaque: false,
    fotos: ["fotos/exemplo-picape-azul.svg", "fotos/exemplo-picape-azul-2.svg"],
    descricao: "Nova geração, ainda na garantia de fábrica.",
    opcionais: ["Tração 4x4", "Painel digital", "Teto solar", "Câmera 360°"]
  },
  {
    id: "s10-ltz-2021",
    marca: "Chevrolet",
    modelo: "S10",
    versao: "LTZ 2.8 4x4 Diesel",
    ano: "2021/2021",
    km: 67300,
    preco: 189900,
    cambio: "Automático",
    combustivel: "Diesel",
    cor: "Vermelho",
    destaque: false,
    fotos: ["fotos/exemplo-picape-vermelho.svg", "fotos/exemplo-picape-vermelho-2.svg"],
    descricao: "Muito conservada, pneus novos, laudo cautelar aprovado.",
    opcionais: ["Tração 4x4", "Partida por botão", "Central multimídia", "Santo Antônio"]
  },
  {
    id: "amarok-highline-2020",
    marca: "Volkswagen",
    modelo: "Amarok",
    versao: "Highline 3.0 V6 4x4",
    ano: "2020/2020",
    km: 83000,
    preco: 219900,
    cambio: "Automático",
    combustivel: "Diesel",
    cor: "Cinza",
    destaque: false,
    fotos: ["fotos/exemplo-picape-cinza.svg", "fotos/exemplo-picape-cinza-2.svg"],
    descricao: "Motor V6, sem detalhes de lataria.",
    opcionais: ["Tração 4x4", "Bancos em couro", "Sensor de estacionamento", "Rodas aro 20"]
  },
  {
    id: "l200-triton-2022",
    marca: "Mitsubishi",
    modelo: "L200 Triton",
    versao: "Sport HPE-S 2.4 4x4",
    ano: "2022/2022",
    km: 52800,
    preco: 214900,
    cambio: "Automático",
    combustivel: "Diesel",
    cor: "Preto",
    destaque: false,
    fotos: ["fotos/exemplo-picape-preto.svg", "fotos/exemplo-picape-preto-2.svg"],
    descricao: "Pronta para trilha, manutenção em dia.",
    opcionais: ["Tração 4x4", "Bloqueio de diferencial", "Central multimídia"]
  },
  {
    id: "frontier-pro4x-2022",
    marca: "Nissan",
    modelo: "Frontier",
    versao: "PRO-4X 2.3 4x4",
    ano: "2022/2023",
    km: 39900,
    preco: 239900,
    cambio: "Automático",
    combustivel: "Diesel",
    cor: "Verde",
    destaque: false,
    fotos: ["fotos/exemplo-picape-verde.svg", "fotos/exemplo-picape-verde-2.svg"],
    descricao: "Versão topo de linha, todas as revisões na rede.",
    opcionais: ["Tração 4x4", "Câmera 360°", "Bancos em couro", "Faróis de LED"]
  },
  {
    id: "toro-ultra-2023",
    marca: "Fiat",
    modelo: "Toro",
    versao: "Ultra 2.2 4x4 Diesel",
    ano: "2023/2023",
    km: 28700,
    preco: 179900,
    cambio: "Automático",
    combustivel: "Diesel",
    cor: "Bege",
    destaque: false,
    fotos: ["fotos/exemplo-picape-bege.svg", "fotos/exemplo-picape-bege-2.svg"],
    descricao: "Caçamba com capota e santo antônio, garantia de fábrica.",
    opcionais: ["Tração 4x4", "Painel digital", "Carregador por indução", "Capota"]
  }
];
