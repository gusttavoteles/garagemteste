"""
TRATAMENTO PROFISSIONAL DAS FOTOS DOS VEÍCULOS
------------------------------------------------
Para cada foto da pasta de entrada, gera na pasta de saída:

  NOME.jpg          foto do catálogo: a foto ORIGINAL (com o fundo real da
                    loja) com luz, cor e nitidez ajustadas, enquadrada na
                    horizontal (4:3) em volta do carro. É a 1ª foto no site.
  NOME-completa.jpg a foto original inteira, com os mesmos ajustes.
  NOME-recorte.webp veículo recortado com fundo transparente. Usado SÓ no
                    carrossel "Explore nossos modelos".
  NOME-branco.jpg   (opcional, com FUNDO_BRANCO=1) carro sobre fundo branco.

REGRA DO CLIENTE: as fotos do catálogo (estoque) NÃO têm o fundo removido.
O recorte serve apenas para o carrossel.

O tratamento NÃO altera o veículo: só corrige luz/cor, nitidez e
enquadramento. Riscos, amassados e detalhes continuam visíveis.

Instalação (uma vez):
    pip install "rembg[cpu]" pillow

Uso:
    python ferramentas/tratar-fotos.py PASTA_DAS_FOTOS_ORIGINAIS fotos/

Dicas:
- Nomeie as fotos originais com o id do carro (ex.: hilux-srx-2022.jpg)
  para que os arquivos gerados já fiquem com o nome usado no estoque.js.
- O modelo "birefnet-general" recorta melhor (não pega toldo nem
  enfeites da loja), mas é lento: cerca de 1 minuto por foto sem placa
  de vídeo. Na primeira vez ele baixa ~900 MB.
- Confira as capas: se o recorte pegar algo que não é o carro, use a
  foto "-loja" como capa ou tire uma foto com menos coisas atrás.
"""
import os
import sys
import glob

from PIL import Image, ImageOps, ImageEnhance, ImageFilter, ImageDraw
from rembg import remove, new_session

MODELO = os.environ.get("MODELO", "birefnet-general")


def ajustar(im):
    im = ImageOps.autocontrast(im, cutoff=0.5)       # luz e contraste
    im = ImageEnhance.Color(im).enhance(1.08)         # cor um pouco mais viva
    return ImageEnhance.Sharpness(im).enhance(1.25)   # nitidez


def capa_fundo_branco(carro, largura=1600, altura=1000):
    fundo = Image.new("RGB", (largura, altura), "white")
    escala = min(largura * 0.84 / carro.width, altura * 0.76 / carro.height)
    carro = carro.resize((int(carro.width * escala), int(carro.height * escala)), Image.LANCZOS)
    x = (largura - carro.width) // 2
    y = int(altura * 0.88) - carro.height
    sombra = Image.new("L", (largura, altura), 0)
    ImageDraw.Draw(sombra).ellipse(
        [x + carro.width * 0.04, y + carro.height - 28, x + carro.width * 0.96, y + carro.height + 26], fill=120)
    sombra = sombra.filter(ImageFilter.GaussianBlur(22))
    fundo.paste(Image.new("RGB", (largura, altura), (0, 0, 0)), (0, 0), sombra)
    fundo.paste(carro, (x, y), carro)
    return fundo


def enquadrar(foto, caixa):
    """Recorta a foto na horizontal (4:3) em volta do carro, sem remover o fundo."""
    x0, y0, x1, y1 = caixa
    W, H = foto.size
    largura = min(max((x1 - x0) * 1.12, (y1 - y0) * 1.25 * 4 / 3), W)
    altura = largura * 3 / 4
    if altura > H:
        altura = H
        largura = altura * 4 / 3
    cx = (x0 + x1) / 2
    cy = (y0 + y1) / 2 + (y1 - y0) * 0.04
    esq = min(max(cx - largura / 2, 0), W - largura)
    topo = min(max(cy - altura / 2, 0), H - altura)
    return foto.crop((int(esq), int(topo), int(esq + largura), int(topo + altura)))


def main(entrada, saida):
    os.makedirs(saida, exist_ok=True)
    sessao = new_session(MODELO)
    arquivos = sorted(f for f in glob.glob(os.path.join(entrada, "*"))
                      if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")))
    for caminho in arquivos:
        nome = os.path.splitext(os.path.basename(caminho))[0]
        foto = ImageOps.exif_transpose(Image.open(caminho)).convert("RGB")
        mascara = remove(foto, session=sessao, only_mask=True).point(lambda v: 0 if v < 40 else v)
        tratada = ajustar(foto)

        carro = tratada.copy()
        carro.putalpha(mascara)
        carro = carro.crop(mascara.getbbox())

        recorte = carro.copy()
        recorte.thumbnail((1400, 1400), Image.LANCZOS)
        recorte.save(os.path.join(saida, nome + "-recorte.webp"), quality=88)

        catalogo = enquadrar(tratada, mascara.getbbox())
        catalogo.thumbnail((1600, 1200), Image.LANCZOS)
        catalogo.save(os.path.join(saida, nome + ".jpg"), quality=86, optimize=True, progressive=True)

        completa = tratada.copy()
        completa.thumbnail((1600, 1600), Image.LANCZOS)
        completa.save(os.path.join(saida, nome + "-completa.jpg"), quality=84, optimize=True, progressive=True)

        if os.environ.get("FUNDO_BRANCO") == "1":
            capa_fundo_branco(carro).save(os.path.join(saida, nome + "-branco.jpg"), quality=86, optimize=True, progressive=True)
        print("ok:", nome, flush=True)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(1)
    main(sys.argv[1], sys.argv[2])
