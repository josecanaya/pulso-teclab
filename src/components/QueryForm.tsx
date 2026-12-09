import { useState, type SubmitEvent } from 'react';
import { querySchema, type FieldErrors, type QueryCriteria } from '../schemas/query.ts';
type Props = { loading: boolean; onQuery: (criteria: QueryCriteria) => void };
export default function QueryForm({ loading, onQuery }: Props) {
  const [text, setText] = useState('');
  const [coin, setCoin] = useState('todas');
  const [errors, setErrors] = useState<FieldErrors>({});
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = querySchema.safeParse({ text, coin });
    if (!result.success) {
      const next: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if ((field === 'text' || field === 'coin') && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setText(result.data.text);
    onQuery(result.data);
  }
  return (
    <form
      className="query-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Consultar cotizaciones"
    >
      <div className="form-field">
        <label htmlFor="search">Buscar por nombre o símbolo</label>
        <input
          id="search"
          name="search"
          type="search"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Ej.: Bitcoin o ETH"
          aria-invalid={Boolean(errors.text)}
          aria-describedby={`search-help${errors.text ? ' search-error' : ''}`}
        />
        <p className="field-help" id="search-help">
          Dejá vacío para ver todas. Si escribís, usá al menos 2 caracteres.
        </p>
        {errors.text && (
          <p id="search-error" className="field-error" role="alert">
            Error: {errors.text}
          </p>
        )}
      </div>
      <div className="form-field">
        <label htmlFor="coin">Criptomoneda</label>
        <select
          id="coin"
          name="coin"
          value={coin}
          onChange={(event) => setCoin(event.target.value)}
          aria-invalid={Boolean(errors.coin)}
          aria-describedby={errors.coin ? 'coin-error' : undefined}
        >
          <option value="todas">Todas las criptomonedas</option>
          <option value="bitcoin">Bitcoin</option>
          <option value="ethereum">Ethereum</option>
          <option value="solana">Solana</option>
        </select>
        {errors.coin && (
          <p id="coin-error" className="field-error" role="alert">
            Error: {errors.coin}
          </p>
        )}
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Consultando…' : 'Consultar precios'}
      </button>
    </form>
  );
}
