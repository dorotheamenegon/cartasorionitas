BIBLIOTECA DOM ORIONE — VERSÃO 124
EDIÇÃO EM PORTUGUÊS BRASILEIRO

Esta versão mantém o acervo e as otimizações de abertura em celulares preservadas desde a v108 e conserva a Agenda Oficial 2027 da Província Nossa Senhora da Anunciação em uma seção própria. A página inicial não exibe eventos automaticamente: a agenda é aberta somente quando a pessoa seleciona o botão Agenda.

HISTÓRICO EDITORIAL PRESERVADO DA VERSÃO 118
- A versão 118 revisou a Carta 13, “Grande caridade no Senhor, união e concórdia: segredo de paz e de trabalho na vida comum”, nas páginas impressas 43–45 do Volume I.
- Foram preservadas as 12 notas explicativas e as chamadas correspondentes.

DESEMPENHO
- Mantém as otimizações de abertura, pesquisa e cache local introduzidas na v108.
- A versão do Service Worker foi atualizada para v124 para que os aparelhos instalados recebam o novo conteúdo.

CONTEÚDO DO PACOTE
- index.html: biblioteca interativa.
- manifest.webmanifest: identificação do aplicativo instalável.
- sw.js: funcionamento e atualização do armazenamento temporário.
- offline.html: página de contingência sem conexão.
- icon-192.png e icon-512.png: ícones do aplicativo.
- fontes/: documentos originais disponíveis para consulta, incluindo a agenda oficial 2027.
- agenda-2027.js: cópia de referência dos dados estruturados; a agenda em uso está incorporada no HTML para funcionar também como arquivo avulso.
- NOTAS-DE-ATUALIZACAO-V119.md: registro da inclusão da agenda oficial 2027.
- NOTAS-EDITORIAIS-V118.md: registro da revisão editorial anterior.
- NOTAS-DE-ATUALIZACAO-V119.md: registro da inclusão da agenda oficial 2027.
- NOTAS-DE-DESEMPENHO-V108.md: histórico das otimizações preservadas.

PUBLICAÇÃO NO GITHUB PAGES
Envie o conteúdo deste pacote para a raiz publicada do repositório, mantendo a estrutura das pastas. Não coloque os arquivos dentro de uma pasta extra. O site deve ser servido por HTTPS.

Depois da publicação, abra a Biblioteca uma vez com internet e aguarde a atualização do Service Worker. Nas próximas aberturas, a página principal será servida primeiro pelo cache local.

IDIOMA
A interface, a navegação, os textos editoriais, as traduções, as notas e as instruções permanecem em português brasileiro. Expressões em espanhol, italiano ou latim são conservadas quando necessárias à identificação da fonte ou à explicação de uma escolha de tradução.

CATÁLOGO
320 registros: 177 cartas, 134 textos de obras, 7 textos de abertura, 1 relato e 1 último escrito.


## Agenda oficial 2027 (v121)

A Agenda oficial 2027 fica em uma seção própria, acessada pelo botão verde Agenda 2027 no banner do cabeçalho. A página inicial não exibe eventos automaticamente. A seção permite consulta por mês, busca e abertura do PDF oficial. Os 87 eventos estão incorporados no `index.html`, para que o filtro funcione também na versão HTML avulsa. O arquivo `agenda-2027.js` permanece como cópia de referência. O documento-fonte está em `fontes/agenda-oficial-2027.pdf` e é incluído no cache essencial.


ATUALIZAÇÃO V119
- Inclusão inicial da Agenda 2027 no cabeçalho, na navegação inferior e no leitor (histórico da v119; os acessos duplicados foram removidos na v123).
- Agenda mensal com busca, filtros e link para o PDF oficial.
- O PDF original e o arquivo de dados da agenda são incluídos no cache essencial para consulta offline.


## Atualização editorial v121

A Carta 15, “Pela morte de Dom Ernesto Gandini”, foi conferida com o texto espanhol e revista sem duplicação. Foram preservados os 320 registros, a agenda oficial de 2027, o PDF da Província e os recursos offline. Consulte `NOTAS-EDITORIAIS-V120.md` para o registro das alterações.


## Correcao de agenda v121
- Busca e seletor mensal com contraste reforcado em navegadores em modo escuro.
- Filtro mensal com contagem de eventos em cada opcao.
- Dados da agenda incorporados ao HTML para evitar falha de carregamento por caminho relativo.
- PDF oficial com link relativo validado e mantido no pacote.


## Atualização de navegação v122

- Removido da página inicial o resumo automático de eventos correntes e próximos.
- O botão Agenda permanece na navegação inferior, sem alteração de posição ou comportamento.
- Os botões de acesso à Agenda no cabeçalho e no leitor também foram preservados.
- Ao selecionar Agenda, a página completa continua exibindo eventos, filtros por mês, busca, destaques e o PDF oficial.
- Nenhum evento, carta, nota explicativa ou outro registro foi removido.


## Atualização de navegação v123

- Removido da página inicial o painel “Duas vidas, uma mesma luz”.
- O botão Biografia permanece no banner verde do cabeçalho.
- O botão Agenda 2027 permanece no banner verde como único acesso à seção Agenda.
- Removidos os acessos duplicados à Agenda na navegação inferior e na barra do leitor.
- Mantidas as abas Hoje, Lista, Autores e Ler. A seção Autores é a classificação documental de assinaturas, não uma biografia.
- Preservados o acervo, a programação oficial de 2027, a busca, os filtros mensais e o PDF original.
- Service Worker atualizado para v123.


## Atualização editorial v124

A Carta 16, “Pela morte do clérigo Basílio Viano”, foi revisada com base nas páginas impressas 54–58 do Volume I. Foram ajustados 26 blocos de texto; as 13 notas explicativas foram mantidas, com refinamentos nas notas 12 e 13 e inclusão da chamada da nota 13 junto ao termo “carregador”. O registro já existente foi atualizado sem duplicação. Consulte `NOTAS-EDITORIAIS-V124.md`.

A navegação da v123 foi preservada: os botões Biografia, Fontes e Agenda 2027 permanecem no banner verde; o painel “Duas vidas, uma mesma luz” e os acessos inferiores duplicados à Agenda continuam removidos.
