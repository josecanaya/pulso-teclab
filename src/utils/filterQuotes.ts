import type { QueryCriteria } from '../schemas/query.ts';
import type { Quote } from '../types/crypto.ts';
export function filterQuotes(quotes: Quote[], criteria: QueryCriteria): Quote[] {
  const term = criteria.text.toLocaleLowerCase('es-AR');
  return quotes.filter(
    (quote) =>
      (criteria.coin === 'todas' || criteria.coin === quote.id) &&
      `${quote.name} ${quote.symbol}`.toLocaleLowerCase('es-AR').includes(term),
  );
}
export const formatPrice = (price: number): string =>
  new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
    price,
  );
