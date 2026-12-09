import { COIN_IDS, type Coin, type CoinId } from '../types/crypto.ts';
export const COINS: Coin[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    mark: '₿',
    description:
      'Bitcoin es una criptomoneda que permite transferir valor mediante una red descentralizada. Su símbolo es BTC.',
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    mark: '♦',
    description:
      'Ethereum es una red que permite ejecutar contratos inteligentes. ETH es su criptomoneda nativa.',
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    mark: '≋',
    description:
      'Solana es una red para transferencias y aplicaciones descentralizadas. SOL es su criptomoneda nativa.',
  },
];
export function isCoinId(value: string | undefined): value is CoinId {
  return COIN_IDS.some((id) => id === value);
}
