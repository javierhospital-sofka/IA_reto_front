import { useNavigate } from 'react-router-dom';
import { FileText, ArrowRight } from 'lucide-react';
import { useFoliosViewModel } from '../viewmodels/useFoliosViewModel';
import { formatDateTime } from '../../../shared/lib/formatters';
import { formatQuoteStatus, getQuoteStatusTone } from '../../../shared/lib/quote-status';

export function FoliosPage() {
  const vm = useFoliosViewModel();
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="page__header">
        <h2>Folios creados</h2>
        <p className="page__subtitle">Lista de todas las cotizaciones registradas en el sistema.</p>
      </div>

      <div className="card">
        <div className="card__header">
          <h3>Todos los folios</h3>
          <span className="badge badge--default">{vm.folios.length} registros</span>
        </div>
        <div className="card__body" style={{ padding: 0 }}>
          {vm.isLoading && (
            <div style={{ padding: 20 }} className="text-muted">Cargando folios...</div>
          )}

          {vm.isEmpty && (
            <div className="empty">
              <div className="empty__icon"><FileText size={32} /></div>
              <p className="empty__title">No hay folios</p>
              <p className="empty__desc">Crea un folio nuevo desde el menú "Nuevo folio".</p>
            </div>
          )}

          {!vm.isLoading && vm.folios.length > 0 && (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Folio</th>
                    <th>Estado</th>
                    <th>Versión</th>
                    <th>Creado</th>
                    <th>Actualizado</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {vm.folios.map((f) => (
                    <tr
                      key={f.numeroFolio}
                      className="table__row--clickable"
                      onClick={() => navigate(`/quotes/${f.numeroFolio}/detail`)}
                    >
                      <td>
                        <strong>{f.numeroFolio}</strong>
                      </td>
                      <td>
                        <span className={`badge badge--${getQuoteStatusTone(f.estadoCotizacion)}`}>
                          {formatQuoteStatus(f.estadoCotizacion)}
                        </span>
                      </td>
                      <td>v{f.version}</td>
                      <td>{formatDateTime(f.createdAt)}</td>
                      <td>{formatDateTime(f.updatedAt)}</td>
                      <td>
                        <button
                          className="btn btn--ghost btn--sm"
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            navigate(`/quotes/${f.numeroFolio}/detail`);
                          }}
                        >
                          Ver detalle <ArrowRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
