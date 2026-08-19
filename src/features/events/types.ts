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
  locationUrl: string;
  registrationUrl: string | null;
  neighborhood: string;
  isFree: boolean;
  startingPriceInCents: number | null;
  category: Category;
  source: PublicSource;
  updatedAt: string;
}
