import type { Event } from "../types";
import { fictionalSource } from "./sources";
import { categories } from "./categories";

export const events: Event[] = [
  {
    id: "festival-cultural-do-oeste-2026",
    title: "Festival Cultural do Oeste",
    summary: "Evento fictício com apresentações de música, dança e teatro.",
    audience: "Todas as idades",
    startAt: "2026-09-10T19:00:00-03:00",
    endAt: "2026-09-10T22:00:00-03:00",
    location: "Centro de Cultura e Eventos Plínio Arlindo de Nes",
    neighborhood: "Centro",
    isFree: true,
    startingPriceInCents: null,
    category: categories[0],
    source: fictionalSource,
    locationUrl: "https://maps.app.goo.gl/p5437xKqjHj73b4v6",
    registrationUrl: null,
    updatedAt: "2026-08-19T08:00:00-03:00",
  },
  {
    id: "corrida-comunitaria-efapi-2026",
    title: "Corrida Comunitária da Efapi",
    summary: "Evento fictício com percursos de cinco e dez quilômetros.",
    audience: "Pessoas a partir de 16 anos",
    startAt: "2026-09-20T08:00:00-03:00",
    endAt: "2026-09-20T11:00:00-03:00",
    location: "Parque de Exposições Dr. Valmor Ernesto Lunardi",
    neighborhood: "Efapi",
    isFree: false,
    startingPriceInCents: 3500,
    category: categories[1],
    source: fictionalSource,
    locationUrl: "https://maps.app.goo.gl/YNwRug7GTMr9mr1MA",
    registrationUrl:
      "https://example.com/inscricoes/corrida-comunitaria-efapi-2026",
    updatedAt: "2026-08-19T08:00:00-03:00",
  },
  {
    id: "oficina-tecnologia-comunidade-2026",
    title: "Oficina de Tecnologia para a Comunidade",
    summary:
      "Evento fictício com atividades introdutórias de programação e internet segura.",
    audience: "Jovens e adultos",
    startAt: "2026-10-03T14:00:00-03:00",
    endAt: "2026-10-03T17:00:00-03:00",
    location: "Biblioteca Pública Municipal de Chapecó",
    neighborhood: "Centro",
    isFree: true,
    startingPriceInCents: null,
    category: categories[2],
    source: fictionalSource,
    locationUrl: "https://maps.app.goo.gl/jRi1SSGCERGQ1aR78",
    registrationUrl:
      "https://example.com/inscricoes/oficina-tecnologia-comunidade-2026",
    updatedAt: "2026-08-19T08:00:00-03:00",
  },
];
