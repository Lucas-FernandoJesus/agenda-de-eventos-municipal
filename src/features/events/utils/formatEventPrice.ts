const currencyuFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatEventPrice(
  isFree: boolean,
  startingPriceInCents: number | null,
) {
  if (isFree) {
    return "Gratuito";
  }
  if (startingPriceInCents === null) {
    return "Preço não informado";
  }
  return `A partir de ${currencyuFormatter.format(startingPriceInCents / 100)}`;
}
