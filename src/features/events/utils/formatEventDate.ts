const eventDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

export function formatEventDate(value: string) {
  return eventDateFormatter.format(new Date(value));
}
