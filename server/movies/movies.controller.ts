import { Body, Controller, Get, Post } from '@nestjs/common';
import { MoviesService } from './movies.service';

@Controller('movies')
export class MoviesController {
  constructor(private readonly movies: MoviesService) {}

  @Get()
  list() {
    return this.movies.list();
  }

  @Post()
  create(@Body() body: unknown) {
    return this.movies.create(body);
  }
}
