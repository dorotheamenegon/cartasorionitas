# Biblioteca Dom Orione - PWA v82

Acervo com 319 registros. Esta versao atualiza o relato "As tres feras", incorpora o PDF original em espanhol (58 paginas) e corrige o cache de navegacao de documentos: PDFs abertos em nova aba ficam guardados sob o proprio endereco, sem substituir o arquivo principal da biblioteca.

## Relato atualizado
O registro existente "As tres feras" foi ampliado com o testemunho integral atribuido a Frei Pio (Carlos Pensa), preservando a sequencia do texto-fonte. A referencia foi corrigida para as paginas impressas 1–3. A nota editorial explica a traducao do titulo original "Las tres belvas" por "As tres feras". Nenhum registro duplicado foi criado.

## Fonte original
- `fontes/as-tres-feras.pdf`: PDF em espanhol, 58 paginas, enviado para esta revisao. O link aparece no painel Fontes e no proprio relato. O arquivo e incluido no pacote. Para deixa-lo disponivel offline, abra-o ao menos uma vez enquanto estiver conectado; o service worker o guarda no cache sob seu proprio endereco.

## Instalacao do aplicativo
O botao "Instalar app" chama diretamente a confirmacao nativa do navegador quando o navegador disponibiliza o evento de instalacao (`beforeinstallprompt`). Se o navegador nao permitir a instalacao automatica, a janela informa o procedimento correto para aquele contexto.

IMPORTANTE: um PWA nao pode ser instalado abrindo o arquivo `index.html` diretamente do computador/celular (`file://`) nem pelo link de visualizacao/baixar do HTML. O pacote precisa ser publicado em HTTPS (ou servido em `localhost` durante testes). A instalacao depende tambem do suporte do navegador:
- Android: abrir o endereco HTTPS no Chrome, Edge ou Brave; tocar em "Instalar app". Se a confirmacao nao aparecer, usar o menu do navegador > "Instalar app" ou "Adicionar a tela inicial".
- iPhone/iPad: abrir no Safari > Compartilhar > "Adicionar a Tela de Inicio". O iOS nao oferece o mesmo prompt programatico dos navegadores Chromium.
- Computador: abrir em Chrome ou Edge e usar o botao; se nao houver prompt, usar o menu do navegador > "Instalar pagina como aplicativo".

## Publicacao
Publique TODO o conteudo da pasta `biblioteca-dom-orione-v82` na raiz de um repositorio ou diretorio de hospedagem HTTPS. Para GitHub Pages, envie o conteudo desta pasta para a raiz do repositorio e habilite Pages em Settings > Pages > Deploy from a branch, selecionando a branch principal e a pasta raiz. Depois abra o endereco HTTPS publicado, aguarde a primeira carga e recarregue a pagina antes de tentar instalar.

## Conteudo
- `index.html`: biblioteca completa, v82.
- `manifest.webmanifest`: identidade e configuracao instalavel; `start_url` e `scope` apontam para a raiz do app.
- `sw.js`: cache versionado como `dom-orione-pwa-v82`. A navegacao do app guarda o HTML principal; PDFs e outros documentos sao guardados sob seus proprios enderecos quando abertos.
- `fontes/cartas-volume-1.pdf`: PDF original do Volume I.
- `fontes/cartas-volume-2.pdf`: PDF original do Volume II.
- `fontes/ultimas-cartas.pdf`: caderno italiano das ultimas cartas, 10 paginas.
- `fontes/as-tres-feras.pdf`: livro original em espanhol, 58 paginas.
- `icons/`: icones para Android, iOS e navegadores.
- `offline.html`: pagina de contingencia offline.

## Offline e atualizacoes
A pagina principal, os PDFs dos dois volumes de cartas e o caderno das ultimas cartas sao incluidos no cache inicial. O PDF "As tres feras" e incluido no pacote e passa a ficar disponivel offline depois de ser aberto uma vez enquanto houver conexao. Links externos precisam de internet. Ao publicar a v82, o service worker instala o cache novo e remove o cache anterior.
