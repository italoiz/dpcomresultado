# Idioma do código: en_US

Decisão do Italo (14/12/2026), tomada na revisão do PR do `packages/brand`. Vale para todo código novo e para o que for refatorado.

## A regra

**Tudo que é código fica em inglês (en_US).** Isso inclui:

- **Nomes de props, e também os valores delas.** ❌ `<Logo layout="simbolo" tone="negativo" />` ✅ `<Logo layout="symbol" tone="negative" />`. Uniões de string, enums, chaves de objetos de configuração e valores padrão seguem o mesmo padrão.
- Variáveis, funções, tipos, constantes e nomes de arquivo de código.
- Comentários de linha, blocos de comentário, JSDoc/TSDoc e exemplos dentro deles.
- Documentação de componentes e pacotes (o `README.md` de cada pacote).
- Mensagens de erro e logs voltados a quem desenvolve (`throw new Error("Invalid color: ...")`).
- Títulos de teste (`it("renders the symbol layout")`), como já manda a skill `test-patterns`.

## O que continua em pt-BR

- **Conteúdo que o público lê**: textos da página, copy, `aria-label`, `alt`, mensagens de erro mostradas ao visitante, nome, descritor e headline da marca (`BRAND` em `@repo/brand/tokens`).
- **Nomes próprios da marca usados como token**: as cores da paleta "Noite e cobre" (`noite`, `cobre`, `cobre-claro`, `cobre-texto`, `ardosia`, `ardosia-clara`, `areia`, `linho`). São nomes do manual e já viraram classes do Tailwind (`bg-noite`, `text-cobre-claro`); traduzir quebraria o vínculo com o manual. Fora dos tokens de cor, nada de exceção.
- **Nomes dos arquivos de marca já entregues** (`assets/logos/eixo-simbolo-positivo.svg`): seguem o manual e os arquivos que a cliente recebeu. O README do `@repo/brand` tem a tabela arquivo → props.
- Knowledge (`.agents/knowledge/`), skills e mensagens de commit/PR, que seguem as próprias convenções em pt-BR.

## Por quê

Um vocabulário só no código: props em inglês com valores em português obrigavam a lembrar dos dois idiomas a cada uso, e componentes de bibliotecas externas (Radix, Next) já falam inglês. A fronteira fica simples: **o que a máquina e quem desenvolve leem é en_US; o que o cliente final lê é pt-BR.**

## Como conferir

Antes de abrir PR, procurar acentos e palavras em português no código alterado (fora de copy e de tokens de cor):

```sh
git diff --name-only origin/main -- '*.ts' '*.tsx' '*.mjs' | xargs grep -nP "[áéíóúãõçâêô]"
```

Cada resultado tem que ser conteúdo para o público ou nome próprio da marca.
