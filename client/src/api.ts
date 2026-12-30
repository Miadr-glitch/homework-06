import type { Movie, NewMovie } from '../../shared/movie';

const url = '/api/movies';

export async function getMovies(signal: AbortSignal): Promise<Movie[]> {
  const response = await fetch(url, { signal, cache: 'no-store' });
  if (!response.ok) throw new Error(`GET: HTTP ${response.status}`);
  return response.json();
}

export async function createMovie(movie: NewMovie): Promise<Movie> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(movie),
  });
  if (!response.ok) throw new Error(`POST: HTTP ${response.status}`);
  return response.json();
}
