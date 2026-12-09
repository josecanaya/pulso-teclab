import type { Coin, Quote } from '../types/crypto.ts';
import CoinCard from './CoinCard.tsx';
type Props = { quotes: Quote[]; placeholders?: Coin[]; loading: boolean };
export default function ResultsList({ quotes, placeholders = [], loading }: Props) {
  const items: (Quote | Coin)[] = quotes.length > 0 ? quotes : placeholders;
  return (
    <section aria-label="Cotizaciones de criptomonedas" aria-busy={loading}>
      <div className="cards">
        {items.map((coin) => (
          <CoinCard
            key={coin.id}
            coin={coin}
            price={'price' in coin ? coin.price : null}
          />
        ))}
      </div>
    </section>
  );
}
