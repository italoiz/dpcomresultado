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

Cada item é algo que se confere com sim ou não: "o botão aparece em telas de 360 px", "o título tem até 3 linhas no feed", "o contraste do texto é ≥ 4,5:1". Evite "ficar bonito", "melhorar o SEO". Para regra de marca ou de funil, aponte o knowledge em vez de reescrever a regra.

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

## Fluxo

1. Entenda o pedido e leia o knowledge relacionado (marca, funil, ICP).
2. Escolha o modelo, escreva título e corpo.
3. Mostre o rascunho ao usuário antes de criar, se ele não pediu para criar direto.
4. Crie com `gh api repos/italoiz/dpcomresultado/issues -f title=... -f body=...` (ou `gh issue create --body-file` onde o `gh` completo estiver disponível) e devolva o link.

## Checklist

- [ ] Título diz o resultado ou o sintoma, sem prefixo de commit.
- [ ] Um problema por issue.
- [ ] Modelo certo preenchido; "fora do escopo" quando houver risco de crescer.
- [ ] Critérios de aceite verificáveis.
- [ ] Fatos com fonte; pendências da cliente explícitas.
- [ ] 1 parágrafo = 1 linha no corpo.
