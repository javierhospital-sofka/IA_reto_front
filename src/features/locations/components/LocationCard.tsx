import type { QuoteLocation } from '../../../shared/types/quote';
import { formatCurrency } from '../../../shared/lib/formatters';

interface LocationCardProps {
  location: QuoteLocation;
  onEdit: (location: QuoteLocation) => void;
}

export function LocationCard({ location, onEdit }: LocationCardProps) {
  const guarantee = location.garantias[0];
  const statusClass =
    location.estadoValidacion === 'completa' ? 'badge--success' :
    location.estadoValidacion === 'incompleta' ? 'badge--warning' : 'badge--default';

  const handleEdit = () => {
    onEdit(location);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleEdit();
    }
  };

  return (
    <div
      className="location-item location-item--interactive"
      onClick={handleEdit}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <div className="location-item__header">
        <div>
          <span className="location-item__index">#{location.indice}</span>
          <strong>{location.nombreUbicacion || 'Sin nombre'}</strong>
        </div>
        <span className={`badge ${statusClass}`}>{location.estadoValidacion}</span>
      </div>
      <div className="location-item__details">
        <span>{location.direccion || 'Sin dirección'}</span>
        <span>CP: {location.codigoPostal || '—'}</span>
        <span>{location.ciudad || location.estado || '—'}</span>
        <span>
          {guarantee
            ? formatCurrency(guarantee.sumaAsegurada)
            : 'Sin garantía'}
        </span>
      </div>
      <button
        className="btn btn--ghost btn--sm"
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          handleEdit();
        }}
      >
        Editar
      </button>
    </div>
  );
}