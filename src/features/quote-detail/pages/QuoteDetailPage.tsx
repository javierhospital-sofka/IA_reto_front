import { Link } from 'react-router-dom';

import { formatCurrency, formatDateTime } from '../../../shared/lib/formatters';
import { formatQuoteStatus } from '../../../shared/lib/quote-status';
import { useQuoteDetailViewModel } from '../viewmodels/useQuoteDetailViewModel';

export function QuoteDetailPage() {
  const vm = useQuoteDetailViewModel();

  if (vm.isLoading) {
    return <div className="page"><div className="card"><div className="card__body">Cargando detalle de cotización...</div></div></div>;
  }

  return (
    <div className="page">
      <div className="page__header">
        <h2>Detalle de cotización</h2>
        <p className="page__subtitle">Resumen operativo del folio, sus ubicaciones y el último cálculo guardado.</p>
      </div>

      <div className="kpi-strip">
        <div className="kpi">
          <span className="kpi__label">Folio</span>
          <span className="kpi__value">{vm.folio}</span>
        </div>
        <div className="kpi kpi--success">
          <span className="kpi__label">Estado</span>
          <span className="kpi__value">{formatQuoteStatus(vm.state?.estadoCotizacion ?? 'draft')}</span>
        </div>
        <div className="kpi">
          <span className="kpi__label">Ubicaciones</span>
          <span className="kpi__value">{vm.locations.length}</span>
        </div>
        <div className="kpi">
          <span className="kpi__label">Coberturas activas</span>
          <span className="kpi__value">{vm.activeCoverages.length}</span>
        </div>
        {vm.calculation && (
          <>
            <div className="kpi">
              <span className="kpi__label">Prima neta</span>
              <span className="kpi__value">{formatCurrency(vm.calculation.primaNeta)}</span>
            </div>
            <div className="kpi kpi--success">
              <span className="kpi__label">Prima comercial</span>
              <span className="kpi__value">{formatCurrency(vm.calculation.primaComercial)}</span>
            </div>
          </>
        )}
      </div>

      <div className="card">
        <div className="card__header">
          <h3>Acciones</h3>
        </div>
        <div className="card__body">
          <div className="detail-actions">
            <Link className="btn btn--primary" to={`/quotes/${vm.folio}/general-info`}>Continuar edición</Link>
            <Link className="btn btn--ghost" to={`/quotes/${vm.folio}/terms-and-conditions`}>Ver coberturas y cálculo</Link>
            <Link className="btn btn--ghost" to={`/quotes/${vm.folio}/locations`}>Ver ubicaciones</Link>
          </div>
        </div>
      </div>

      <div className="page__grid page__grid--2col">
        <div className="card">
          <div className="card__header">
            <h3>Datos generales</h3>
          </div>
          <div className="card__body">
            <div className="detail-list">
              <div className="detail-list__item"><span>Asegurado</span><strong>{(vm.generalInfo?.datosAsegurado.nombreAsegurado as string) ?? '—'}</strong></div>
              <div className="detail-list__item"><span>RFC</span><strong>{(vm.generalInfo?.datosAsegurado.rfcAsegurado as string) ?? '—'}</strong></div>
              <div className="detail-list__item"><span>Agente</span><strong>{vm.generalInfo?.codigoAgente ?? '—'}</strong></div>
              <div className="detail-list__item"><span>Clasificación</span><strong>{vm.generalInfo?.clasificacionRiesgo ?? '—'}</strong></div>
              <div className="detail-list__item"><span>Tipo de negocio</span><strong>{vm.generalInfo?.tipoNegocio ?? '—'}</strong></div>
              <div className="detail-list__item"><span>Actualizado</span><strong>{vm.state?.fechaUltimaActualizacion ? formatDateTime(vm.state.fechaUltimaActualizacion) : '—'}</strong></div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card__header">
            <h3>Resumen técnico</h3>
          </div>
          <div className="card__body">
            <div className="detail-list">
              <div className="detail-list__item"><span>Total ubicaciones</span><strong>{vm.summary?.total ?? 0}</strong></div>
              <div className="detail-list__item"><span>Completas</span><strong>{vm.summary?.completas ?? 0}</strong></div>
              <div className="detail-list__item"><span>Incompletas</span><strong>{vm.summary?.incompletas ?? 0}</strong></div>
              <div className="detail-list__item"><span>Pendientes</span><strong>{vm.summary?.pendientes ?? 0}</strong></div>
              <div className="detail-list__item"><span>Tiene cálculo</span><strong>{vm.state?.tieneCalculo ? 'Sí' : 'No'}</strong></div>
              <div className="detail-list__item"><span>Versión</span><strong>v{vm.state?.version ?? 1}</strong></div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card__header">
          <h3>Ubicaciones registradas</h3>
        </div>
        <div className="card__body">
          {vm.locations.length === 0 ? (
            <p className="text-muted">No hay ubicaciones registradas.</p>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Nombre</th>
                    <th>Dirección</th>
                    <th>CP</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {vm.locations.map((location) => (
                    <tr key={location.indice}>
                      <td>{location.indice}</td>
                      <td>{location.nombreUbicacion || 'Sin nombre'}</td>
                      <td>{location.direccion || '—'}</td>
                      <td>{location.codigoPostal || '—'}</td>
                      <td>{location.estadoValidacion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="page__grid page__grid--2col">
        <div className="card">
          <div className="card__header">
            <h3>Coberturas activas</h3>
          </div>
          <div className="card__body">
            {vm.activeCoverages.length === 0 ? (
              <p className="text-muted">No hay coberturas activas.</p>
            ) : (
              <div className="detail-tags">
                {vm.activeCoverages.map((coverage) => (
                  <span key={coverage.cobertura} className="badge badge--success">{coverage.label}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card__header">
            <h3>Resultado guardado</h3>
          </div>
          <div className="card__body">
            {!vm.calculation ? (
              <p className="text-muted">Todavía no existe un cálculo guardado para este folio.</p>
            ) : (
              <div className="detail-list">
                <div className="detail-list__item"><span>Prima neta</span><strong>{formatCurrency(vm.calculation.primaNeta)}</strong></div>
                <div className="detail-list__item"><span>Prima comercial</span><strong>{formatCurrency(vm.calculation.primaComercial)}</strong></div>
                <div className="detail-list__item"><span>Ubicaciones calculadas</span><strong>{vm.calculation.primasPorUbicacion.length}</strong></div>
                <div className="detail-list__item"><span>Advertencias</span><strong>{vm.calculation.warnings.length}</strong></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}