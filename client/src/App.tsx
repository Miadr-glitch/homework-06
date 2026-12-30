import { useEffect, useState } from 'react';
import { AlertCircle, LoaderCircle, RotateCw } from 'lucide-react';
import type { Movie, NewMovie } from '../../shared/movie';
import { createMovie, getMovies } from './api';
import { MovieForm } from './MovieForm';
import { MovieList } from './MovieList';

const connection = {
  loading: 'Подключение',
  ready: 'Сервер на связи',
  loadError: 'Ошибка загрузки',
  saveError: 'Ошибка отправки',
};

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<keyof typeof connection>('loading');
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    getMovies(controller.signal)
      .then(items => {
        setMovies(items);
        setStatus('ready');
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('loadError');
      });
    return () => controller.abort();
  }, [attempt]);

  function reload() {
    setStatus('loading');
    setAttempt(n => n + 1);
  }

  async function addMovie(input: NewMovie) {
    try {
      const movie = await createMovie(input);
      setMovies(current => [movie, ...current]);
      setSearch('');
      return true;
    } catch {
      setStatus('saveError');
      return false;
    }
  }

  const failed = status === 'loadError' || status === 'saveError';
  return (
    <main>
      <header>
        <div className="brand"><img src="/mark.svg" alt="" />Кинополка</div>
        <span className={`status ${status}`}>{connection[status]}</span>
      </header>

      <section className="poster" aria-labelledby="page-title">
        <img className="popcorn" src="/popcorn.svg" alt="" />
        <h1 id="page-title">Хочу посмотреть</h1>
        <MovieForm onAdd={addMovie} disabled={status !== 'ready'} />
      </section>

      {failed && (
        <div className="error" role="alert">
          <AlertCircle size={21} aria-hidden />
          <span>{status === 'loadError'
            ? 'Не удалось загрузить список. Проверьте подключение к серверу.'
            : 'Не удалось добавить фильм. Обновите список и отправьте ещё раз.'}</span>
          <button type="button" onClick={reload}>
            <RotateCw size={17} aria-hidden />Повторить загрузку
          </button>
        </div>
      )}
      {status === 'loading' && (
        <p className="loading-message" role="status">
          <LoaderCircle size={22} aria-hidden />Загружаем фильмы…
        </p>
      )}
      {(status === 'ready' || status === 'saveError') && (
        <MovieList movies={movies} search={search} onSearch={setSearch} />
      )}
    </main>
  );
}
