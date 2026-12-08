# Notas de atualizacao - versao 121

## Correcao da Agenda Oficial 2027

- Corrigido o carregamento da agenda na versao HTML avulsa: os 87 registros agora ficam incorporados no proprio `index.html`, sem depender do carregamento de `agenda-2027.js` por caminho relativo.
- O arquivo `agenda-2027.js` permanece no pacote como copia de referencia dos dados estruturados; a pagina utiliza os dados incorporados no HTML.
- O filtro mensal foi reforcado com contagem de registros em cada opcao. Fevereiro de 2027 apresenta 7 registros; os demais meses exibem suas contagens reais.
- Os controles de busca e selecao de mes receberam cores explicitas, `color-scheme: light` e estilos para as opcoes nativas, evitando texto escuro sobre fundo escuro em navegadores configurados em modo escuro.
- Os links do PDF oficial foram padronizados para `./fontes/agenda-oficial-2027.pdf`, com abertura em nova aba e tipo MIME declarado.
- O PDF oficial permanece no pacote em `fontes/agenda-oficial-2027.pdf` e no cache essencial do Service Worker.
- Nenhum evento foi removido ou alterado; os 87 registros e seus periodos foram preservados.
- Nenhuma carta, nota ou outro registro do catalogo foi alterado nesta atualizacao.

## Validacao

- Catalogo: 320 registros preservados.
- Agenda: 87 registros carregados no HTML.
- Filtro de fevereiro de 2027: 7 registros esperados.
- PDF: arquivo valido, 2 paginas, caminho relativo existente no pacote e na pasta do HTML avulso.
- HTML, JavaScript da agenda e Service Worker submetidos a verificacao de sintaxe.
- Service Worker: cache `dom-orione-pwa-v121`.
