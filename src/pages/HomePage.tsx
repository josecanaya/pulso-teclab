import { useFavorites } from '../store.ts';
import { useState } from 'react';
import { usePrices } from '../hooks/usePrices.ts';
import { useSearchParams } from 'react-router-dom';
import QueryForm from '../components/QueryForm.tsx';
import StatusMessage from '../components/StatusMessage.tsx';
import ResultsList from '../components/ResultsList.tsx';
import TestPanel from '../components/TestPanel.tsx';
import { COINS } from '../services/catalog.ts';
import type { TestMode } from '../types/crypto.ts';
import type { QueryCriteria } from '../schemas/query.ts';
import { filterQuotes } from '../utils/filterQuotes.ts';

export default function HomePage() {
  const count = useFavorites((state) => state.ids.length);
  const { query, load } = usePrices();
  const [criteria, setCriteria] = useState<QueryCriteria>({ text: '', coin: 'todas' });
  const [mode, setMode] = useState<TestMode>('real');
  const [params] = useSearchParams();
  const testEnabled = params.get('pruebas') === '1';
  const visibleQuotes = filterQuotes(query.quotes, criteria);
  const status =
    query.status === 'resultado' && visibleQuotes.length === 0 ? 'vacio' : query.status;
  const loading = query.status === 'carga';
  const messages = {
    inicial:
      'Todavía no realizaste una consulta. Podés dejar la búsqueda vacía para consultar las tres criptomonedas.',
    carga: 'Consultando precios en CoinGecko. Esperá un momento…',
    resultado: `Consulta completada. ${visibleQuotes.length} ${visibleQuotes.length === 1 ? 'resultado en USD' : 'resultados en USD'}.`,
    vacio:
      query.status === 'vacio'
        ? `${testEnabled && mode === 'vacio' ? 'Prueba controlada. ' : ''}CoinGecko no devolvió cotizaciones. Podés volver a consultar.`
        : 'No hay criptomonedas que coincidan con los filtros. Probá otra búsqueda.',
    error: query.status === 'error' ? query.message : '',
  };
  function handleQuery(next: QueryCriteria) {
    setCriteria(next);
    void load(testEnabled ? mode : 'real');
  }
  return (
    <>
      <section className="intro" aria-labelledby="titulo">
        <p className="eyebrow">↗ CRIPTOMONEDAS · USD</p>
        <h1 id="titulo">
          El precio de hoy.
          <br />
          <span>La información, abierta.</span>
        </h1>
        <p className="intro-text">
          Consultá Bitcoin, Ethereum y Solana. Buscá, marcá tus favoritas y explorá cada
          criptomoneda con datos de CoinGecko.
        </p>
      </section>
      <section className="market" aria-labelledby="market-title">
        <div className="market-heading">
          <div>
            <p className="eyebrow">TU CONSULTA</p>
            <h2 id="market-title">Un pulso del mercado</h2>
            <p className="section-description">
              Precios en USD. Favoritas guardadas en este navegador.
            </p>
          </div>
          <p className="favorites-count">
            {count} {count === 1 ? 'favorita' : 'favoritas'}
          </p>
        </div>
        <QueryForm loading={loading} onQuery={handleQuery} />
        <StatusMessage
          status={status}
          message={messages[status]}
          onRetry={() => {
            void load(testEnabled ? mode : 'real');
          }}
        />
        <ResultsList
          quotes={visibleQuotes}
          placeholders={
            query.status === 'inicial' || loading || query.status === 'error' ? COINS : []
          }
          loading={loading}
        />
        <div className="market-footer">
          <p>
            {query.receivedAt
              ? `Consulta recibida: ${new Intl.DateTimeFormat('es-AR', { dateStyle: 'short', timeStyle: 'medium' }).format(new Date(query.receivedAt))}`
              : 'Sin cotizaciones vigentes'}
          </p>
          <p>
            Moneda de referencia <strong>USD</strong>
          </p>
        </div>
      </section>
      <aside className="information" aria-labelledby="info-title">
        <span className="info-mark" aria-hidden="true">
          ↗
        </span>
        <div>
          <h2 id="info-title">Datos abiertos, a tu ritmo.</h2>
          <p>
            La búsqueda y la selección se aplican al enviar el formulario. Escribir no genera
            solicitudes. Las favoritas se conservan al navegar y al recargar.
          </p>
        </div>
      </aside>
      {testEnabled && <TestPanel mode={mode} loading={loading} onChange={setMode} />}
    </>
  );
}
