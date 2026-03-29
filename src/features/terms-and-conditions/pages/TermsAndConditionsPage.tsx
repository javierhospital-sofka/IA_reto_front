import { BarChart3 } from 'lucide-react';
import { useTermsViewModel } from '../viewmodels/useTermsViewModel';
import { CoverageOptionCard } from '../components/CoverageOptionCard';

export function TermsAndConditionsPage() {
  const vm = useTermsViewModel();

  if (vm.isLoading) {
    return <div className="page"><div className="card"><div className="card__body">Cargando coberturas...</div></div></div>;
  }

  return (
    <div className="page">
      <div className="page__header">
        <h2>Coberturas y resultado financiero</h2>
        <p className="page__subtitle">Configura coberturas por ubicación, ejecuta el cálculo y revisa el desglose final.</p>
      </div>

      {/* KPI strip */}
      <div className="kpi-strip">
        <div className="kpi">
          <span className="kpi__label">Disponibles</span>
          <span className="kpi__value">{vm.coverages.length}</span>
        </div>
        <div className="kpi kpi--success">
          <span className="kpi__label">Activas en ubicación</span>
          <span className="kpi__value">{vm.activeCoverages}</span>
        </div>
        {vm.calculationResult && (
          <>
            <div className="kpi">
              <span className="kpi__label">Prima neta</span>
              <span className="kpi__value">{vm.formatCurrency(vm.calculationResult.primaNeta)}</span>
            </div>
            <div className="kpi kpi--success">
              <span className="kpi__label">Prima comercial</span>
              <span className="kpi__value">{vm.formatCurrency(vm.calculationResult.primaComercial)}</span>
            </div>
          </>
        )}
      </div>

      {/* Coverages */}
      <div className="card">
        <div className="card__header">
          <h3>Coberturas disponibles</h3>
          <button
            className="btn btn--primary"
            type="button"
            disabled={!vm.hasLocations || vm.isCalculating || vm.isSavingCoverage}
            onClick={vm.runCalculation}
          >
            {vm.isSavingCoverage
              ? 'Guardando coberturas...'
              : vm.isCalculating
                ? 'Calculando...'
                  : 'Ejecutar cálculo total'}
          </button>
        </div>
        <div className="card__body">
          {!vm.hasLocations ? (
            <div className="empty">
              <p className="empty__title">Primero registra ubicaciones</p>
              <p className="empty__desc">Las coberturas ahora se capturan por ubicación, así que necesitas al menos una para configurarlas.</p>
            </div>
          ) : (
            <>
              <div className="location-selector">
                <div>
                  <strong>Ubicación activa para coberturas</strong>
                  <p className="page__subtitle">Lo que actives aquí afecta sólo a esa ubicación.</p>
                </div>
                <div className="location-selector__tabs">
                  {vm.locations.map((location) => (
                    <button
                      key={location.indice}
                      className={`location-selector__tab ${vm.selectedLocationIndice === location.indice ? 'location-selector__tab--active' : ''}`}
                      type="button"
                      disabled={vm.isSavingCoverage || vm.isCalculating}
                      onClick={() => vm.selectLocation(location.indice)}
                    >
                      <span>#{location.indice}</span>
                      <strong>{location.nombreUbicacion || `Ubicación ${location.indice}`}</strong>
                    </button>
                  ))}
                </div>
              </div>

              <div className="coverage-grid">
                {vm.coverages.map((c) => (
                  <CoverageOptionCard
                    key={c.cobertura}
                    disabled={vm.isSavingCoverage}
                    label={c.label}
                    onToggle={vm.toggleCoverage}
                    option={c}
                  />
                ))}
              </div>
            </>
          )}
          {vm.calcError && <div className="alert alert--danger" style={{ marginTop: 16 }}>{vm.calcError}</div>}
        </div>
      </div>

      {/* Calculation result */}
      {vm.calculationResult ? (
        <div className="card">
          <div className="card__header">
            <h3>Resultado del cálculo</h3>
          </div>
          <div className="card__body">
            {vm.calculationResult.warnings.length > 0 && (
              <div className="alert alert--warning" style={{ marginBottom: 16 }}>
                <strong>Advertencias</strong>
                <ul>
                  {vm.calculationResult.warnings.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>
            )}

            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Ubicación</th>
                    <th>Calculable</th>
                    <th>Prima neta</th>
                    <th>Prima comercial</th>
                    <th>Avisos</th>
                  </tr>
                </thead>
                <tbody>
                  {vm.calculationResult.primasPorUbicacion.map((u) => (
                    <tr key={u.indice}>
                      <td>{u.indice}</td>
                      <td>{u.nombreUbicacion || `Ubicación ${u.indice}`}</td>
                      <td>
                        <span className={`badge ${u.esCalculable ? 'badge--success' : 'badge--warning'}`}>
                          {u.esCalculable ? 'Sí' : 'No'}
                        </span>
                      </td>
                      <td>{vm.formatCurrency(u.primaNeta)}</td>
                      <td>{vm.formatCurrency(u.primaComercial)}</td>
                      <td>{u.warnings.length > 0 ? u.warnings.join('; ') : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="card__header">
            <h3>Resultado del cálculo</h3>
          </div>
          <div className="card__body">
            <div className="empty">
              <div className="empty__icon"><BarChart3 size={32} /></div>
              <p className="empty__title">Todavía no hay cálculo</p>
              <p className="empty__desc">Activa las coberturas y ejecuta el cálculo para ver resultados.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}