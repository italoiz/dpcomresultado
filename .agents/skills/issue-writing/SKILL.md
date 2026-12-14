---
name: issue-writing
description: Como escrever issues no GitHub do monorepo da DP com Resultado (bug, feature, conteúdo/página, tarefa de marca). Use quando o usuário pedir para "abrir", "criar", "escrever" ou "registrar" uma issue, transformar uma conversa ou ideia em issue, ou revisar uma issue existente. Cobre título, modelos por tipo, critérios de aceite, rótulos e formatação do corpo.
---

# Escrita de issues

Uma issue boa deixa qualquer pessoa (ou agente) começar o trabalho sem fazer perguntas: diz **qual problema existe**, **para quem**, **o que conta como pronto** e **o que fica de fora**. O "como fazer" vai no plano ou no PR, não na issue.

Idioma: português do Brasil. Repositório: `italoiz/dpcomresultado`.

## Regra 1: título

- Diz o resultado esperado ou o problema, em até ~70 caracteres, sem prefixo de Conventional Commits (isso é para commit e PR, ver `commit-conventions`).
- Comece com verbo no infinitivo para trabalho novo e descreva o sintoma para bug.
  - ✅ `Criar página da cidade de Petrolina`
  - ✅ `Botão do WhatsApp não aparece no celular`
  - ✅ `Adicionar versão vertical do logo no rodapé`
  - ❌ `Ajustes` · ❌ `Bug no site` · ❌ `feat(landing-page): página de Petrolina`

## Regra 2: um problema por issue

Se o texto precisa de "e também", provavelmente são duas issues. Lote de itens pequenos e independentes vira uma issue com checklist só se forem entregues juntos.

## Regra 3: escolha o modelo

### Bug

```markdown
## O que acontece

<sintoma em 1 a 3 frases, com print se for visual>

## O que deveria acontecer

<comportamento esperado; se for regra de marca, cite o knowledge/skill>

## Como reproduzir

1. ...
2. ...

## Onde

<página/URL, dispositivo e navegador, versão/commit se souber>

## Critérios de aceite

- [ ] ...
```

### Feature ou página nova

```markdown
## Problema

<qual dor do dono de empresa ou do negócio isto resolve; cite a persona de `.agents/knowledge/project-icp-personas.md` quando for conteúdo/página>

## Proposta

<o que entregar, em termos de resultado, não de implementação>

## Critérios de aceite

- [ ] ...
- [ ] CTA leva ao WhatsApp com mensagem que identifica a origem (`whatsappUrl`)
- [ ] Rota no sitemap, metadata e JSON-LD (se for página)

## Fora do escopo

- ...

## Referências

<knowledge, deck, concorrente, link>
```

### Conteúdo ou peça de marca (artigo, material gratuito, post, criativo)

```markdown
## Objetivo

<o que a peça deve causar: conversa no WhatsApp, cadastro, salvamento>

## Público e pilar

<persona (Marcos, Camila, Juliana, Fábio) e pilar de `project-voice-tone.md`>

## Mensagem principal

<a ideia em uma frase, na língua do dono>

## Fatos a conferir

- [ ] <lei/prazo/multa com a fonte que precisa ser checada no dia de publicar>

## Formato e canal

<formato de `FORMATS`, canal, data desejada>

## Critérios de aceite

- [ ] Segue a skill `brand-guidelines` (paleta, logo, tom)
- [ ] ...
```

### Tarefa (manutenção, configuração, pendência da cliente)

```markdown
## Contexto

<por que agora>

## O que fazer

- [ ] ...

## Pronto quando

<condição verificável>
```

## Regra 4: critérios de aceite verificáveis

Cada item é algo que se confere com sim ou não: "o botão aparece em telas de 360 px", "o título tem até 3 linhas no feed", "o contraste do texto é ≥ 4,5:1". Evite "ficar bonito", "melhorar o SEO", "rápido", "intuitivo": troque pelo número ou pelo comportamento. Para regra de marca ou de funil, aponte o knowledge em vez de reescrever a regra.

- **Observável de fora**: uma tela, uma mensagem recebida, um arquivo gerado. "Refatorar X" não é critério.
- **Dado / quando / então** quando houver estado: `Dado <estado>, quando <ação>, então <resultado>`. Obriga a deixar a pré-condição explícita.
- **Caminho feliz e caminho de falha**: pelo menos um critério sobre o que **não** pode acontecer ou deve falhar com segurança (ex.: "sem número de WhatsApp configurado, o botão não aparece em vez de abrir um link quebrado").
- **No máximo 7.** Mais que isso, ou um item com "e também", são duas issues.
- **Bug começa pelo teste de regressão**: "existe um teste que reproduz o bug e falha sem o conserto".

Bom: `- [ ] Dado a página de Petrolina aberta num celular de 360 px, quando a pessoa toca no botão do WhatsApp, então abre a conversa com a mensagem que identifica a página.`
Ruim: `- [ ] O botão do WhatsApp funciona.` (Em qual página? Em qual tela? Com qual mensagem?)

## Regra 5: dados e fatos

- Só fatos verificáveis. Prazos, multas e números de lei com fonte (o knowledge `project-references.md` lista as usadas).
- Pendências que dependem da cliente (WhatsApp, preço, fotos, depoimentos) ficam explícitas: "bloqueado por: número do WhatsApp". Não invente placeholder com cara de dado real.
- Nunca coloque dados pessoais de clientes da DP com Resultado (nome de funcionário, CPF, salário) em issue.

## Regra 6: formatação do corpo

- O GitHub renderiza issue e PR com cada quebra de linha virando `<br>`: **1 parágrafo = 1 linha**, sem quebrar em 72/80 colunas. Linha em branco entre parágrafos.
- Checklists com `- [ ]`, um item por linha.
- Prints e vídeos curtos para tudo que é visual.
- Links para arquivos do repo com caminho relativo (`apps/landing-page/lib/site.ts`).

## Regra 7: rótulos

Use os rótulos que existirem no repositório (`gh api repos/italoiz/dpcomresultado/labels`). Sugestão mínima, se ainda não houver: `bug`, `feature`, `conteúdo`, `marca`, `bloqueado`. Não crie rótulo novo sem combinar.

## Regra 8: fora do escopo e como validar (em issue que vai para um agente)

Agentes ampliam o escopo quando veem uma oportunidade no caminho, e o que a issue não diz eles adivinham. Em toda issue de feature, bug ou tarefa que vá para um agente, inclua:

- **Fora do escopo**: o que **não** fazer, mesmo parecendo útil (não mexer em outra página, não trocar dependências, não consertar outros bugs achados no caminho: abrir uma issue para cada). Se nada vier à cabeça, pense no que um agente bem-intencionado provavelmente acrescentaria e proíba isso.
- **Onde mexer**: arquivos ou pacotes que se espera tocar (ex.: `apps/landing-page/app/...`, `packages/brand`). "A investigar" vale: o agente investiga e relata antes de mudar código.
- **Decisões já tomadas**: o que foi combinado, escrito, para o PR não reabrir.
- **Como validar**: os comandos exatos e os testes que precisam passar (ex.: `pnpm turbo run build lint check-types test`), mais a conferência manual se houver (qual página, qual tela).

## Regra 9: pronta para um agente

Só entregue a issue a um agente quando:

- [ ] Problema/contexto, resultado esperado, critérios de aceite, fora do escopo e como validar estão preenchidos (bug: também o que acontece, o que deveria acontecer e como reproduzir).
- [ ] Todo critério é observável e verificável, e são no máximo 7.
- [ ] Não há pergunta em aberto, ou elas estão numa seção "Perguntas em aberto" que diz "Nenhuma".
- [ ] Dependências listadas e já resolvidas, ou explicitamente não bloqueantes.

## Anti-padrões

- **A solução como issue**: "mudar a linha 42 de X" esconde o objetivo. Descreva o resultado; a dica vai em "Onde mexer".
- **Decisão escondida**: "decidir depois" dentro de um critério. Decisões vão para "Perguntas em aberto" e a issue não está pronta até serem respondidas.
- **Contexto só na cabeça de alguém**: "como combinamos". Escreva o que foi combinado.

## Fluxo

1. Entenda o pedido e leia o knowledge relacionado (marca, funil, ICP).
2. Escolha o modelo, escreva título e corpo.
3. Mostre o rascunho ao usuário antes de criar, se ele não pediu para criar direto.
4. Crie com `gh api repos/italoiz/dpcomresultado/issues -f title=... -f body=...` (ou `gh issue create --body-file` onde o `gh` completo estiver disponível) e devolva o link.

## Checklist

- [ ] Título diz o resultado ou o sintoma, sem prefixo de commit.
- [ ] Um problema por issue.
- [ ] Modelo certo preenchido; "fora do escopo" quando houver risco de crescer.
- [ ] Critérios de aceite verificáveis, com caminho de falha, no máximo 7.
- [ ] Para agente: fora do escopo, onde mexer e como validar preenchidos.
- [ ] Fatos com fonte; pendências da cliente explícitas.
- [ ] 1 parágrafo = 1 linha no corpo.
