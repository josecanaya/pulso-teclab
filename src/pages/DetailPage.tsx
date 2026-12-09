import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { COINS, isCoinId } from '../services/catalog.ts';
import { usePrices } from '../hooks/usePrices.ts';
import type { Coin } from '../types/crypto.ts';
import StatusMessage from '../components/StatusMessage.tsx';
import CoinCard from '../components/CoinCard.tsx';
import NotFoundPage from './NotFoundPage.tsx';
function ValidDetail({ coin }: { coin: Coin }) {
  const { query, load } = usePrices();
  useEffect(() => {
    void load();
  }, [load]);
  const quote = query.quotes.find((item) => item.id === coin.id);
  const message =
    query.status === 'error'
      ? query.message
      : query.status === 'resultado'
        ? `Cotización de ${coin.name} recibida en USD.`
        : query.status === 'vacio'
          ? 'No hay cotizaciones disponibles. Podés volver a consultar.'
          : `Consultando la cotización de ${coin.name}…`;
  return (
    <section className="detail-page" aria-labelledby="detail-title">
      <Link className="back-link" to="/">
        ← Volver a las cotizaciones
      </Link>
      <p className="eyebrow">DETALLE · {coin.symbol}</p>
      <h1 id="detail-title">Conocé {coin.name}.</h1>
      <p className="intro-text">{coin.description}</p>
      <StatusMessage
        status={query.status === 'inicial' ? 'carga' : query.status}
        message={message}
        onRetry={() => {
          void load();
        }}
      />
      <div className="detail-card">
        <CoinCard coin={coin} price={quote?.price ?? null} detail />
      </div>
      <button
        type="button"
        className="refresh-button"
        disabled={query.status === 'carga'}
        onClick={() => {
          void load();
        }}
      >
        {query.status === 'carga' ? 'Consultando…' : 'Actualizar cotización'}
      </button>
      <p className="field-help">
        Precio de una unidad en dólares estadounidenses. Esta página consulta CoinGecko al abrirse,
        incluso desde un enlace directo.
      </p>
    </section>
  );
}
export default function DetailPage() {
  const { id } = useParams();
  if (!isCoinId(id)) return <NotFoundPage resource />;
  const coin = COINS.find((item) => item.id === id);
  if (!coin) return <NotFoundPage resource />;
  return <ValidDetail key={id} coin={coin} />;
}
