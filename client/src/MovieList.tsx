import { Search, Tickets, X } from 'lucide-react';
import { genres, type Movie } from '../../shared/movie';

interface Props {
  movies: Movie[];
  search: string;
  onSearch: (query: string) => void;
}

export function MovieList({ movies, search, onSearch }: Props) {
  const query = search.trim().toLowerCase();
  const matches = movies.filter(movie => movie.title.toLowerCase().includes(query));

  return (
    <section className="collection" aria-labelledby="list-title">
      <div className="list-heading">
        <h2 id="list-title">Мой список <span>{matches.length}</span></h2>
        {movies.length > 0 && (
          <div className="search">
            <Search size={19} aria-hidden />
            <input
              aria-label="Поиск по названию"
              placeholder="Поиск по названию"
              value={search}
              onChange={event => onSearch(event.target.value)}
            />
            {search && (
              <button type="button" aria-label="Очистить поиск" onClick={() => onSearch('')}>
                <X size={17} aria-hidden />
              </button>
            )}
          </div>
        )}
      </div>

      <div aria-live="polite">
        {movies.length === 0 ? (
          <div className="empty">
            <Tickets size={40} strokeWidth={1.6} aria-hidden />
            <h3>Список пока пуст</h3>
            <p>Добавьте первый фильм в форме выше.</p>
          </div>
        ) : matches.length === 0 ? (
          <div className="empty">
            <h3>Ничего не найдено</h3>
            <button type="button" onClick={() => onSearch('')}>Сбросить поиск</button>
          </div>
        ) : (
          <ul>
            {matches.map(movie => (
              <li key={movie.id} className={`ticket tone-${genres.indexOf(movie.genre)}`}>
                <span className="number" aria-label={`Номер ${movie.id}`}>
                  {String(movie.id).padStart(2, '0')}
                </span>
                <div className="details">
                  <h3>{movie.title}</h3>
                  <span className="genre">{movie.genre}</span>
                </div>
                <span className="barcode" aria-hidden />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
