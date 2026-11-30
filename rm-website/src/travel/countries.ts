// src/travel/countries.ts
//
// The countries on the travel map that have a page. To add one, add a line:
//   name: shown when you hover the country, and as its page title
//   slug: the page's address, /travel/<slug>
//   id:   the country's ISO 3166 numeric code, which is how the map data
//         (world-atlas) names its shapes.
//   pin:  optional [longitude, latitude] for a small dot that marks a
//         country too small to see until you zoom in. It fades out once the
//         country's own shape is big enough to click.

export type Country = {
  name: string;
  slug: string;
  id: string;
  pin?: [number, number];
};

export const visitedCountries: Country[] = [
  { name: "United States",  slug: "usa",            id: "840" },
  { name: "Canada",         slug: "canada",         id: "124" },
  { name: "United Kingdom", slug: "uk",             id: "826" },
  { name: "Ireland",        slug: "ireland",        id: "372" },
  { name: "France",         slug: "france",         id: "250" },
  { name: "Belgium",        slug: "belgium",        id: "056" },
  { name: "Germany",        slug: "germany",        id: "276" },
  { name: "Czechia",        slug: "czechia",        id: "203" },
  { name: "Austria",        slug: "austria",        id: "040" },
  { name: "Slovakia",       slug: "slovakia",       id: "703" },
  { name: "Hungary",        slug: "hungary",        id: "348" },
  { name: "China",          slug: "china",          id: "156" },
  { name: "South Korea",    slug: "south-korea",    id: "410" },
  { name: "Japan",          slug: "japan",          id: "392" },
  { name: "Taiwan",         slug: "taiwan",         id: "158" },
  { name: "Thailand",       slug: "thailand",       id: "764" },
  { name: "Singapore",      slug: "singapore",      id: "702", pin: [103.82, 1.35] },
];

export const countryBySlug = (slug: string | undefined) =>
  visitedCountries.find((c) => c.slug === slug);
