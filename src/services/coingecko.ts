import { z } from 'zod';
import { COINS } from './catalog.ts';
import type { Quote } from '../types/crypto.ts';
export const API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';
const price = z.object({ usd: z.number().finite().nonnegative() });
const responseSchema = z.object({ bitcoin: price, ethereum: price, solana: price });
export function parseQuotes(raw: unknown): Quote[] {
  if (
    typeof raw === 'object' &&
    raw !== null &&
    !Array.isArray(raw) &&
    Object.keys(raw).length === 0
  )
    return [];
  const parsed = responseSchema.safeParse(raw);
  if (!parsed.success) throw new Error('CoinGecko no devolvió los tres precios válidos en USD.');
  return COINS.map((coin) => ({ ...coin, price: parsed.data[coin.id].usd }));
}
export async function fetchQuotes(signal?: AbortSignal): Promise<Quote[]> {
  const timeout = AbortSignal.timeout(12000);
  const requestSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;
  try {
    const response = await fetch(API_URL, { signal: requestSignal });
    if (!response.ok)
      throw new Error(
        response.status === 429
          ? 'CoinGecko recibió demasiadas consultas. Esperá un momento y reintentá.'
          : `CoinGecko no pudo completar la consulta (HTTP ${response.status}).`,
      );
    const raw: unknown = await response.json();
    return parseQuotes(raw);
  } catch (error: unknown) {
    if (signal?.aborted) throw error;
    if (timeout.aborted)
      throw new Error('La consulta tardó demasiado. Volvé a intentar.', { cause: error });
    if (error instanceof TypeError)
      throw new Error('No pudimos conectar con CoinGecko. Revisá tu conexión y reintentá.', {
        cause: error,
      });
    if (error instanceof SyntaxError)
      throw new Error('CoinGecko devolvió un JSON que no se puede interpretar.', { cause: error });
    throw error;
  }
}
export function waitForDemo(signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason);
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, 5000);
    signal.addEventListener('abort', onAbort, { once: true });
  });
}
