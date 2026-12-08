# Issue tracker: GitHub

As issues e especificações deste repositório ficam no GitHub Issues (`Thur-sylva/Quebra_mundo1`). Use a CLI `gh` para todas as operações.

## Convenções

- **Criar uma issue**: `gh issue create --title "..." --body "..."`. Use arquivo temporário ou `--body-file` para corpos com múltiplas linhas.
- **Ler uma issue**: `gh issue view <number> --json number,title,body,labels,comments`.
- **Listar issues**: `gh issue list --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'` com os filtros `--label` e `--state` apropriados.
- **Vincular uma sub-issue a uma issue pai**: `gh issue create --parent <parent> ...`, ou `gh issue edit <parent> --add-sub-issue <child>` depois (`gh` 2.94+). Em versões mais antigas do `gh`: `gh api --method POST repos/<owner>/<repo>/issues/<parent>/sub_issues -F sub_issue_id=<child-db-id>` (ID numérico de banco, como em **Bloqueios** abaixo). Caso sub-issues não estejam disponíveis, coloque `Part of #<parent>` no topo do corpo da issue filha.
- **Bloqueios (dependências)**: Use as **dependências nativas de issues do GitHub**, que são a representação canônica e visível na UI. Adicione com `gh issue create --blocked-by <n>,<n> ...` ou `gh issue edit <child> --add-blocked-by <blocker>` (`gh` 2.94+). Em versões mais antigas do `gh`: `gh api --method POST repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by -F issue_id=<blocker-db-id>`, onde `<blocker-db-id>` é o **ID numérico de banco** da issue bloqueadora (`gh api repos/<owner>/<repo>/issues/<n> --jq .id`, *não* o `#number` nem o `node_id`). Quando dependências não estiverem disponíveis, use uma linha `Blocked by: #<n>, #<n>` no topo do corpo da issue filha. Um ticket é desbloqueado quando todos os bloqueadores forem fechados.
- **Contar bloqueadores abertos**: `gh api repos/<owner>/<repo>/issues/<n> --jq .issue_dependencies_summary.blocked_by` (somente bloqueadores abertos; `0` significa pronto para iniciar). `gh issue view <n> --json blockedBy` também lista bloqueadores fechados, então filtre com `--jq '[.blockedBy.nodes[] | select(.state == "OPEN")] | length'`.
- **Comentar em uma issue**: `gh issue comment <number> --body "..."`
- **Aplicar / remover labels**: `gh issue edit <number> --add-label "..."` / `--remove-label "..."`
- **Fechar**: publique a explicação com `gh issue comment <number> --body "..."` e depois execute `gh issue close <number>`. Em uma issue já fechada, `gh issue close --comment` descarta o comentário e ainda retorna código 0.

Infira o repositório a partir de `git remote -v`; o `gh` faz isso automaticamente dentro do clone.

Crie issues apenas no repositório do próprio usuário. Nunca abra issues em `mattpocock/skills` (de onde vêm essas skills). Em um fork, o `gh` pode apontar para o repositório upstream; antes do primeiro `gh issue create` da sessão, verifique o alvo com `gh repo view --json nameWithOwner` e confirme com o usuário se não for o repositório dele.

## Pull requests como superfície de triagem

**PRs as a request surface: no.** *(Altere para `yes` se este repositório passar a tratar PRs externos como pedidos de funcionalidade; o `/triage` lê esta flag.)*

Quando definido como `yes`, PRs passam pelas mesmas labels e estados que issues, usando os comandos equivalentes de `gh pr`:

- **Ler um PR**: `gh pr view <number>`, depois `gh pr view <number> --comments` (fora de TTY, `--comments` imprime apenas os comentários, não o corpo) e `gh pr diff <number>` para o diff.
- **Listar PRs externos para triagem**: `gh api --paginate 'repos/{owner}/{repo}/pulls?state=open' --jq '.[] | select(.author_association | IN("OWNER","MEMBER","COLLABORATOR") | not) | {number, title, author: .user.login, author_association, labels: [.labels[].name]}'`.
- **Comentar / rotular / fechar**: `gh pr comment`, `gh pr edit --add-label`/`--remove-label`, `gh pr close`.

O GitHub compartilha a mesma numeração entre issues e PRs, então `#42` pode ser qualquer um dos dois: tente `gh pr view 42` e caia para `gh issue view 42`.

## Quando uma skill disser "publish to the issue tracker"

Crie uma issue no GitHub.

## Quando uma skill disser "fetch the relevant ticket"

Leia a issue conforme a seção **Ler uma issue** acima.

## Operações de Wayfinding

Usado por `/wayfinder`. O **mapa** é uma única issue com issues **filhas** como tickets.

- **Mapa**: uma única issue com a label `wayfinder:map`, contendo Notas / Decisões até agora / Fog no corpo. `gh issue create --label wayfinder:map`.
- **Ticket filho**: issue vinculada ao mapa como sub-issue do GitHub (veja **Vincular uma sub-issue a uma issue pai**). Se sub-issues não estiverem habilitadas, adicione a filha a uma task list no corpo do mapa e coloque `Part of #<map>` no topo do corpo da filha. Labels: `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`). Quando assumido, atribua o ticket ao responsável.
- **Bloqueios**: veja **Bloqueios (dependências)** em Convenções.
- **Consulta de fronteira**: liste sub-issues abertas do mapa sem assignee e sem bloqueadores abertos, na ordem do mapa; a primeira vence. `gh api --paginate repos/{owner}/{repo}/issues/<map>/sub_issues --jq '.[] | select(.state == "open" and (.assignees | length) == 0 and .issue_dependencies_summary.blocked_by == 0) | "#\(.number) \(.title)"'`. Sem sub-issues, leia as filhas da task list do mapa e ignore as que tiverem assignee ou bloqueador aberto na linha `Blocked by`.
- **Assumir (Claim)**: `gh issue edit <n> --add-assignee @me`, como primeira escrita da sessão.
- **Resolver (Resolve)**: `gh issue comment <n> --body "<resposta>"`, depois `gh issue close <n>`, e anexe um ponteiro de contexto (resumo + link) em "Decisões até agora" no mapa.
