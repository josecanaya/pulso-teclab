import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchQuotes, waitForDemo } from '../services/coingecko.ts';
import type { QueryState, TestMode } from '../types/crypto.ts';

export function usePrices() {
  const [query, setQuery] = useState<QueryState>({
    status: 'inicial',
    quotes: [],
    receivedAt: null,
  });
  const active = useRef<AbortController | null>(null);
  const load = useCallback(async (mode: TestMode = 'real') => {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setQuery({ status: 'carga', quotes: [], receivedAt: null });
    try {
      if (mode === 'carga') await waitForDemo(controller.signal);
      if (mode === 'error')
        throw new Error(
          'Prueba controlada: error de conexión simulado. Elegí consulta real y reintentá.',
        );
      const quotes = mode === 'vacio' ? [] : await fetchQuotes(controller.signal);
      if (active.current !== controller || controller.signal.aborted) return;
      setQuery(
        quotes.length > 0
          ? { status: 'resultado', quotes, receivedAt: new Date().toISOString() }
          : { status: 'vacio', quotes: [], receivedAt: null },
      );
    } catch (error: unknown) {
      if (active.current === controller && !controller.signal.aborted)
        setQuery({
          status: 'error',
          quotes: [],
          receivedAt: null,
          message:
            error instanceof Error
              ? error.message
              : 'No pudimos completar la consulta. Volvé a intentar.',
        });
    } finally {
      if (active.current === controller) active.current = null;
    }
  }, []);
  useEffect(
    () => () => {
      active.current?.abort();
      active.current = null;
    },
    [],
  );
  return { query, load };
}
