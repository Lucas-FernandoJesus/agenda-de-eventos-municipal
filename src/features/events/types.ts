export interface Category {
  id: string;
  slug: string;
  name: string;
  defaultImage: string;
}

export interface PublicSource {
  id: string;
  name: string;
  url: string;
  attribution: string;
}

export interface Event {
  id: string;
  title: string;
  summary: string;
  audience: string;
  startAt: string;
  endAt: string;
  location: string;
  neighborhood: string;
  isFree: boolean;
  startingPriceInCents: number | null;
  category: Category;
  source: PublicSource;
}
