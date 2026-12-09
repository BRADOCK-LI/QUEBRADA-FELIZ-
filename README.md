# Quebrada Feliz

Projeto em prol das crianças da quebrada.

Repositório: [BRADOCK-LI/QUEBRADA-FELIZ-](https://github.com/BRADOCK-LI/QUEBRADA-FELIZ-).

Site do projeto em português, feito em HTML, CSS e JavaScript, para publicação no GitHub Pages. Sem instalação de pacotes e sem etapa de compilação.

## O que tem no site

- Visual inspirado em streetwear, com tipografia de cartaz, adesivos e cores acolhedoras.
- Foto real na abertura, preservada em seu arquivo e enquadramento originais, com visualizador ampliado.
- As 50 fotografias únicas selecionadas dos arquivos fornecidos pelo responsável estão distribuídas em quatro momentos: sorrisos, brincadeira, cuidado e comunidade. Os destaques conduzem até os caminhos de apoio; cada momento tem um álbum expansível com todos os registros restantes.
- Fotografias em WebP com versões responsivas e carregamento gradual. A ampliação usa arquivos de até 3.000 pixels no lado maior, com qualidade 92; a página escolhe arquivos menores conforme o espaço disponível. As proporções, as cores e as marcas já presentes nas fotos são preservadas, sem recortes ou filtros criativos.
- Página separada em `docs/filme.html` com as 50 fotografias únicas em um rolo de filme contínuo, quadros de dimensões iguais e imagens inteiras, sem recortes. Mantém a ordem temática do catálogo: sorrisos, brincadeira, cuidado e comunidade. Inclui pausa, três velocidades, seleção de fotografia e navegação por momentos. Inicia pausado com movimento reduzido; sem JavaScript, o rolo permite navegação horizontal.
- História real aprovada, dividida em três capítulos com índice navegável.
- Público do Dia das Crianças de 2023 a 2026, sem somar participantes de edições diferentes.
- Missão, visão, valores e próximos passos, distinguindo planos de ações já realizadas.
- Apoio, voluntariado e parcerias pelo Instagram oficial @quebrada_feliz_.
- Menu mobile com teclado e foco, texto ampliável, progresso de leitura e compartilhamento.
- O visualizador permite avançar e voltar pelas fotos, usar as setas do teclado, fechar com Escape e retornar ao elemento que o abriu. Os álbuns e os links das fotos continuam funcionando sem JavaScript.
- Conteúdo legível sem JavaScript e animações que respeitam movimento reduzido.

## Conteúdo

A história de Lucas, João, Sr. Manuel e Jeferson (Jefin) foi fornecida e aprovada pelo responsável. Datas e números seguem esse relato. A perda de Jefin é apresentada com respeito, sem atribuir causa clínica. O antigo conto fictício foi substituído. A imagem ilustrativa da rua permanece no repositório, mas não é usada no layout atual.

O projeto está em processo de formalização como ONG. Oficinas de hip-hop, dança, grafite e o curso de barbeiro são planos em preparação. Os botões de apoio levam ao Instagram oficial informado pelo responsável. O site não coleta inscrições nem recebe pagamentos.

A aparência fica em docs/styles.css, os textos em docs/index.html e as interações em docs/script.js.

A distribuição das fotografias também usa docs/photo-story.css. Os arquivos otimizados ficam em docs/assets/registros, com um catálogo que relaciona cada imagem à fonte enviada e ao seu capítulo. A sequência é temática; não atribui datas, nomes ou funções não confirmados às pessoas retratadas. As fotografias originais permanecem na pasta do Drive do responsável. Duas cópias repetidas foram retiradas da galeria e do filme; o catálogo mantém os 50 registros distintos na ordem temática.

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
node --check docs/filme.js
```

## Arquivos

```text
docs/index.html
docs/styles.css
docs/photo-story.css
docs/filme.html
docs/filme.css
docs/filme.js
docs/script.js
docs/assets/registros/catalog.json
docs/assets/quebrada-hero.webp
docs/assets/quebrada-feliz-brincadeira-com-bola.jpeg
docs/assets/sun.svg
```

Fluxo de publicação baseado na [documentação oficial do GitHub Pages](https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically).

