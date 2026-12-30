export const genres = [
  'Без жанра', 'Анимация', 'Драма', 'Комедия', 'Приключения',
  'Триллер', 'Ужасы', 'Фантастика', 'Документальный',
] as const;

export type Genre = typeof genres[number];
export const titleLimit = 100;

export interface Movie {
  id: number;
  title: string;
  genre: Genre;
}

export type NewMovie = Omit<Movie, 'id'>;

export function isGenre(value: unknown): value is Genre {
  return genres.some(genre => genre === value);
}
