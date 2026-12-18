# Catálogo Modelo para Garagens

Modelo de catálogo online para garagens de carros seminovos. Cliente atual: **V-Car Motors** (Goiânia - GO). O visitante filtra por marca e modelo e chama a garagem no WhatsApp com a mensagem pronta sobre o carro.

**Para ver:** abra o arquivo `index.html` no navegador.

## O que muda para cada cliente
- `config.js` — nome, logo, cores, WhatsApp, endereço, redes sociais
- `assets/img/` — logo e fotos do carrossel (créditos em `assets/img/modelos/CREDITOS.md`)
- `estoque.js` — lista de carros
- `fotos/` — fotos dos carros (tratadas com `ferramentas/tratar-fotos.py`)

## Documentação
- [docs/DOCUMENTACAO.md](docs/DOCUMENTACAO.md) — tudo que foi feito, como criar para um novo cliente, atualizar o estoque e publicar
- [docs/PROMPTS.md](docs/PROMPTS.md) — prompts prontos para recriar o site para outro cliente
