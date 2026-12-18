# Documentação do Catálogo Modelo para Garagens

Registro de tudo que foi feito no projeto, em ordem. Atualize este arquivo a cada mudança.

---

## 1. Objetivo

Criar um **modelo (template) de catálogo online para garagens de carros seminovos** que fica pronto uma vez e depois é reaproveitado para cada cliente, trocando apenas nome, logo, cores, contatos e estoque.

### Requisitos definidos com o Gusttavo (18/12/2026)

| Tema | Decisão |
|---|---|
| Quem cadastra o estoque | O Gusttavo cria o primeiro estoque. O cliente envia as fotos mensalmente e o Gusttavo atualiza o site. |
| O que o visitante faz | Filtra por **marca** e **modelo** e envia a solicitação pelo **WhatsApp** para perguntar sobre o veículo. |
| Referência visual | Página de modelos da Porsche Brasil: **logo no centro do topo** e **primeira foto de um carro com fundo branco**. Só a ideia de layout foi usada; nenhuma marca, texto ou imagem da Porsche está no projeto. |
| Seção de modelos | Carrossel "Explore nossos modelos" com setas, foto grande, chamada, nome do modelo, descrição e botões (referência: print do site da Aston Martin São Paulo, só a ideia de layout). O primeiro cliente trabalha **apenas com camionetes**, então os modelos e o estoque de exemplo são de picapes. |
| Formato de entrega | Um **site separado para cada garagem** (suposição, pois a pergunta ficou em aberto). |
| Orçamento e prazo | Já acertados com o cliente. |
| Repositório | https://github.com/gusttavoteles/garagemteste |
| Documentação | Tudo documentado neste arquivo. Prompts para repetir o site ficam em `docs/PROMPTS.md`. |

### Plano aprovado

1. Montar o modelo visual do catálogo (vitrine, filtro, página do carro, WhatsApp).
2. Separar o que muda de cliente para cliente (configuração + estoque).
3. Colocar no ar e documentar o processo.

---

## 1.1 Cliente atual: V-Car Motors

| Item | Valor |
|---|---|
| Loja | V-Car Motors, Goiânia - GO |
| Endereço | Av. República do Líbano, 799, Qd. 30A - Setor Aeroporto |
| WhatsApp | (62) 98587-4877 |
| Instagram | https://www.instagram.com/v_carmotors/ |
| Perfil | Caminhonetes (Hilux, SW4, RAM, Ranger, S10...), carros de luxo e seminovos |
| Fonte do estoque e das fotos | Anúncios da loja no NaPista: https://napista.com.br/busca/carro/vendedor-vcar_motors_1175288 (consultado em 18/12/2026) |
| Logo | Logo da loja publicado no NaPista, convertido para fundo transparente: `assets/img/logo-vcar.png` (letras "MOTORS" escuras, para o topo branco) e `assets/img/logo-vcar-branco.png` (para o rodapé) |
| Cores | Tema escuro (fundo preto), vermelho da marca `#D9302B`, grafite `#232021`, carrossel em vermelho escuro |

> Atenção: existe outra "V Car Motors" em São José dos Campos - SP. A usada aqui é a de Goiânia, que é a que vende Hilux, RAM e outras caminhonetes.

## 2. Tecnologia escolhida e por quê

- **HTML + CSS + JavaScript puros**, sem framework e sem servidor.
  - Abre com dois cliques no computador (não precisa instalar nada).
  - Hospedagem gratuita em qualquer serviço de site estático (GitHub Pages, Netlify, Vercel, Cloudflare Pages).
  - Fácil de copiar para um novo cliente: é só duplicar a pasta.
- O estoque fica em `estoque.js` (e não em `.json`) para o site funcionar também abrindo o arquivo direto no navegador, sem servidor.

---

## 3. Estrutura de arquivos

```
garagemteste/
├── index.html            Página inicial: logo central, carro em destaque, filtro e vitrine
├── veiculo.html          Página de detalhes de um carro (veiculo.html?id=ID-DO-CARRO)
├── config.js             >>> DADOS DO CLIENTE (nome, logo, cores, WhatsApp, endereço, modelos do carrossel)
├── estoque.js            >>> LISTA DE CARROS (atualizar todo mês)
├── fotos/                >>> FOTOS DOS CARROS (as de exemplo são desenhos SVG)
├── assets/
│   ├── css/style.css     Visual do site (não precisa mexer para trocar de cliente)
│   ├── js/app.js         Lógica: filtro, WhatsApp, página do carro (não precisa mexer)
│   └── img/
│       ├── logo.svg      >>> LOGO DO CLIENTE (substituir)
│       ├── modelos/      >>> IMAGENS DO CARROSSEL "Explore nossos modelos"
│       └── sem-foto.svg  Imagem usada quando um carro não tem foto
├── ferramentas/
│   └── tratar-fotos.py   Script que deixa as fotos com cara profissional (seção 6.1)
├── docs/
│   ├── DOCUMENTACAO.md   Este arquivo
│   └── PROMPTS.md        Prompts exatos para recriar o site para outro cliente
├── .nojekyll             Faz o GitHub Pages servir os arquivos como estão
└── README.md             Resumo rápido
```

Os itens marcados com `>>>` são os **únicos que mudam por cliente**.

---

## 4. Funcionalidades

### Página inicial (`index.html`)
- **Topo fixo com o logo centralizado** (fica visível ao rolar a página).
- **Destaque**: slogan, foto grande do carro (foto real da loja), marca, modelo, ano, km, câmbio, combustível, preço e dois botões ("Ver detalhes" e "Tenho interesse" pelo WhatsApp). O carro do destaque é o que tem `destaque: true` no estoque (se nenhum tiver, usa o primeiro da lista).
- **Explore nossos modelos** (carrossel): **primeira seção do site**, logo abaixo do topo com o logo, com fundo vermelho escuro com brilho central, leque de raios e sombra sob o carro (cores ajustáveis no `config.js`), com título, imagem grande do modelo, setas para os lados (← →), chamada curta em caixa alta, nome do modelo, descrição e dois botões:
  - **Ver no estoque (N)**: filtra a vitrine por aquela marca e modelo e rola a página até ela. Mostra quantas unidades há no estoque; se não houver nenhuma, o botão some.
  - **Consultar no WhatsApp**: abre o WhatsApp com a mensagem *"Olá! Vim pelo site da [garagem] e gostaria de saber se vocês têm [marca modelo] disponível."*
  - Também funciona com os tracinhos (indicadores) abaixo, com as setas do teclado e deslizando o dedo no celular.
  - Os slides vêm da lista `modelos` no `config.js`. Para esconder a seção, deixe `modelos: []`.
- **Filtro por marca e modelo**: o campo de modelo mostra só os modelos da marca escolhida. Botão "Limpar" volta a mostrar tudo. Mostra a contagem de veículos.
- O filtro também funciona por link, por exemplo `index.html?marca=Toyota` ou `index.html?marca=Toyota&modelo=Hilux` (útil para posts no Instagram).
- **Vitrine em cartões**: foto, marca, modelo, versão, ano, km, câmbio, preço, botões "Detalhes" e "WhatsApp".
- **Botão flutuante de WhatsApp** no canto inferior direito.
- **Rodapé** com logo, endereço (com link do mapa), telefone, horário e redes sociais.

### Página do veículo (`veiculo.html?id=...`)
- Galeria com foto principal e miniaturas clicáveis.
- Marca, modelo, versão, preço, ficha técnica (ano, km, câmbio, combustível, cor), descrição e opcionais.
- Botão grande "Tenho interesse neste veículo" que abre o WhatsApp com a mensagem pronta, citando marca, modelo, versão e ano.
- Se o carro foi removido do estoque, mostra "Este veículo não está mais disponível" com link para o estoque.

### WhatsApp
- Usa o link oficial `https://wa.me/NUMERO?text=MENSAGEM`.
- A mensagem vem de `mensagemWhatsapp` no `config.js`. O texto `{veiculo}` é trocado pelo nome completo do carro.
- Exemplo de mensagem gerada: *"Olá! Vi no site o Toyota Corolla 2.0 XEi CVT 2022/2022 e gostaria de mais informações."*

### Celular
- Layout responsivo testado em 390 px de largura (iPhone) e 1366 px (notebook). No celular os botões ocupam a largura toda e os filtros ficam um embaixo do outro.

---

## 5. Como criar o site para um NOVO CLIENTE

1. Copie a pasta inteira do projeto (ou crie um repositório novo a partir deste no GitHub: botão **Use this template** ou **Fork**, ou baixe o ZIP).
2. Abra `config.js` e troque: `tema` (`"escuro"` ou `"claro"`), `nome`, `slogan`, `whatsapp` (só números, com 55 + DDD), `mensagemWhatsapp`, `cores`, `endereco`, `telefone`, `horario`, `instagram`, `facebook`, `mapa`.
3. Ajuste a lista `modelos` (carrossel) no `config.js` com os modelos que o cliente trabalha. Para cada um: `marca` e `modelo` escritos **igual ao estoque.js**, `chamada` (frase curta em caixa alta), `descricao` e `imagem` (PNG com fundo transparente em `assets/img/modelos/`). Fundo transparente é importante porque a seção é escura.
4. Coloque o logo do cliente em `assets/img/` (de preferência PNG com fundo transparente ou SVG) e ajuste o caminho em `logo:` no `config.js`.
5. Apague as fotos de exemplo da pasta `fotos/` e coloque as fotos reais.
6. Abra `estoque.js` e cadastre os carros (veja a seção 6).
7. Abra `index.html` no navegador para conferir.
8. Publique (seção 7).

> Dica de logo: no rodapé o logo aparece **branco** automaticamente (filtro de cor). Se o logo do cliente tiver várias cores e ficar estranho, é só remover a linha `filter:` da classe `.rodape-logo` em `assets/css/style.css`.

---

## 6. Como ATUALIZAR O ESTOQUE (todo mês)

1. Receba as fotos do cliente. **Renomeie** cada foto de forma simples, sem espaço e sem acento, por exemplo `corolla-2022-1.jpg`, `corolla-2022-2.jpg`.
2. Coloque as fotos na pasta `fotos/`.
3. Abra `estoque.js`:
   - **Carro novo**: copie um bloco `{ ... },` inteiro, cole no fim da lista e troque os dados. O `id` precisa ser único (sugestão: `modelo-ano`, como `hilux-2019`).
   - **Carro vendido**: apague o bloco inteiro dele e apague as fotos dele da pasta `fotos/`.
   - **Mudou o preço**: troque só o número do `preco` (sem pontos, sem R$: `129900`).
4. A **primeira foto** da lista `fotos` é a capa. Use uma foto com **fundo branco** ou neutro para manter o visual.
5. Deixe `destaque: true` em apenas **um** carro (o da vitrine principal).
6. Salve, abra `index.html` para conferir e publique.

### Campos de cada carro

| Campo | Exemplo | Observação |
|---|---|---|
| `id` | `"corolla-2022"` | Único, sem espaço e sem acento. Vira o link da página do carro. |
| `marca` | `"Toyota"` | Aparece no filtro de marca. Escreva sempre igual (ex.: não misturar "VW" e "Volkswagen"). |
| `modelo` | `"Corolla"` | Aparece no filtro de modelo. |
| `versao` | `"2.0 XEi CVT"` | Opcional. |
| `ano` | `"2022/2022"` | Fabricação/modelo, entre aspas. |
| `km` | `38500` | Só número. |
| `preco` | `129900` | Só número. Use `""` para mostrar "Consulte". |
| `cambio` | `"Automático"` | |
| `combustivel` | `"Flex"` | |
| `cor` | `"Prata"` | |
| `destaque` | `true` ou `false` | Só um carro com `true`. |
| `fotos` | `["fotos/a.jpg", "fotos/b.jpg"]` | Primeira = capa. |
| `descricao` | `"Único dono..."` | Opcional. |
| `opcionais` | `["Teto solar", "Couro"]` | Opcional. |

### Dicas para as fotos
- Formato **JPG**, largura de **1600 px** é suficiente. Fotos de celular muito grandes deixam o site lento: reduza em sites como squoosh.app ou tinypng.com antes de subir.
- Proporção ideal **16:9 ou 16:10** (deitada). Fotos em pé ficam com faixas brancas nas laterais.
- Para fundo branco: ferramentas de remover fundo (remove.bg, Canva, Photoroom) ajudam a deixar a capa igual à referência.

---

## 6.1 Como TRATAR AS FOTOS (deixar profissionais)

> **Regra do cliente (18/12/2026):** *"Não tire o fundo dos carros que estão no catálogo."* As fotos do estoque mantêm o fundo real da loja. O recorte (sem fundo) é usado **somente** no carrossel "Explore nossos modelos".

As fotos enviadas pela loja são tiradas no pátio, quase sempre na vertical. O script `ferramentas/tratar-fotos.py` padroniza tudo:

1. **Ajuste de luz, contraste, cor e nitidez** na foto original.
2. **Enquadramento horizontal 4:3** em volta do carro (`NOME.jpg`), mantendo o fundo real. É a foto do cartão do estoque, do destaque e a 1ª foto da página do carro.
3. **Foto completa** (`NOME-completa.jpg`): a original inteira com os mesmos ajustes, mostrando a fachada da loja. É a 2ª foto da página do carro.
4. **Recorte com fundo transparente** (`NOME-recorte.webp`), feito com inteligência artificial (biblioteca `rembg`, modelo `birefnet-general`). Só serve para o carrossel quando a foto da loja for horizontal e com o carro inteiro; senão, use foto de estúdio da internet (seção 6.2).
5. Opcional: `FUNDO_BRANCO=1` gera também `NOME-branco.jpg` (carro sobre fundo branco), caso algum cliente queira esse estilo.

O tratamento é honesto: não apaga riscos, não muda a cor do carro, não altera rodas nem acessórios.

Como usar:
```
pip install "rembg[cpu]" pillow
python ferramentas/tratar-fotos.py PASTA_COM_AS_FOTOS_DO_CLIENTE fotos/
```
Nomeie cada foto original com o `id` do carro (ex.: `hilux-srx-2022.jpg`). No `estoque.js`, use `fotos: ["fotos/ID.jpg", "fotos/ID-completa.jpg"]`. Os arquivos `-recorte.webp` que forem usados no carrossel vão para `assets/img/modelos/`; os outros podem ser apagados. Leva cerca de 1 minuto por foto em computador sem placa de vídeo.

Confira os recortes do carrossel: se pegarem um pedaço de toldo ou de outro carro, escolha outra foto daquele modelo.

Dica para o cliente fotografar: carro inteiro no quadro (sem cortar para-choque nem rodas), de 3/4 de frente, celular na altura do farol, **de preferência na horizontal**, e sem placas de outras lojas ao fundo.

## 6.2 Fotos do CARROSSEL (estilo estúdio)

Pedido do Gusttavo: o carrossel deve ter fotos com cara de estúdio, como a referência da Porsche. Quando a loja não tiver foto boa (na horizontal, carro inteiro) de um modelo, **buscar o mesmo modelo na internet** e aplicar a mesma edição.

Como foi feito para a V-Car:
1. **Fonte:** Wikimedia Commons, só fotos com licença livre que permite uso comercial (CC0, CC BY, CC BY-SA). Escolhida uma foto de 3/4 de frente, carro inteiro, da geração mais próxima do estoque.
2. **Download:** pelas miniaturas oficiais de 1920 px (o Wikimedia bloqueia download do arquivo original em série). O pedido se identifica com o link do repositório no User-Agent, como a regra do Wikimedia exige (autorizado pelo Gusttavo).
3. **Edição:** recorte do fundo com `rembg` (modelo `birefnet-general`), ajuste de contraste, cor e nitidez, placa coberta com uma plaqueta neutra escura e sombra projetada no site (CSS). O carro não é alterado.
4. **Arquivos:** `assets/img/modelos/MODELO.webp` (fundo transparente, até 1400 px).
5. **Créditos obrigatórios:** a tabela fica em `assets/img/modelos/CREDITOS.md` e na página `creditos.html`, com link no rodapé ("Créditos das imagens", campo `creditosImagens` no `config.js`). Ao trocar uma foto, atualize os dois.

Fotos usadas hoje:

| Modelo | Arquivo no Wikimedia Commons | Licença |
|---|---|---|
| Toyota Hilux | 2023 Toyota Hilux GR Sport D-4D 4WD DCB.jpg | CC BY-SA 4.0 |
| RAM 2500 | 20 Ram 2500 Laramie Longhorn.jpg | CC0 |
| Ford Ranger | 2024 Ford Ranger V6 Limited (Argentina), front side.jpg | CC BY 4.0 |
| Chevrolet S10 | Chevrolet S-10 High Country 2019.jpg | CC BY 4.0 |
| VW Amarok | 2015 Volkswagen Amarok (2H MY16) TDI400 Highline 4MOTION 4-door utility.jpg | CC BY 2.0 |
| Nissan Frontier | 2024 Nissan Navara Double-Cab PRO-4X.jpg (Navara é o nome da Frontier fora do Brasil) | CC BY-SA 4.0 |
| Fiat Toro | 2019 Fiat Toro 2.0 Volcano 4x4.jpg | CC BY 4.0 |
| Fiat Strada | Fiat Strada Mk6 Volcano in Uruguay - front.jpg | CC BY-SA 4.0 |

Autores e links completos: `assets/img/modelos/CREDITOS.md`.

> Se o cliente mandar fotos próprias boas (horizontal, carro inteiro, sem muita coisa atrás), prefira as dele.

## 7. Como PUBLICAR (colocar no ar)

### Opção A: GitHub Pages (grátis)
1. No repositório do cliente no GitHub, vá em **Settings > Pages**.
2. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e clique em **Save**.
3. Em 1 a 2 minutos o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
4. Domínio próprio (ex.: `garagemx.com.br`): em **Settings > Pages > Custom domain**, digite o domínio. No registro do domínio (Registro.br, Hostinger etc.) crie um registro **CNAME** `www` apontando para `SEU-USUARIO.github.io` e registros **A** do domínio raiz para os IPs que o GitHub indica na própria página de ajuda dele.
5. Observação: no plano gratuito do GitHub, o Pages só funciona com repositório **público**.

### Opção B: Netlify (grátis)
1. Entre em netlify.com, clique em **Add new site > Deploy manually** e arraste a pasta do projeto. Pronto.
2. Ou conecte ao repositório do GitHub para publicar sozinho a cada alteração.

Sempre que atualizar o estoque, basta subir os arquivos alterados (GitHub) ou arrastar a pasta de novo (Netlify manual).

---

## 8. Histórico de alterações

### 18/12/2026 — Versão 1.0 do modelo
- Levantamento de requisitos e plano de 3 passos aprovado pelo Gusttavo.
- Repositório `gusttavoteles/garagemteste` conectado ao projeto.
- Criados `index.html`, `veiculo.html`, `assets/css/style.css`, `assets/js/app.js`.
- Criados `config.js` (cliente de exemplo "Garagem Modelo") e `estoque.js` com 6 carros de exemplo (Toyota Corolla, Jeep Compass, Honda Civic, Chevrolet Onix, Toyota Hilux, Volkswagen T-Cross). Dados fictícios.
- Criados logo de exemplo (`assets/img/logo.svg`), imagem "sem foto" e 12 ilustrações SVG de carro com fundo branco em `fotos/` para servir de exemplo até chegarem as fotos reais.
- Testado no Google Chrome em tela de notebook (1366 px) e de celular (390 px): página inicial, filtro, página do veículo e links de WhatsApp.
- Criados `docs/DOCUMENTACAO.md` (este arquivo) e `docs/PROMPTS.md`.

### 18/12/2026 — Versão 1.1: seção "Explore nossos modelos" e foco em camionetes
- Pedido do Gusttavo: *"Adicione uma section no site onde constará um filtro como no print encaminhado. Nesse filtro, irá mostrar alguns modelos de camionetes (O cliente trabalha apenas com camionete)."*
- Nova seção carrossel em `index.html` (entre o destaque e o estoque), lógica em `assets/js/app.js` (função `carrosselModelos`) e estilo em `assets/css/style.css` (bloco "explore os modelos").
- `config.js`: novos campos `tituloModelos` e `modelos` (7 picapes de exemplo: Toyota Hilux, Ford Ranger, Chevrolet S10, Volkswagen Amarok, Mitsubishi L200 Triton, Nissan Frontier, Fiat Toro). Slogan trocado para camionetes.
- `estoque.js`: os 6 carros de exemplo viraram 8 camionetes de exemplo (dados fictícios).
- Ilustrações: removidos os sedãs de exemplo; criadas ilustrações de picape com fundo branco em `fotos/` e com fundo transparente em `assets/img/modelos/`.
- Testado no Chrome (notebook e celular): setas, indicadores, botão "Ver no estoque" filtrando a vitrine e link do WhatsApp.

### 18/12/2026 — Versão 1.2: efeito de fundo vermelho no carrossel
- Pedido do Gusttavo: *"coloque um efeito igual da foto encaminhada. porem na paleta vermelha"* (mesmo print da Aston Martin São Paulo).
- Fundo da seção "Explore nossos modelos" refeito em `assets/css/style.css`:
  - brilho radial vermelho no centro, escurecendo até quase preto nas bordas;
  - leque de raios finos (efeito art déco) saindo de trás do carro, que se apagam nas bordas (`.modelos::before`);
  - vinheta escura nas laterais, no topo e embaixo (`.modelos::after`);
  - sombra projetada abaixo do carro (`drop-shadow` na imagem).
- O botão "Consultar no WhatsApp" agora é preenchido em vermelho, como o segundo botão do print.
- As cores do efeito ficam em `config.js > cores`: `modelosCor` (centro, padrão `#7A0F1A`), `modelosEscuro` (bordas, padrão `#1A0205`) e `modelosBrilho` (brilho atrás do carro). Para outro cliente, é só trocar essas três cores (ex.: verde `#0E4A3F` / `#03140F` / `rgba(40,160,130,.4)`).
- Testado no Chrome (notebook e celular).

### 18/12/2026 — Versão 2.0: site da V-Car Motors
- Pedido do Gusttavo: *"a garagem que vamos gerar é a V-Car Motors (Vendas Caminhonete/Hilux/Lojas De Veículo/Vendas Carros/SW4/Carros De Luxo/Veículos Semi-novos). Pegue algumas fotos postadas, analise, edite para ficar fotos profissionais e poste"*.
- Pesquisa: encontrada a V-Car Motors de Goiânia e seus 31 anúncios no NaPista. O Instagram bloqueia acesso automático, então as fotos vieram do NaPista (são as mesmas fotos da loja, com a fachada "V-CAR MOTORS").
- Selecionadas as **20 caminhonetes** do estoque (o cliente trabalha com caminhonetes): 7 Hilux, 2 RAM 2500, 4 Ranger, 2 S10, 1 Frontier, 1 Amarok, 1 Toro e 2 Strada. Carros de passeio (Fox, Ka, Onix, Civic, Idea, Nivus, BMW X3, Mercedes C180) e SUVs (Pajero, Haval H9) ficaram de fora.
- Análise das fotos: todas tiradas no pátio, quase todas na vertical, com toldo e bandeirinhas atrás e placa coberta com a plaqueta da loja.
- Tratamento com `ferramentas/tratar-fotos.py`: capa com fundo branco e sombra, foto da loja com luz/cor/nitidez ajustadas e recorte transparente para o carrossel. O primeiro teste com o modelo `isnet-general-use` pegava o toldo junto; o modelo `birefnet-general` resolveu.
- `config.js`: nome, slogan, logo (topo e rodapé), WhatsApp, endereço, mapa (coordenadas do anúncio), Instagram, cores da marca e carrossel "Explore nossas caminhonetes" com 8 modelos usando os recortes das fotos reais.
- `estoque.js`: 20 veículos com marca, modelo, versão, ano, km e preço **iguais aos anúncios**. Câmbio e combustível deduzidos da versão; cor deduzida da foto. Descrição e opcionais ficaram vazios porque os anúncios não trazem; o Gusttavo pode completar.
- Destaque da página inicial: Hilux SRX Plus 2024 vermelha (trocado na v2.1).
- Novo campo `logoRodape` no `config.js` (logo alternativo para o rodapé escuro).
- Removidas as ilustrações de exemplo (`fotos/exemplo-*`, `assets/img/modelos/*.svg`) e o logo de exemplo.

### 18/12/2026 — Versão 2.1: catálogo com o fundo original das fotos
- Pedido do Gusttavo: *"Não tire o fundo dos carros que estão no catálogo."*
- As fotos do estoque (cartões, destaque e página do carro) voltaram a ser as **fotos originais da loja**, com luz, cor e nitidez ajustadas e enquadradas na horizontal (4:3) em volta do carro. A 2ª foto de cada carro é a original inteira (`-completa.jpg`).
- Removidas as capas com fundo branco. Os recortes sem fundo continuam **só no carrossel**.
- CSS: cartões, destaque e miniaturas em 4:3 preenchendo o quadro (`object-fit: cover`); galeria mostra a foto inteira.
- Destaque da página inicial trocado para a RAM 2500 Rodeo Edition 2024 (a foto da Hilux vermelha mostra a placa de uma loja vizinha ao fundo).
- `ferramentas/tratar-fotos.py` atualizado para gerar esse padrão (fundo branco só com `FUNDO_BRANCO=1`).

### 18/12/2026 — Versão 2.2: carrossel com fotos de estúdio
- Pedido do Gusttavo: *"Não gostei disso. Se caso não tiver a foto das caminhonetes na horizontal. Busque o mesmo modelo na internet e coloque. Faça a mesma edição e qualidade da foto encaminhada mostrando o site da Porsche. Corrija as alterações"*.
- As fotos da loja são verticais e com o carro cortado, então os 8 modelos do carrossel passaram a usar fotos do Wikimedia Commons (licença livre), editadas no estilo estúdio (seção 6.2).
- Novos arquivos `assets/img/modelos/{hilux,ram,ranger,s10,amarok,frontier,toro,strada}.webp`; removidos os recortes `vcar-*.webp`.
- Nova página `creditos.html` e `assets/img/modelos/CREDITOS.md`, link "Créditos das imagens" no rodapé (campo `creditosImagens`).
- Liberados no ambiente os sites `commons.wikimedia.org` e `upload.wikimedia.org`.

### 18/12/2026 — Versão 2.3: carrossel em primeiro lugar
- Pedido do Gusttavo: *"coloque essa tela em primeiro lugar no site"* (print do carrossel "Explore nossas caminhonetes").
- Ordem da página inicial agora: topo com logo > carrossel "Explore nossas caminhonetes" > carro em destaque > estoque com filtro > rodapé. Mudança só no `index.html` (ordem das seções) e um ajuste de espaçamento no destaque.

### 18/12/2026 — Versão 2.4: tema escuro (fundo preto)
- Pedido do Gusttavo: *"coloque o fundo do site na paleta preta"*.
- Novo campo `tema` no `config.js`: `"escuro"` (fundo preto, usado na V-Car) ou `"claro"` (fundo branco, como antes).
- No tema escuro: fundo `#0C0C0D`, cartões e ficha técnica em `#161618`, bordas `#2A2A2E`, textos claros, topo preto com o logo claro (`logoRodape`), rodapé preto. O carrossel continua com o efeito vermelho; preços continuam no vermelho da marca e botões do WhatsApp em verde.
- CSS: cores passaram a usar variáveis (`--texto`, `--superficie`, `--topo-fundo`, `--rodape-fundo`) e a classe `.tema-escuro` troca todas de uma vez. O JS (`aplicarMarca`) liga a classe conforme o `config.js`.
- Testado no Chrome: página inicial, página do carro e celular.

### Próximos passos
- [ ] Gusttavo revisar o visual e pedir ajustes.
- [ ] Publicar no GitHub Pages ou Netlify (passo 3 do plano).
- [x] Trocar pelos dados, logo e fotos do primeiro cliente real (V-Car Motors).
- [ ] Conferir preços e disponibilidade com a V-Car antes de publicar (o estoque é de 18/12/2026).
- [ ] Completar descrição e opcionais de cada carro.
- [ ] Confirmar horário de funcionamento (ficou escondido).
