import type { TestMode } from '../types/crypto.ts';
type Props = { mode: TestMode; loading: boolean; onChange: (mode: TestMode) => void };
export default function TestPanel({ mode, loading, onChange }: Props) {
  return (
    <aside className="test-panel" aria-labelledby="test-title">
      <h2 id="test-title">Modo de pruebas</h2>
      <p>Las simulaciones se identifican. El estado resultado siempre usa precios reales.</p>
      <label htmlFor="test-mode">Escenario de consulta</label>
      <select
        id="test-mode"
        value={mode}
        disabled={loading}
        onChange={(event) => onChange(event.target.value as TestMode)}
      >
        <option value="real">Consulta real a CoinGecko</option>
        <option value="carga">Consulta real con 5 segundos de espera</option>
        <option value="vacio">Simular respuesta vacía</option>
        <option value="error">Simular error de conexión</option>
      </select>
    </aside>
  );
}
