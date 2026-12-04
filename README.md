# Biblioteca Dom Orione — PWA v86

Atualização editorial do relato **«Para que não lhes falte o pão»**, do livro *As Três Feras*, páginas 8–10. O registro existente `bel-pao` foi revisado, sem criar duplicação: seis blocos narrativos e sete notas explicativas.

## Atualizar o site que já está publicado

O repositório `dorotheamenegon/cartasorionitas` já contém `manifest.webmanifest` v85 e os ícones PNG na raiz. Para atualizar o conteúdo desta edição, substitua na raiz publicada apenas:

- `index.html`
- `sw.js`

Não é preciso alterar os PDFs ou a biografia. Mantenha na mesma raiz `manifest.webmanifest`, `offline.html`, `icon-192.png` e `icon-512.png`.

## Publicação completa

Se preferir reconstruir a publicação inteira, envie todos os arquivos e pastas deste pacote para a raiz do GitHub Pages, sem criar uma pasta extra. Os ícones usados pelo manifesto ficam na raiz (`icon-192.png` e `icon-512.png`), não numa pasta `icons/`.

## Instalação PWA

O site deve estar em HTTPS. Depois de publicar, abra a página no Chrome Android, aguarde a atualização do Service Worker e recarregue. O botão «Instalar app» chama a confirmação nativa quando o Chrome disponibiliza o evento de instalação. Nenhum site pode forçar a instalação quando o navegador ainda não considera o PWA instalável.

## Conteúdo preservado

- 319 registros, sem duplicações.
- Biografia oficial do Vaticano.
- Cartas e escritos anteriores.
- PDFs originais incluídos em `fontes/`.
- O livro *As Três Feras*, PDF espanhol de 58 páginas.
