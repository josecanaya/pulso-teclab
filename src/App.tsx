import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.tsx';
import DetailPage from './pages/DetailPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <header className="site-header container">
        <Link className="brand" to="/" aria-label="Pulso Abierto, inicio">
          <svg className="brand-symbol" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect width="40" height="40" rx="12" fill="currentColor" />
            <path
              d="M8 22h7l4-10 5 17 3-7h5"
              stroke="#fff"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          Pulso Abierto
        </Link>
        <span className="header-note">Una mirada al mercado cripto</span>
      </header>
      <main id="contenido" className="container" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/criptomonedas/:id" element={<DetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer container">
        <p>
          <strong>Pulso Abierto</strong>
          <span className="footer-divider" aria-hidden="true">
            /
          </span>
          Programación Web · Módulo 4
        </p>
        <p>
          Fuente de datos:{' '}
          <a href="https://www.coingecko.com/" target="_blank" rel="noopener noreferrer">
            CoinGecko ↗
          </a>
        </p>
      </footer>
    </>
  );
}
