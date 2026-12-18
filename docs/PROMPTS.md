# Prompts para recriar o catálogo para outro cliente

Copie e cole os prompts abaixo no Claude, na ordem. Troque tudo que estiver entre `[COLCHETES]`.

Existem dois caminhos:

- **Caminho rápido (recomendado):** reaproveitar este repositório como modelo. Use os prompts 1, 2, 3 e 4.
- **Caminho do zero:** gerar o site inteiro novamente sem este repositório. Use o prompt 0 e depois os prompts 2, 3 e 4.

---

## Prompt 0: criar o site do zero (só se não tiver este repositório)

```
Crie um catálogo online de carros seminovos para uma garagem, como site estático em HTML, CSS e JavaScript puros, sem framework, sem servidor e sem dependências externas. O site precisa funcionar abrindo o index.html direto no navegador e também no GitHub Pages. Todos os textos do site em português do Brasil.

Estrutura de arquivos obrigatória:
- index.html: página inicial
- veiculo.html: página de detalhes, recebe o carro por ?id=ID
- config.js: define window.GARAGEM com os dados do cliente (nome, slogan, logo, whatsapp só com números incluindo 55 e DDD, mensagemWhatsapp com o marcador {veiculo}, cores {principal, destaque, fundo}, endereco, telefone, horario, instagram, facebook, mapa). Campos vazios ficam escondidos no site.
- estoque.js: define window.ESTOQUE como lista de carros com os campos id, marca, modelo, versao, ano (texto "2022/2022"), km (número), preco (número, ou "" para mostrar "Consulte"), cambio, combustivel, cor, destaque (true/false), fotos (lista de caminhos, a primeira é a capa), descricao, opcionais (lista).
- assets/css/style.css e assets/js/app.js: visual e lógica, que nunca precisam mudar entre clientes.
- assets/img/logo.svg (logo de exemplo) e assets/img/sem-foto.svg.
- fotos/: ilustrações SVG de carro de perfil com fundo branco, uma por cor, com o texto "FOTO DE EXEMPLO", para usar até chegarem as fotos reais.
- .nojekyll vazio.
Comente config.js e estoque.js em português explicando, para um leigo, como trocar os dados, adicionar e remover carros.

Visual (inspirado em sites de montadoras premium, minimalista, muito espaço livre, tipografia Helvetica/Arial, sem copiar marca de ninguém). Tema configurável em config.js > tema: "escuro" (fundo preto #0C0C0D, cartões #161618, bordas #2A2A2E, textos claros, topo e rodapé pretos com o logo claro) ou "claro" (fundo branco), usando variáveis CSS e uma classe .tema-escuro:
- Topo fixo com o logo do cliente centralizado.
- Seção de destaque logo abaixo do carrossel: slogan pequeno em caixa alta, foto grande do carro com destaque: true em fundo branco (se nenhum, o primeiro), marca em caixa alta espaçada, modelo e versão em letra grande e fina, ano, km, câmbio e combustível, preço na cor de destaque, botões "Ver detalhes" e "Tenho interesse" (WhatsApp).
- Seção "Explore nossos modelos" como PRIMEIRA seção da página, logo abaixo do topo (antes do destaque): carrossel com fundo vermelho escuro (brilho radial vermelho no centro escurecendo até quase preto nas bordas, leque de raios finos art déco saindo de trás do carro e sumindo nas bordas, vinheta escura nas laterais e sombra projetada embaixo do carro; as três cores do efeito ficam em config.js > cores como modelosCor, modelosEscuro e modelosBrilho), o segundo botão preenchido na cor do efeito, título centralizado, imagem grande do modelo com fundo transparente, setas finas (← →) dos dois lados do texto, chamada curta em caixa alta e negrito, nome do modelo grande, descrição de uma linha, botão branco "Ver no estoque (N)" (filtra a vitrine por marca e modelo e rola até ela; some se N for 0) e botão contornado "Consultar no WhatsApp" (mensagem perguntando se têm aquele modelo disponível). Indicadores em tracinhos embaixo, troca com animação deslizante, setas do teclado e deslizar o dedo no celular. Os slides vêm de config.js: tituloModelos e modelos (lista com marca, modelo, chamada, descricao, imagem em assets/img/modelos/). Se modelos estiver vazio, a seção some.
- Seção "Nosso estoque" com contagem de veículos, filtro por Marca e Modelo (o select de modelo mostra só os modelos da marca escolhida) e botão Limpar. O filtro também deve ler ?marca= e ?modelo= da URL.
- Grade de cartões: foto com fundo branco, marca, modelo, versão, ano, km, câmbio, preço, botões "Detalhes" e "WhatsApp".
- Página do veículo: galeria com foto principal e miniaturas clicáveis, marca, modelo, versão, preço, botão verde grande "Tenho interesse neste veículo", ficha técnica em grade (ano, quilometragem, câmbio, combustível, cor), "Sobre o veículo" e "Opcionais" em etiquetas. Se o id não existir, mostrar "Este veículo não está mais disponível" com link para o estoque.
- Rodapé na cor principal com logo em branco, endereço com link do mapa, telefone, horário, redes sociais e copyright com o ano atual.
- Botão flutuante redondo do WhatsApp no canto inferior direito.
- As cores do config.js viram variáveis CSS. Preço formatado em reais sem centavos, km com ponto de milhar.
- WhatsApp pelo link https://wa.me/NUMERO?text=MENSAGEM, com a mensagem pronta citando marca, modelo, versão e ano do carro.
- Responsivo: no celular os filtros e botões ocupam a largura toda e a página do veículo vira uma coluna.
- Escape de HTML em todos os dados vindos do estoque.

Preencha com uma garagem de exemplo [que trabalha apenas com camionetes], 7 modelos no carrossel e 8 veículos de exemplo [todos picapes: Hilux, Ranger, S10, Amarok, L200 Triton, Frontier, Toro]. Crie também ilustrações SVG de picape com fundo transparente para o carrossel. Depois teste abrindo no Chrome em tamanho de notebook e de celular, corrija o que estiver quebrado, e crie docs/DOCUMENTACAO.md explicando estrutura, como criar para um novo cliente, como atualizar o estoque todo mês e como publicar no GitHub Pages e no Netlify.
```

---

## Prompt 1: criar o site de um novo cliente a partir do modelo

```
Use o repositório https://github.com/gusttavoteles/garagemteste como modelo. Crie o site de um novo cliente no repositório [https://github.com/USUARIO/NOME-DO-REPOSITORIO-NOVO] (copie todos os arquivos do modelo para ele).

Siga o docs/DOCUMENTACAO.md do modelo. Altere somente config.js, assets/img/ (logo), fotos/ e estoque.js. Não altere app.js nem style.css, a não ser que eu peça.

Dados do cliente:
- Nome da garagem: [NOME]
- Slogan: [FRASE CURTA, ou "crie um"]
- WhatsApp: [(DDD) NÚMERO]
- Mensagem do WhatsApp: [ou "manter a padrão"]
- Tema: [escuro (fundo preto) / claro (fundo branco)]
- Cor principal: [#HEX ou "tire do logo"]
- Cor de destaque: [#HEX ou "tire do logo"]
- Endereço: [ENDEREÇO COMPLETO]
- Telefone: [TELEFONE]
- Horário: [HORÁRIO]
- Instagram: [LINK ou "não tem"]
- Facebook: [LINK ou "não tem"]
- Logo: [anexo o arquivo / caminho do arquivo]

Seção "Explore nossos modelos" (carrossel): o cliente trabalha com [TIPO, ex.: apenas camionetes]. Mostre estes modelos: [Marca Modelo, Marca Modelo, ...]. Para cada um, crie uma chamada curta em caixa alta e uma descrição de uma linha [ou: use estes textos ...]. Cores do fundo do carrossel: [paleta vermelha padrão / outra cor, ex.: verde]. Imagens: [anexo PNGs com fundo transparente / mantenha as ilustrações de exemplo]. Título da seção: [ou "manter Explore nossos modelos"].

Por enquanto mantenha os carros e fotos de exemplo [ou: use o estoque do Prompt 2].
Atualize o histórico de alterações no docs/DOCUMENTACAO.md do novo repositório, teste no navegador (notebook e celular), mostre prints e suba os arquivos.
```

---

## Prompt 1.1: buscar fotos e estoque publicados pelo cliente e tratar as fotos

```
O cliente é a [NOME DA LOJA] de [CIDADE - UF] ([o que vende]). Encontre os anúncios publicados pela loja [no NaPista / Webmotors / OLX / site próprio: LINK, se souber]. Pegue as fotos e os dados (marca, modelo, versão, ano, km, preço) dos veículos [apenas caminhonetes / todos].
Analise as fotos e trate com o script ferramentas/tratar-fotos.py (modelo birefnet-general). NÃO tire o fundo das fotos do catálogo: no estoque use a foto original com luz, cor e nitidez ajustadas, enquadrada na horizontal (4:3) em volta do carro, e a foto original inteira como 2ª foto. O recorte sem fundo é usado só no carrossel. Não altere o veículo em si (nada de apagar riscos ou mudar cor). Evite como destaque fotos com placas de outras lojas ao fundo. Confira os recortes do carrossel e descarte os que pegarem toldo ou outros carros.
Pegue também o logo publicado pela loja, deixe com fundo transparente (uma versão para o topo branco e outra para o rodapé escuro) e use as cores da marca no config.js.
Carrossel "Explore nossos modelos": precisa de fotos com cara de estúdio (carro inteiro, 3/4 de frente, horizontal). Se a loja não tiver foto assim de um modelo, busque o mesmo modelo (mesma geração) no Wikimedia Commons, só com licença livre que permita uso comercial, baixe pelas miniaturas de 1920 px e faça a mesma edição: fundo removido (birefnet-general), luz, cor e nitidez ajustadas e placa coberta. Registre autor, licença e link de cada foto em assets/img/modelos/CREDITOS.md e em creditos.html.
Monte o estoque.js com os dados reais, use as fotos editadas no carrossel "Explore nossos modelos", atualize o histórico no docs/DOCUMENTACAO.md, teste no notebook e no celular, mostre prints e suba os arquivos.
```

---

## Prompt 2: cadastrar o primeiro estoque ou atualizar o estoque do mês

```
Atualize o estoque do site no repositório [https://github.com/USUARIO/NOME-DO-REPOSITORIO]. Siga a seção "Como ATUALIZAR O ESTOQUE" do docs/DOCUMENTACAO.md.

Fotos: [anexo as fotos / estão na pasta CAMINHO]. Renomeie as fotos sem espaço e sem acento, reduza para no máximo 1600 px de largura em JPG, e coloque em fotos/.

REMOVER (vendidos):
- [Marca Modelo Ano]
- [Marca Modelo Ano]

ADICIONAR:
- Marca: [ ] | Modelo: [ ] | Versão: [ ] | Ano: [ / ] | Km: [ ] | Preço: [ ] | Câmbio: [ ] | Combustível: [ ] | Cor: [ ] | Fotos: [nomes dos arquivos, a capa primeiro] | Descrição: [ ] | Opcionais: [ , , ]
- (repita uma linha por carro)

ALTERAR PREÇO:
- [Marca Modelo Ano]: de [R$] para [R$]

DESTAQUE da página inicial: [Marca Modelo Ano]

Apague as fotos dos carros removidos. Confira no navegador se todos os carros aparecem com foto, registre no histórico do docs/DOCUMENTACAO.md e suba os arquivos.
```

---

## Prompt 3: publicar o site

```
Publique o site do repositório [https://github.com/USUARIO/NOME-DO-REPOSITORIO] no [GitHub Pages / Netlify], seguindo a seção "Como PUBLICAR" do docs/DOCUMENTACAO.md. [Configure o domínio próprio DOMINIO.com.br e me diga exatamente quais registros DNS eu preciso criar no REGISTRO.BR/HOSPEDAGEM.] Teste o link publicado no celular e no notebook, registre no histórico do docs/DOCUMENTACAO.md e me mande o link.
```

---

## Prompt 4: ajustes visuais (opcional)

```
No site do repositório [https://github.com/USUARIO/NOME-DO-REPOSITORIO], faça este ajuste: [DESCREVA, ex.: "aumentar o logo do topo", "trocar a fonte", "adicionar filtro por faixa de preço", "adicionar campo de ano no filtro"].
Mantenha config.js e estoque.js compatíveis com o modelo. Teste no notebook e no celular, mostre prints, registre no histórico do docs/DOCUMENTACAO.md e suba os arquivos.
```

---

## Registro: prompts usados para criar este modelo

Para referência, estas foram as mensagens que deram origem à versão 1.0 (18/12/2026):

1. *"Vamos criar um modelo de catálogo online para garagens de carro. Esse modelo ficará pronto e depois vamos alterar o nome, logo e caracteristicas para cada cliente."*
2. Respostas às perguntas de requisitos: *"Eu crio o primeiro estoque, e o cliente me encaminha as fotos mensalmente para fazer a alteração dentro do site. / O cliente filtra a marca e modelo, e encaminha a solicitação por whatsapp para verificar sobre aquele veículo. / Tenho a referência do site da Porsche Brasil (página do Cayenne) - Onde consta a logo no centro da tela, e a primeira foto é de um carro com fundo branco. / Orçamento e prazo já foi cobrado."*
3. *"Tudo que for realizado, deve ser documentado em um arquivo. Crie outro arquivo com todos os prompts exatos para criar o mesmo site futuramente para outro cliente. Você irá subir os arquivos em https://github.com/gusttavoteles/garagemteste"*
4. *"Adicione uma section no site onde constará um filtro como no print encaminhado. Nesse filtro, irá mostrar alguns modelos de camionetes (O cliente trabalha apenas com camionete)."* (print do carrossel "Explore nossa gama de modelos" do site da Aston Martin São Paulo, usado só como referência de layout)
5. *"coloque um efeito igual da foto encaminhada. porem na paleta vermelha"* (efeito de fundo do mesmo print)
6. *"a garagem que vamos gerar é a V-Car Motors (Vendas Caminhonete/Hilux/Lojas De Veículo/Vendas Carros/SW4/Carros De Luxo/Veículos Semi-novos). Pegue algumas fotos postadas, analise, edite para ficar fotos profissionais e poste"*
7. *"Não tire o fundo dos carros que estão no catálogo."*
8. *"Não gostei disso. Se caso não tiver a foto das caminhonetes na horizontal. Busque o mesmo modelo na internet e coloque. Faça a mesma edição e qualidade da foto encaminhada mostrando o site da Porsche. Corrija as alterações"* (sobre o carrossel)
9. *"coloque essa tela em primeiro lugar no site"* (o carrossel "Explore nossas caminhonetes")
10. *"coloque o fundo do site na paleta preta"*
