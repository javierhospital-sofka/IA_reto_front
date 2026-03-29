import { useTechnicalInfoViewModel } from '../viewmodels/useTechnicalInfoViewModel';

export function TechnicalInfoPage() {
  const vm = useTechnicalInfoViewModel();

  if (vm.isLoading) {
    return <div className="page"><div className="card"><div className="card__body">Cargando información técnica...</div></div></div>;
  }

  return (
    <div className="page">
      <div className="page__header">
        <h2>Lectura técnica del folio</h2>
        <p className="page__subtitle">Resumen de completitud y preparación para cálculo.</p>
      </div>

      {/* KPI strip */}
      <div className="kpi-strip">
        <div className="kpi">
          <span className="kpi__label">Folio</span>
          <span className="kpi__value">{vm.folio}</span>
        </div>
        <div className="kpi">
          <span className="kpi__label">Versión</span>
          <span className="kpi__value">{vm.version}</span>
        </div>
        <div className={`kpi ${vm.canCalculate ? 'kpi--success' : 'kpi--warning'}`}>
          <span className="kpi__label">Preparación</span>
          <span className="kpi__value">{vm.canCalculate ? 'Lista' : 'Pendiente'}</span>
        </div>
      </div>

      <div className="page__grid page__grid--2col">
        {/* Summary */}
        <div className="card">
          <div className="card__header">
            <h3>Resumen de ubicaciones</h3>
          </div>
          <div className="card__body">
            {vm.summary ? (
              <>
                <div className="stat-grid">
                  <div className="stat">
                    <span className="stat__value">{vm.summary.total}</span>
                    <span className="stat__label">Total</span>
                  </div>
                  <div className="stat stat--success">
                    <span className="stat__value">{vm.summary.completas}</span>
                    <span className="stat__label">Completas</span>
                  </div>
                  <div className="stat stat--warning">
                    <span className="stat__value">{vm.summary.incompletas}</span>
                    <span className="stat__label">Incompletas</span>
                  </div>
                </div>

                {vm.summary.alertas.length > 0 && (
                  <div className="alert alert--warning" style={{ marginTop: 16 }}>
                    <strong>Alertas pendientes</strong>
                    <ul>
                      {vm.summary.alertas.map((a) => (
                        <li key={a.indice}>Ubicación {a.indice} ({a.nombreUbicacion}): {a.alertas.join(', ')}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <p className="text-muted">Sin datos de resumen disponibles.</p>
            )}
          </div>
        </div>

        {/* Decision */}
        <div className="card">
          <div className="card__header">
            <h3>Decisión operativa</h3>
          </div>
          <div className="card__body">
            {vm.canCalculate ? (
              <div className="alert alert--success">
                <strong>Expediente listo</strong>
                <p>Todas las ubicaciones están completas. La cotización puede pasar a coberturas y cálculo.</p>
              </div>
            ) : (
              <div className="alert alert--warning">
                <strong>Acción requerida</strong>
                <p>Completa todas las ubicaciones antes de ejecutar el cálculo.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}