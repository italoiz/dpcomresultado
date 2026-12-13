import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { COLORS } from "./tokens.js";

const THEME_FILE = join(
  import.meta.dirname,
  "../../tailwind-config/shared-styles.css",
);

function makeSut() {
  const css = readFileSync(THEME_FILE, "utf8");
  const sut = Object.fromEntries(
    [...css.matchAll(/--color-([\w-]+):\s*(#[\da-f]{6})/gi)].map(
      ([, name, hex]) => [name, hex!.toUpperCase()],
    ),
  );
  return { sut };
}

describe("COLORS", () => {
  it("matches the Tailwind theme colors one to one", () => {
    const { sut } = makeSut();

    expect(sut).toEqual(COLORS);
  });
});
