import { BadRequestException, Injectable } from '@nestjs/common';
import { genres, isGenre, Movie, titleLimit } from '../../shared/movie';

@Injectable()
export class MoviesService {
  private readonly movies: Movie[] = [];
  private nextId = 1;

  list(): Movie[] {
    return this.movies;
  }

  create(body: unknown): Movie {
    if (!body || typeof body !== 'object' || !('title' in body) ||
        typeof body.title !== 'string' || !body.title.trim()) {
      throw new BadRequestException('Введите название фильма.');
    }
    const title = body.title.trim();
    if (title.length > titleLimit) {
      throw new BadRequestException(`В названии должно быть не больше ${titleLimit} символов.`);
    }

    const genre = 'genre' in body ? body.genre : genres[0];
    if (!isGenre(genre)) {
      throw new BadRequestException('Выберите жанр из списка.');
    }

    const movie = { id: this.nextId++, title, genre };
    this.movies.unshift(movie);
    return movie;
  }
}
