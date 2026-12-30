const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('../dist/server/app.module');

let app;
let url;

before(async () => {
  app = await NestFactory.create(AppModule, { logger: false });
  await app.listen(0, '127.0.0.1');
  url = (await app.getUrl()) + '/movies';
});

after(() => app.close());

const post = body => fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

async function list() {
  const response = await fetch(url);
  assert.equal(response.status, 200);
  return response.json();
}

test('GET и POST используют одну коллекцию, сначала возвращается новый фильм', async () => {
  assert.deepEqual(await list(), []);
  const first = await post({ title: '  Дюна  ' });
  assert.equal(first.status, 201);
  const a = await first.json();
  assert.deepEqual(a, { id: 1, title: 'Дюна', genre: 'Без жанра' });
  const second = await post({ title: 'Амели', genre: 'Комедия' });
  assert.equal(second.status, 201);
  const b = await second.json();
  assert.deepEqual(b, { id: 2, title: 'Амели', genre: 'Комедия' });
  assert.deepEqual(await list(), [b, a]);
});

test('Некорректный POST возвращает 400 и сохраняет список', async () => {
  const previous = await list();
  const invalid = [
    {}, { title: '' }, { title: '   ' }, { title: '\t\n' }, { title: 25 },
    { title: 'я'.repeat(101) }, { title: 'Кино', genre: 'Неизвестный' },
  ];
  for (const body of invalid) {
    const response = await post(body);
    assert.equal(response.status, 400, JSON.stringify(body));
    assert.ok((await response.json()).message);
    assert.deepEqual(await list(), previous);
  }
});
