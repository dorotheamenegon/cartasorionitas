# Biblioteca Dom Orione - PWA v84

Pacote completo preparado para corrigir a instalacao no Chrome Android e navegadores compativeis.

## Instalacao direta

1. Publique TODO o conteudo desta pasta em HTTPS. Em GitHub Pages, envie os arquivos e pastas que estao DENTRO de `biblioteca-dom-orione-v84` para a raiz publicada do repositorio. Nao publique somente o HTML e evite uma pasta extra aninhada.
2. Confirme que estes caminhos abrem sem erro: `manifest.webmanifest`, `sw.js`, `icons/icon-192.png` e `icons/icon-512.png`.
3. Abra a pagina publicada no Chrome Android, aguarde alguns segundos e atualize uma vez para o Service Worker novo terminar a instalacao.
4. Toque em `Instalar app`. Quando o Chrome liberar a instalacao, o botao chama diretamente a confirmacao nativa.

Se o Chrome ainda disser que nao e possivel instalar, toque no botao da Biblioteca: a janela de diagnostico verifica manifesto, icones, pagina inicial e Service Worker. Se uma versao antiga estiver presa, limpe os dados do site nas configuracoes do Chrome e abra novamente.

## Importante

- Nao publique apenas `index.html`. Manifesto, Service Worker e icones precisam estar no mesmo diretorio relativo.
- Nao abra o HTML por `file://` ou pelo visualizador de arquivos: PWA exige HTTPS (ou localhost em testes).
- A instalacao sempre depende da confirmacao do navegador; sites nao podem instalar silenciosamente.
- No iPhone/iPad, use Safari > Compartilhar > Adicionar a Tela de Inicio.

## Alteracoes v84

- Manifesto simplificado com `start_url` explicito (`./index.html`), `scope`, `display: standalone` e `prefer_related_applications: false`.
- Icone maskable ajustado para a area segura.
- Service Worker com cache essencial separado de PDFs opcionais.
- Registro do Service Worker baseado no caminho real da pagina publicada.
- Botao usa `navigator.install()` quando disponivel e `beforeinstallprompt` como alternativa Chromium.
- Diagnostico de manifesto, icones, start URL e Service Worker dentro da Biblioteca.

## Conteudo

- `index.html`: biblioteca completa, 319 registros.
- `manifest.webmanifest`: manifesto instalavel.
- `sw.js`: Service Worker, cache `dom-orione-pwa-v84`.
- `fontes/`: PDFs originais.
- `icons/`: icones Android, maskable, iOS e navegador.
- `offline.html`: pagina de contingencia.
