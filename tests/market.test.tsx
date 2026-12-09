// @vitest-environment jsdom
import { it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App';
import { fetchQuotes } from '../src/services/coingecko';
const data = { bitcoin: { usd: 123 }, ethereum: { usd: 22 }, solana: { usd: 8 } };
function start() {
  const request = vi.fn().mockImplementation(async () => Response.json(data));
  vi.stubGlobal('fetch', request);
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );
  return { request, user: userEvent.setup() };
}
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
const button = (name: RegExp) => screen.getByRole('button', { name });
it('marca en listado y quita desde detalle', async () => {
  const { user } = start();
  await user.click(button(/Marcar Bitcoin/));
  expect(button(/Quitar Bitcoin/).getAttribute('aria-pressed')).toBe('true');
  await user.click(screen.getByRole('link', { name: /Ver detalle de Bitcoin/ }));
  await screen.findByText(/Cotización de Bitcoin recibida/);
  await user.click(button(/Quitar Bitcoin/));
  expect(button(/Marcar Bitcoin/).getAttribute('aria-pressed')).toBe('false');
  await user.click(screen.getByRole('link', { name: /Volver a las cotizaciones/ }));
  expect(screen.getByText('0 favoritas')).toBeTruthy();
});
it('informa una respuesta vacía', async () => {
  const { user, request } = start();
  request.mockResolvedValueOnce(Response.json({}));
  await user.click(button(/Consultar precios/));
  expect(await screen.findByText(/no devolvió cotizaciones/)).toBeTruthy();
});
it('permite reintentar tras un 503', async () => {
  const { user, request } = start();
  request.mockResolvedValueOnce(new Response(null, { status: 503 }));
  await user.click(button(/Consultar precios/));
  await screen.findByText(/HTTP 503/);
  await user.click(button(/Reintentar/));
  expect(await screen.findByText(/3 resultados en USD/)).toBeTruthy();
});
it('transforma USD en price', async () => {
  vi.stubGlobal('fetch', async () => Response.json(data));
  expect((await fetchQuotes()).map(({ id, price }) => [id, price])).toEqual([
    ['bitcoin', 123],
    ['ethereum', 22],
    ['solana', 8],
  ]);
});
it('rechaza HTTP fallido', async () => {
  vi.stubGlobal('fetch', async () => new Response(null, { status: 503 }));
  await expect(fetchQuotes()).rejects.toThrow(/HTTP 503/);
});
