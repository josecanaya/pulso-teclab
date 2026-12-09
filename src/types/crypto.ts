export const COIN_IDS = ['bitcoin', 'ethereum', 'solana'] as const;
export type CoinId = (typeof COIN_IDS)[number];
export interface Coin {
  id: CoinId;
  name: string;
  symbol: string;
  mark: string;
  description: string;
}
export interface Quote extends Coin {
  price: number;
}
export type QueryState =
  | { status: 'inicial' | 'carga' | 'vacio'; quotes: Quote[]; receivedAt: null }
  | { status: 'resultado'; quotes: Quote[]; receivedAt: string }
  | { status: 'error'; quotes: Quote[]; receivedAt: null; message: string };
export type TestMode = 'real' | 'carga' | 'vacio' | 'error';
