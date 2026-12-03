# Biblioteca Dom Orione — PWA v80

Acervo com 319 registros. Esta versão confere as seis peças finais do caderno *Le ultime cinque lettere di San Luigi Orione*, datado de 12 de março de 1940. Os seis registros já existiam na biblioteca; foram revisados, não duplicados.

## Últimas cartas e último escrito
- Peça 1 — a Dom Giuseppe Zanocchi: páginas 2–3.
- Peça 2 — a Dom Carlo Sterpi: páginas 3–4.
- Peça 3 — a Dom Silvio Parodi: páginas 4–5.
- Peça 4 — a Dom Enrico Sciaccaluga: página 6.
- Peça 5 — à condessa Ida Gallarati Scotti: páginas 6–8.
- Peça 6 — último escrito em cartão-postal às Filhas de Nossa Senhora do Divino Amor: página 8.
- Página 9: reprodução do registro de óbito da paróquia de Santa Maria degli Angeli, em Sanremo.
- Página 10: identificação editorial da edição digital de Alessandro Belano.

O caderno original, com 10 páginas, foi incluído em `fontes/ultimas-cartas.pdf` e acrescentado ao cache offline. A edição reúne cinco cartas e um último escrito em cartão-postal; o registro de óbito é documento anexo, não uma carta de Dom Orione.

## Aperfeiçoamentos de tradução
- «Per avion» / «Avion»: traduzido como envio por via aérea ou carta aérea, não como envio de um avião.
- «Per non fare una commedia»: adaptado para «evitar uma situação constrangedora», com a expressão italiana explicada em nota.
- «Ben in gamba»: traduzido pelo sentido idiomático de estar bem recuperado.
- «Vado veramente meglio»: vertido como «estou realmente melhor».
- Na carta à condessa, foram naturalizadas imagens como «riempire di sé», preservando o termo italiano em nota.
- A referência ao registro de óbito identifica a página 9; a hora manuscrita não foi completada por conjectura.

## Conteúdo
- `index.html`: Biblioteca completa, v80.
- `manifest.webmanifest`: identidade e configuração instalável.
- `sw.js`: cache versionado como `dom-orione-pwa-v80`.
- `fontes/cartas-volume-1.pdf`: PDF original do Volume I.
- `fontes/cartas-volume-2.pdf`: PDF original do Volume II.
- `fontes/ultimas-cartas.pdf`: caderno italiano das últimas cartas, 10 páginas.
- `icons/`: ícones para Android, iOS e navegadores.
- `offline.html`: página de contingência offline.
- `.nojekyll`: evita processamento Jekyll no GitHub Pages.

## Publicação
O PWA precisa ser servido por HTTPS. Para GitHub Pages, publique o conteúdo desta pasta na raiz de um repositório e habilite Pages em Settings > Pages > Deploy from a branch, selecionando a branch principal e a pasta raiz.

## Offline e atualizações
O conteúdo principal e os três PDFs ficam disponíveis offline depois da instalação e do primeiro carregamento. Links externos e documentos que não estejam neste pacote podem continuar exigindo internet. Ao publicar uma nova versão, o service worker troca o cache antigo pelo novo.
