import type { QueryState } from '../types/crypto.ts';
type Props = { status: QueryState['status']; message: string; onRetry?: () => void };
export default function StatusMessage({ status, message, onRetry }: Props) {
  const symbols = { inicial: 'i', carga: '↻', resultado: '✓', vacio: '∅', error: '!' };
  return (
    <div className="status-panel" data-state={status}>
      <span className="status-icon" aria-hidden="true">
        {symbols[status]}
      </span>
      <p role="status" aria-live="polite" aria-atomic="true">
        {message}
      </p>
      {status === 'error' && onRetry && (
        <button type="button" className="retry-button" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}
