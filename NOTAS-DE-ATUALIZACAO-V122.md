# Notas de atualização — versão 122

## Página inicial e acesso à Agenda

- Removido da página inicial o bloco que mostrava automaticamente eventos em andamento e os próximos eventos.
- Mantido o botão **Agenda** na navegação inferior, exatamente na mesma posição.
- Mantidos os botões de acesso à agenda no cabeçalho da página inicial e na barra do leitor.
- A programação completa continua disponível após o clique em Agenda, com busca, seleção mensal, destaques e acesso ao PDF oficial.
- Os 87 registros da programação e o PDF oficial foram preservados.
- Nenhuma carta, nota ou registro do acervo foi alterado.

## Validação

- A função de resumo da agenda não é mais chamada ao renderizar a página Hoje.
- O botão inferior `data-pag="agenda"` permanece no HTML.
- A navegação continua chamando `desenharAgenda()` ao abrir a seção Agenda.
- Os dados da agenda permanecem incorporados no HTML e o PDF continua em `fontes/agenda-oficial-2027.pdf`.
- Service Worker atualizado para `dom-orione-pwa-v122`.
