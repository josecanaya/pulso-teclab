import { useFavorites } from '../store.ts';
import { Link } from 'react-router-dom';
import type { Coin } from '../types/crypto.ts';
import { formatPrice } from '../utils/filterQuotes.ts';
type Props = {
  coin: Coin;
  price: number | null;
  detail?: boolean;
};
export default function CoinCard({ coin, price, detail = false }: Props) {
  const favorite = useFavorites((state) => state.ids.includes(coin.id));
  const onToggleFavorite = useFavorites((state) => state.toggle);
  return (
    <article className="coin-card" aria-labelledby={`${coin.id}-name`}>
      <div className="coin-heading">
        <span className={`coin-symbol ${coin.id}`} aria-hidden="true">
          {coin.mark}
        </span>
        <div>
          <h3 id={`${coin.id}-name`}>{coin.name}</h3>
          <p className="ticker">{coin.symbol}</p>
        </div>
        <button
          className="favorite-button"
          type="button"
          aria-pressed={favorite}
          aria-label={`${favorite ? 'Quitar' : 'Marcar'} ${coin.name} ${favorite ? 'de' : 'como'} favorita`}
          onClick={() => onToggleFavorite(coin.id)}
        >
          <span aria-hidden="true">{favorite ? '★' : '☆'}</span>
        </button>
      </div>
      <p className="price-label">PRECIO EN DÓLARES</p>
      <p className="price">
        {price === null ? '—' : formatPrice(price)} <span className="currency">USD</span>
      </p>
      <p className="card-note">
        {price === null ? 'Sin cotización disponible' : 'Por unidad · Fuente: CoinGecko'}
      </p>
      <p className="favorite-note">
        {favorite ? '★ Marcada como favorita' : 'Sin marcar como favorita'}
      </p>
      {!detail && (
        <Link className="detail-link" to={`/criptomonedas/${coin.id}`}>
          Ver detalle de {coin.name} <span aria-hidden="true">↗</span>
        </Link>
      )}
    </article>
  );
}
