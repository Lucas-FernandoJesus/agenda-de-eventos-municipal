import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import AppRouter from "./router";

describe("AppRouter", () => {
  it("renderiza a página de eventos realizados", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/eventos/realizados"]}>
        <AppRouter />
      </MemoryRouter>,
    );

    expect(html).toContain("Eventos realizados");
    expect(html).toContain('href="/eventos"');
    expect(html).not.toContain("Página não encontrada");
  });

  it("Renderiza a página não encontrada para uma rota desconhecida", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/rota-inexistente"]}>
        <AppRouter />
      </MemoryRouter>,
    );
    expect(html).toContain("Página não encontrada");
    expect(html).toContain('href="/eventos"');
  });
});
