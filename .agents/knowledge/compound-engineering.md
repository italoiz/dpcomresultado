# Compound Engineering neste projeto

Princípio guia: **cada unidade de trabalho deve tornar as próximas mais fáceis**, não mais difíceis.

Trabalho tradicional é linear: resolva A, resolva B, resolva C, e cada um custa o mesmo. Trabalho que compõe é exponencial: resolva A, ensine o sistema, B custa metade, C custa um quarto.

Inspiração: guia público da Every (https://every.to/guides/compound-engineering). O mesmo conceito já foi aplicado no projeto Zapster. Este doc adapta para a DP com Resultado (landing page, conteúdo e peças de marca), onde o "gosto" a ser codificado é tanto de código quanto de **marca, design e copy**.

## O loop

```
Plan → Work → Review → Compound → Repeat
```

- **Plan**: entender o pedido, consultar a base de conhecimento (principalmente o manual da marca) e planejar antes de tocar código. ~40% do tempo.
- **Work**: executar o plano. ~20% do tempo.
- **Review**: `pnpm lint`, `pnpm check-types`, build, conferir a página rodando (desktop e mobile) contra o manual da marca, revisão humana. ~20% do tempo.
- **Compound**: capturar o aprendizado em um lugar pesquisável para a próxima vez. ~20% do tempo.

Regra 80/20: **80% em Plan + Review + Compound, 20% em Work**. Escrever o código é a parte fácil. O que sustenta a velocidade é saber o que fazer e capturar o que foi aprendido.

## Onde as coisas vivem

| Princípio                      | Onde vive                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Extrair o gosto para o sistema | `.agents/knowledge/*.md`, indexados em `.agents/knowledge/MEMORY.md`                                   |
| Workflows codificados          | `.agents/skills/<name>/SKILL.md`, com symlink em `.claude/skills/` para ficar agnóstico de agente      |
| Contexto do projeto            | `CLAUDE.md` na raiz, que importa o índice da base de conhecimento                                      |
| Material bruto da marca        | `.scratchpad/branding/` (local, fora do git). O que importa dele é destilado para `.agents/knowledge/` |

## A fase Compound como ritual

No fim de toda tarefa não trivial, responder:

1. O que custou tempo que não deveria ter custado?
2. O que surpreendeu (positivo ou negativo)?
3. Onde essa lição deve viver?

Se a resposta à (1) passou de ~15 min e o problema pode se repetir com outro agente ou outra sessão, vira doc.

## A "$100 Rule"

Quando algo falha e **deveria ter sido prevenido**, considere que você foi "multado em $100" e invista isso numa correção permanente: uma regra, um pitfall doc, uma skill, um token de design, uma entrada na base de conhecimento.

Exemplos prováveis neste projeto: uma cor fora da paleta que passou pela revisão, um logo distorcido ou abaixo do tamanho mínimo, um título inteiro em caixa alta, um prazo de lei sem fonte. Cada um desses deveria virar uma regra concreta (token em `@repo/brand`, uma prop a menos no `<Logo />`, um teste, item em um pitfall doc) para não acontecer de novo.

## Onde a lição mora: árvore de decisão

| Tipo de aprendizado                                     | Vai para                                                                         |
| ------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Convenção de código ou de design (como escrever/compor) | `.agents/knowledge/<topic>-patterns.md`                                          |
| Workflow repetível com passos claros                    | `.agents/skills/<name>/SKILL.md` (symlink em `.claude/skills/`)                  |
| Armadilha ("não tente X, já testamos")                  | `.agents/knowledge/<topic>-pitfalls.md`                                          |
| Marca, produto, público, contexto de negócio            | `.agents/knowledge/project-*.md`                                                 |
| Preferência pessoal volátil que ainda não virou padrão  | Memória do agente. Promover para knowledge ou skill se persistir por 2–3 sessões |

Regra prática: **se dois agentes ou sessões diferentes provavelmente vão tropeçar na mesma coisa**, vira knowledge ou skill. Se é só uma preferência de hoje, memória basta.

Ao criar um knowledge novo, adicione uma linha em `.agents/knowledge/MEMORY.md`. Não é preciso editar o `CLAUDE.md`.

## Quando NÃO codificar

- Antes de a situação aparecer 2–3 vezes. Codificação prematura é cargo cult, e o próprio guia avisa que não existe setup universal.
- Lições presas a contexto efêmero (o deploy de hoje, um texto provisório que vai mudar na semana que vem). Viram ruído.
- Cópias literais de docs externos. Sempre adapte ao projeto, com exemplo concreto do nosso código ou da nossa marca. Do contrário é só um link disfarçado.
