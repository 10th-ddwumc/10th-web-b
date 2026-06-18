// src/utils/imdb.ts
export const getImdbSearchUrl = (title: string) => {
  return `https://www.imdb.com/find?q=${encodeURIComponent(title)}`;
};