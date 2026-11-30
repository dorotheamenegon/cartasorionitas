# Biblioteca Dom Orione — PWA v48

Acervo com 319 registros. Esta versao revisa a carta 18 do Volume I, "No XXV aniversario do seu sacerdocio", escrita em Tortona em 1 de junho de 1920. O texto foi conferido com o original espanhol, paginas 63-64. A traducao foi aprimorada no relato dos cuidados prestados ao clerigo Viano, nas noticias sobre a igreja de Roma, na compra do terreno junto a igreja e na despedida a Dom Casa. Foram revistas e ampliadas as notas, incluindo a explicacao do eufemismo "relajamiento", a identificacao prudente dos personagens e a informacao de que o manuscrito publicado esta incompleto. A carta ja existia no acervo e foi atualizada no mesmo registro, sem duplicacao.

## Conteudo
- `index.html`: Biblioteca completa, v48.
- `manifest.webmanifest`: identidade e configuracao instalavel.
- `sw.js`: cache versionado como `dom-orione-pwa-v48`.
- `fontes/cartas-volume-1.pdf`: PDF original em espanhol, incluido para consulta offline.
- `icons/`: icones para Android, iOS e navegadores.
- `offline.html`: pagina de contingencia offline.
- `.nojekyll`: evita processamento Jekyll no GitHub Pages.

## Publicacao
O PWA precisa ser servido por HTTPS. Para GitHub Pages, publique o conteudo desta pasta na raiz de um repositorio e habilite Pages em Settings > Pages > Deploy from a branch, selecionando a branch principal e a pasta raiz.

## Offline e atualizacoes
O conteudo principal e o PDF do Volume I ficam disponiveis offline depois da instalacao e do primeiro carregamento. Links externos e outros documentos que nao estejam neste pacote podem continuar exigindo internet. Ao publicar uma nova versao, o service worker troca o cache antigo pelo novo. Cache atual: `dom-orione-pwa-v48`.
