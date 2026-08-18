import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { events } from "../data/events";
import EventList from "./EventList";

describe("EvenList", () => {
  it("renderiza os eventos recebidos", () => {
    const html = renderToStaticMarkup(<EventList events={events} />);
    expect(html).toContain("Festival Cultural do Oeste");
    expect(html).toMatch(/A partir de R\$\s35,00/);
    expect(html).toContain('href="https://example.com/agenda-chapeco"');
  });
  it("renderiza o estado vazio", () => {
    const html = renderToStaticMarkup(<EventList events={[]} />);

    expect(html).toContain("Nenhum evento futuro encontrado.");
  });
});
