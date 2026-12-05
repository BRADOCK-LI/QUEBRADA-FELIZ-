# Quebrada Feliz

Projeto em prol das crianças da quebrada.

Repositório: [BRADOCK-LI/QUEBRADA-FELIZ-](https://github.com/BRADOCK-LI/QUEBRADA-FELIZ-).

Site narrativo em português, feito em HTML, CSS e JavaScript, para publicação no GitHub Pages. Sem instalação de pacotes e sem etapa de compilação.

## O que tem no site

- Uma experiência de leitura com três capítulos e índice navegável.
- Seção de registros do projeto com fotografia, legenda e acesso à imagem completa.
- Abertura com caminhos diretos para conhecer o projeto e ver os registros reais.
- Visualização ampliada da fotografia com fechamento por botão, Escape ou clique fora; o link original continua disponível sem JavaScript.
- Design adaptado para celular, tablet e computador.
- Animações que respeitam a preferência por movimento reduzido.
- Menu acessível, tamanho de texto ajustável e progresso de leitura.
- Compartilhamento nativo quando disponível, cópia de link e alternativa manual.
- Conteúdo legível sem JavaScript.

## Conteúdo

Os três capítulos apresentam um **conto fictício de demonstração**: pessoas, acontecimentos e lugar descritos são imaginários. As imagens da rua na abertura e no intervalo são ilustrativas, geradas por inteligência artificial. A seção **Registros do projeto** apresenta uma fotografia enviada para o site, preservada em seu enquadramento e resolução originais. O próprio site diferencia esses conteúdos para os leitores.

A apresentação do projeto e os registros reais vêm antes do conto. O aviso de ficção aparece também no índice, antes da leitura dos capítulos. O compartilhamento apresenta o Quebrada Feliz como um projeto em prol das crianças.

Para contar outra história, edite os textos de `docs/index.html`. A aparência fica em `docs/styles.css` e as interações em `docs/script.js`. As imagens e o ícone ficam em `docs/assets/`.

## Publicar pelo GitHub Pages

1. Abra **Settings → Pages** neste repositório.
2. Em **Build and deployment → Source**, selecione **Deploy from a branch**.
3. Selecione a branch **main**, a pasta **/docs** e clique em **Save**.
4. O GitHub publica o site automaticamente e mostra o endereço nessa mesma página.
5. Novos commits em `main` atualizam o site automaticamente.

## Abrir localmente

Na pasta do projeto, execute:

```sh
python3 -m http.server 8000 --directory docs
```

Depois abra `http://localhost:8000`. O site funciona sem backend ou banco de dados. As fontes externas usam Google Fonts, com alternativas locais se não houver conexão.

## Verificações

```sh
node --check docs/script.js
```

## Arquivos

```text
docs/index.html
docs/styles.css
docs/script.js
docs/assets/quebrada-hero.webp
docs/assets/quebrada-feliz-brincadeira-com-bola.jpeg
docs/assets/sun.svg
```

Fluxo de publicação baseado na [documentação oficial do GitHub Pages](https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically).
