import test from 'node:test';
import assert from 'node:assert/strict';
import { querySchema } from '../src/schemas/query.ts';
import { API_URL, fetchQuotes, parseQuotes, waitForDemo } from '../src/services/coingecko.ts';
import { isCoinId } from '../src/services/catalog.ts';
import { filterQuotes, formatPrice } from '../src/utils/filterQuotes.ts';

// Datos exclusivamente sintéticos para pruebas aisladas. No se importan desde src/.
const fixture = { bitcoin: { usd: 1 }, ethereum: { usd: 2 }, solana: { usd: 0 } };

test('normaliza espacios y permite consulta general sin texto', () => {
  assert.deepEqual(querySchema.parse({ text: '  Bi  ', coin: 'todas' }), {
    text: 'Bi',
    coin: 'todas',
  });
  assert.equal(querySchema.safeParse({ text: '', coin: 'solana' }).success, true);
});
test('Zod rechaza un carácter, solo espacios y una selección no admitida', () => {
  for (const value of [
    { text: 'b', coin: 'todas' },
    { text: '   ', coin: 'bitcoin' },
    { text: 'Bitcoin', coin: 'dogecoin' },
  ]) {
    assert.equal(querySchema.safeParse(value).success, false);
  }
});
test('transforma precios válidos y mantiene cero como precio', () => {
  const quotes = parseQuotes(fixture);
  assert.deepEqual(
    quotes.map(({ id, price }) => ({ id, price })),
    [
      { id: 'bitcoin', price: 1 },
      { id: 'ethereum', price: 2 },
      { id: 'solana', price: 0 },
    ],
  );
});
test('un objeto vacío se representa como colección vacía', () => {
  assert.deepEqual(parseQuotes({}), []);
});
test('rechaza formas inválidas, precios negativos, textos y valores no finitos', () => {
  for (const data of [
    null,
    [],
    { bitcoin: { usd: 1 } },
    { ...fixture, solana: { usd: -1 } },
    { ...fixture, bitcoin: { usd: '1' } },
    { ...fixture, ethereum: { usd: Infinity } },
  ])
    assert.throws(() => parseQuotes(data));
});
test('filtra por nombre y símbolo sin mutar los originales; combina selector y texto', () => {
  const quotes = parseQuotes(fixture);
  const previous = structuredClone(quotes);
  assert.equal(filterQuotes(quotes, { text: 'ETH', coin: 'todas' })[0].id, 'ethereum');
  assert.equal(filterQuotes(quotes, { text: '', coin: 'solana' }).length, 1);
  assert.equal(filterQuotes(quotes, { text: 'bitcoin', coin: 'solana' }).length, 0);
  assert.equal(filterQuotes(quotes, { text: '', coin: 'todas' }).length, 3);
  assert.deepEqual(quotes, previous);
});
test('valida identificadores de rutas y formato numérico de USD', () => {
  for (const id of ['bitcoin', 'ethereum', 'solana']) assert.equal(isCoinId(id), true);
  for (const id of ['dogecoin', 'Bitcoin', undefined]) assert.equal(isCoinId(id), false);
  assert.equal(formatPrice(1234.5), '1.234,50');
});
test('fetch utiliza el endpoint obligatorio y una señal de cancelación', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, API_URL);
    assert.ok(options.signal instanceof globalThis.AbortSignal);
    return new globalThis.Response(JSON.stringify(fixture));
  });
  assert.equal((await fetchQuotes()).length, 3);
});
test('comunica HTTP 429 y HTTP 500', async (t) => {
  const mock = t.mock.method(
    globalThis,
    'fetch',
    async () => new globalThis.Response('', { status: 429 }),
  );
  await assert.rejects(fetchQuotes(), /demasiadas consultas/);
  mock.mock.mockImplementation(async () => new globalThis.Response('', { status: 500 }));
  await assert.rejects(fetchQuotes(), /HTTP 500/);
});
test('comunica fallo de red y JSON inválido, luego permite recuperarse', async (t) => {
  const mock = t.mock.method(globalThis, 'fetch', async () => {
    throw new TypeError('offline');
  });
  await assert.rejects(fetchQuotes(), /conectar con CoinGecko/);
  mock.mock.mockImplementation(async () => new globalThis.Response('no es JSON'));
  await assert.rejects(fetchQuotes(), /JSON/);
  mock.mock.mockImplementation(async () => new globalThis.Response(JSON.stringify(fixture)));
  assert.equal((await fetchQuotes()).length, 3);
});
test('propaga la cancelación de una consulta', async (t) => {
  const controller = new globalThis.AbortController();
  controller.abort(new Error('consulta cancelada'));
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    throw options.signal.reason;
  });
  await assert.rejects(fetchQuotes(controller.signal), /consulta cancelada/);
});
test('la espera controlada se cancela al abandonar la página', async () => {
  const controller = new globalThis.AbortController();
  const pending = waitForDemo(controller.signal);
  controller.abort(new Error('página abandonada'));
  await assert.rejects(pending, /página abandonada/);
});
