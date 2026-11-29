# Biblioteca Dom Orione - PWA v30

Acervo com 319 registros únicos. Pacote atualizado com o capítulo completo **“Os brincos da mamãe”** (*Los aros de mamá*), de *Don Orione, Padre y Amigo II*, páginas 58–59. O trecho repetido duas vezes no texto recebido foi transcrito uma única vez. O novo registro permanece sem data exata.

O capítulo foi colocado logo após “A Virgem paga seu aluguel”, preservando ambos como narrativas distintas. A recordação em primeira pessoa de Dom Orione confirma o núcleo do episódio: dívida superior a 25 mil liras, os brincos de ouro dados por sua mãe e a chegada de uma benfeitora com 25 notas de mil liras. O cache offline e a página principal estão atualizados para v30.

## Conteúdo
- `index.html`: Biblioteca completa, v30.
- `manifest.webmanifest`: identidade e configuração instalável.
- `sw.js`: cache versionado como `dom-orione-pwa-v30`.
- `icons/`: ícones para Android, iOS e navegadores.
- `offline.html`: página de contingência offline.
- `.nojekyll`: evita processamento Jekyll no GitHub Pages.

## Publicação
O PWA precisa ser servido por HTTPS. Para GitHub Pages, publique o conteúdo desta pasta na raiz de um repositório e habilite Pages em Settings > Pages > Deploy from a branch, selecionando a branch principal e a pasta raiz.

Depois de publicado, abra a URL HTTPS uma vez com internet. O navegador instalará o service worker e armazenará a página e os ícones. O botão “Instalar app” abre a confirmação nativa quando o navegador disponibiliza `beforeinstallprompt`; se não disponibilizar, mostra instruções específicas. No Safari do iPhone ou iPad, use Compartilhar > Adicionar à Tela de Início.

## Offline e atualizações
O conteúdo principal está embutido no HTML e fica disponível offline depois do primeiro carregamento. Links externos, fontes online e documentos que não estejam neste pacote podem continuar exigindo internet. Ao publicar uma nova versão, o service worker troca o cache antigo pelo novo. Cache atual: `dom-orione-pwa-v30`.
