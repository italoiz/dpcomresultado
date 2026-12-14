---
name: test-patterns
description: Convenções autoritativas de testes no monorepo da DP com Resultado. Consultar ao criar ou refatorar qualquer teste. Cobre runner (Vitest), colocação ao lado do código, nomes dos testes, a fábrica makeSut, dados de teste e um comportamento por teste, com exemplos de packages/brand.
---

# Padrões de teste

Referência autoritativa para qualquer arquivo de teste do monorepo. A revisão deve recusar PRs que quebrem estas regras sem justificativa escrita.

## Regra 0: runner

- **Vitest** (`*.test.ts` / `*.test.tsx`) em todo pacote ou app novo. Exemplo: `packages/brand/vitest.config.ts`.
- Cada workspace com testes tem `"test": "vitest run"` no `package.json`; a raiz roda tudo com `pnpm test` (`turbo run test`, que depende do `^build`).
- Componente React estático: `renderToStaticMarkup` de `react-dom/server` e asserções sobre o HTML (ver `packages/brand/src/components/logo.test.tsx`). Interação (cliques, estado) pede `@testing-library/react` + `jsdom` no workspace que precisar.

## Regra 1: colocação ao lado do código

- ✅ `packages/brand/src/tokens.ts` + `packages/brand/src/tokens.test.ts`
- ❌ `packages/brand/src/__tests__/tokens.test.ts`
- ❌ `packages/brand/test/tokens.test.ts`

Mover ou renomear o arquivo leva o teste junto. Arquivos de teste ficam fora do build (`exclude` no `tsconfig.json`).

## Regra 2: nomes

Títulos em inglês, no presente, 3ª pessoa, **sem "should"** e sem gerúndio. O `describe` nomeia a unidade.

- ✅ `it('renders the positive horizontal logo with descriptor by default')`
- ✅ `it('keeps Cobre Texto on Linho at or above 4.5:1')`
- ❌ `it('should render the logo')`
- ❌ `it('rendering the logo')`, `it('test that it renders')`

(O código e os testes ficam em inglês, inclusive valores de props usados nos testes, como `tone: "negative"`; textos de interface, mensagens de erro para o usuário e knowledge, em pt-BR. Ver `.agents/knowledge/code-language.md`.)

## Regra 3: a fábrica `makeSut`

**Todo arquivo de teste tem um `makeSut`** (System Under Test), mesmo quando a unidade é uma função pura sem dependências: no dia em que ela ganhar uma dependência, só o `makeSut` muda.

```ts
function makeSut(props: LogoProps = {}) {
  const sut = renderToStaticMarkup(<Logo {...props} />);
  const fills = [...sut.matchAll(/fill="([^"]+)"/g)].map(([, fill]) => fill);
  return { sut, fills };
}

it("drops the descriptor when descriptor is false", () => {
  const { sut, fills } = makeSut({ descriptor: false });

  expect(sut).toContain('viewBox="0 0 807.2 136"');
  expect(fills).toHaveLength(4);
});
```

Função pura: `sut` é a própria função.

```ts
function makeSut() {
  return { sut: contrastRatio };
}
```

Boas práticas:

1. Sempre devolva `sut` (`const { sut } = makeSut()`), mais os mocks ou dados derivados que o teste precisa configurar ou conferir.
2. **Um único `makeSut(props?)`**: variações entram por `props`, nunca `makeSutParaCasoX`.
3. Cada `it` chama `makeSut()` uma vez. Nada de `let sut` no `describe` nem `beforeEach` montando o SUT.
4. `makeSut` só constrói: nenhuma asserção dentro dele.
5. Devolva os mocks (`vi.fn()`) para o teste configurar (`mockResolvedValue`), em vez de `vi.spyOn` em globais.

## Regra 4: um comportamento por teste

Arrange, act, assert, separados por linha em branco. Teste que precisa de comentário para anunciar o próximo caso são dois testes. Uma tabela de entradas para o **mesmo** comportamento é um teste só (`it.each`, como em `contrast.test.ts`).

## Regra 5: dados de teste

- Valores incidentais (um nome, um id, um texto qualquer) devem ser aleatórios, para o teste não passar só por causa de um valor mágico. Se o workspace precisar, adicione `@faker-js/faker` como devDependency e use `faker.person.firstName()`, `faker.string.uuid()`.
- **Valores que o contrato fixa ficam literais**: as cores da paleta, o viewBox do logo, o limite de contraste 4,5, o prazo de 10 dias da rescisão. Esses são o próprio assunto do teste e vêm dos tokens ou da regra citada.
- Quando o teste precisar de dois valores diferentes, garanta que são diferentes.

## Regra 6: testes que travam a marca

Regras de marca viram teste sempre que possível (é a "$100 Rule" do `compound-engineering.md`). Exemplos em `packages/brand`:

- `tokens.test.ts`: `COLORS` igual ao tema Tailwind.
- `logo-paths.test.ts`: desenho do `<Logo />` igual aos SVGs oficiais; o p é o d girado 180°.
- `contrast.test.ts`: as combinações de cor do manual mantêm o contraste mínimo.

## Checklist

- [ ] Vitest, arquivo ao lado do código, fora do build.
- [ ] Títulos no presente, sem "should", sem gerúndio.
- [ ] `makeSut(props?)` devolvendo `{ sut, ... }`; chamado uma vez por teste; sem asserção dentro.
- [ ] Sem `let sut` no `describe` nem `beforeEach` montando o SUT.
- [ ] Um comportamento por teste.
- [ ] Dados incidentais aleatórios; valores do contrato literais e vindos dos tokens.
