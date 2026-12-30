import { useRef, useState, type FormEvent } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import { genres, isGenre, titleLimit, type Genre, type NewMovie } from '../../shared/movie';

interface Props {
  onAdd: (movie: NewMovie) => Promise<boolean>;
  disabled: boolean;
}

export function MovieForm({ onAdd, disabled }: Props) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState<Genre>(genres[0]);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || disabled) return;
    if (!title.trim()) {
      setError('Введите название фильма.');
      input.current?.focus();
      return;
    }

    setSending(true);
    const saved = await onAdd({ title: title.trim(), genre });
    setSending(false);
    if (saved) {
      setTitle('');
      setGenre(genres[0]);
      input.current?.focus();
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="fields">
        <input
          ref={input}
          aria-label="Название фильма"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'title-error' : undefined}
          placeholder="Название фильма"
          maxLength={titleLimit}
          value={title}
          readOnly={sending}
          onChange={event => {
            setTitle(event.target.value);
            setError('');
          }}
        />
        <div className="genre-select">
          <select
            aria-label="Жанр"
            value={genre}
            disabled={sending}
            onChange={event => {
              const value = event.target.value;
              if (isGenre(value)) setGenre(value);
            }}
          >
            {genres.map(item => (
              <option key={item} value={item}>{item === genres[0] ? 'Жанр' : item}</option>
            ))}
          </select>
          <ChevronDown size={18} aria-hidden />
        </div>
        <button className="add" type="submit" disabled={disabled || sending}>
          <Plus size={21} strokeWidth={2.5} aria-hidden />
          {sending ? 'Отправка…' : 'Добавить'}
        </button>
      </div>
      {error && <span id="title-error" role="alert">{error}</span>}
    </form>
  );
}
