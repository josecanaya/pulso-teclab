import { Link } from 'react-router-dom';
export default function NotFoundPage({ resource = false }: { resource?: boolean }) {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <p className="eyebrow">404 · DIRECCIÓN NO ENCONTRADA</p>
      <h1 id="not-found-title">
        {resource ? 'No encontramos esa criptomoneda.' : 'Esta página no existe.'}
      </h1>
      <p>Podés consultar Bitcoin, Ethereum y Solana desde la página principal.</p>
      <Link className="back-link" to="/">
        Volver a las cotizaciones
      </Link>
    </section>
  );
}
