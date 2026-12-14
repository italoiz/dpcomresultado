---
name: commit-conventions
description: Convenções autoritativas para mensagens de commit, títulos de pull request e palavras de fechamento de issue no monorepo da DP com Resultado. Consultar antes de escrever qualquer commit ou título de PR. Cobre Conventional Commits (tipos e escopos permitidos), a regra 50/72, idioma, quando escrever corpo e Closes/Fixes vs Refs.
---

# Convenções de commit

Referência autoritativa para tudo que aparece no `git log`, na lista de PRs do GitHub ou num changelog. Vale para:

- toda mensagem de commit (título e corpo);
- todo título de pull request (no squash-merge, ele vira o commit no `main`).

## Regra 1: formato Conventional Commits

```
tipo(escopo): assunto
```

- **tipo**: obrigatório, da lista abaixo (em inglês, como manda a especificação).
- **escopo**: obrigatório quando a mudança é de um app ou pacote; omitido só em mudanças que atravessam o repo inteiro.
- Um espaço depois dos dois-pontos. Sem ponto final.

### Tipos permitidos

| Tipo       | Quando usar                                                      |
| ---------- | ---------------------------------------------------------------- |
| `feat`     | Funcionalidade nova visível (página, componente, versão do logo) |
| `fix`      | Correção de bug                                                  |
| `docs`     | Só documentação (README, `.agents/`, `CLAUDE.md`)                |
| `chore`    | Manutenção, dependências, sem mudar código de produção           |
| `refactor` | Reestruturação sem mudar comportamento                           |
| `test`     | Só testes                                                        |
| `ci`       | GitHub Actions, deploy                                           |
| `perf`     | Desempenho                                                       |
| `style`    | Formatação, sem mudar lógica                                     |
| `build`    | Build, gerenciador de pacotes, bundler                           |

Um tipo por commit. Se mistura `feat` e `fix`, divida.

### Escopos permitidos

Use o diretório mais afetado, sem o prefixo `apps/`, `packages/` ou `@repo/`:

- Apps: `landing-page`.
- Pacotes: `brand`, `ui`, `tailwind-config`, `eslint-config`, `typescript-config`.
- Transversais: `knowledge` (`.agents/knowledge`), `skills` (`.agents/skills`), `repo` (configuração da raiz), `ci`, `deploy`.

Não invente escopo em silêncio: se faltar um, proponha na descrição do PR.

## Regra 2: tamanho do título (50/72)

- **Meta: ≤ 50 caracteres. Limite: ≤ 72.**
- 50 cabe em qualquer `git log --oneline` e no celular; acima de ~72 o GitHub corta com "…".
- `feat(landing-page): ` já gasta 20 caracteres. Se não couber, o problema quase sempre é escopo grande demais, não título curto demais.

✅ `feat(brand): adiciona componente Logo com variantes` (51)
✅ `fix(landing-page): corrige contraste do botão` (45)
❌ `feat(brand,knowledge): cria pacote de marca com tokens, 30 svgs, componente Logo e reorganiza todos os knowledges` (110)

## Regra 3: idioma e estilo

- **Assunto em português do Brasil** (o projeto inteiro é pt-BR), no presente do indicativo, 3ª pessoa: "adiciona", "corrige", "remove". Nunca "adicionado", "adicionando", "adicionei".
- Teste mental: o assunto completa "Este commit ___": "adiciona o logo vertical", "corrige o prazo da 6x1".
- Minúscula depois dos dois-pontos. Sem ponto final. Sem emoji.
- Tipo e escopo seguem em inglês/código (`feat`, `landing-page`).

## Regra 4: corpo só quando acrescenta algo

**Padrão: sem corpo.** Título bom + PR/issue linkado bastam. Escreva corpo só se:

1. o título não comporta o essencial (ex.: causa de um bug que não é óbvia, em 2 ou 3 linhas);
2. há quebra de compatibilidade (`BREAKING CHANGE:`);
3. o revisor precisa saber algo que o diff não mostra.

Formato: linha em branco depois do título, linhas com até 72 caracteres, mesmo estilo do título. Não repita no corpo a análise da issue, o passo a passo do PR, o plano de teste nem a lista de arquivos.

Uma fonte da verdade para cada coisa: título = o que mudou numa linha; descrição do PR = como e por quê; issue = qual problema estamos resolvendo.

## Regra 5: palavras de fechamento

| Palavra     | No merge                                      |
| ----------- | --------------------------------------------- |
| `Closes #N` | Fecha a issue (padrão para features e chores) |
| `Fixes #N`  | Fecha a issue (use em correções de bug)       |
| `Refs #N`   | Só linka, não fecha                           |

- **Coloque `Closes`/`Fixes` na descrição do PR, nunca no commit**: commits podem ser cherry-picked ou revertidos e fechar a issue errada. No corpo do commit, use `Refs #N` (ou nada).
- Uma palavra por issue, em linhas separadas: `Closes #12`, `Refs #14`.

## Regra 6: título de PR

Mesmas regras do commit (formato, 50/72, idioma), porque no squash-merge o título do PR vira o commit do `main`. Imagine o título no `git log --oneline` daqui a um ano: se não der para saber o que mudou, reescreva. A descrição do PR (e de issues) não quebra linha à mão dentro de parágrafos: 1 parágrafo = 1 linha (o GitHub transforma cada quebra em `<br>`).

## Anti-padrões

- ❌ Título que repete o diff: `fix(landing-page): troca text-cobre por text-cobre-claro na linha 42` → ✅ `fix(landing-page): corrige contraste do cobre no hero`.
- ❌ Tempo verbal errado: `feat(brand): adicionado logo vertical` → ✅ `feat(brand): adiciona logo vertical`.
- ❌ Dois escopos: `feat(brand,landing-page): ...` → divida em dois commits.
- ❌ `Closes #N` no corpo do commit quando já existe PR.

## Checklist

- [ ] `tipo(escopo): assunto`, tipo e escopo das listas.
- [ ] Título ≤ 50 (meta) ou ≤ 72 (limite).
- [ ] Assunto em pt-BR, presente ("adiciona"), minúscula, sem ponto, sem emoji.
- [ ] Corpo omitido, a menos que acrescente contexto; se houver, linha em branco e 72 colunas.
- [ ] `Closes`/`Fixes` só na descrição do PR; `Refs` no commit.
- [ ] Título do PR igual (ou síntese clara) do commit que vai para o `main`.

## Referências

- [Conventional Commits 1.0](https://www.conventionalcommits.org/pt-br/v1.0.0/)
- [A regra 50/72](https://deviq.com/practices/50-72-rule/)
- [Fechar issues com palavras-chave (GitHub Docs)](https://docs.github.com/pt/issues/tracking-your-work-with-issues/linking-a-pull-request-to-an-issue)
