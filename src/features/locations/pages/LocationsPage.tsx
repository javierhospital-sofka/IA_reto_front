import { MapPin } from 'lucide-react';
import { useLocationsViewModel } from '../viewmodels/useLocationsViewModel';
import { LocationCard } from '../components/LocationCard';

export function LocationsPage() {
  const vm = useLocationsViewModel();

  if (vm.isLoading) {
    return <div className="page"><div className="card"><div className="card__body">Cargando ubicaciones...</div></div></div>;
  }

  return (
    <div className="page">
      <div className="page__header">
        <h2>Mapa operativo de ubicaciones</h2>
        <p className="page__subtitle">Carga cada riesgo como una unidad independiente.</p>
      </div>

      {/* KPI strip */}
      {vm.summary && (
        <div className="kpi-strip">
          <div className="kpi">
            <span className="kpi__label">Total</span>
            <span className="kpi__value">{vm.summary.total}</span>
          </div>
          <div className="kpi kpi--success">
            <span className="kpi__label">Completas</span>
            <span className="kpi__value">{vm.summary.completas}</span>
          </div>
          <div className="kpi kpi--warning">
            <span className="kpi__label">Incompletas</span>
            <span className="kpi__value">{vm.summary.incompletas}</span>
          </div>
          <div className="kpi">
            <span className="kpi__label">Editando</span>
            <span className="kpi__value">{vm.editingIndex ? `#${vm.editingIndex}` : 'Nueva'}</span>
          </div>
        </div>
      )}

      <div className="page__grid page__grid--2col">
        {/* Locations list */}
        <div className="card">
          <div className="card__header">
            <h3>Ubicaciones registradas</h3>
          </div>
          <div className="card__body">
            {vm.locations.length === 0 ? (
              <div className="empty">
                <div className="empty__icon"><MapPin size={32} /></div>
                <p className="empty__title">Aún no hay ubicaciones</p>
                <p className="empty__desc">Agrega la primera ubicación en el formulario.</p>
              </div>
            ) : (
              <div className="location-list">
                {vm.locations.map((loc) => (
                  <LocationCard key={loc.indice} location={loc} onEdit={vm.startEdit} />
                ))}
              </div>
            )}

            {vm.summary && vm.summary.alertas.length > 0 && (
              <div className="alert alert--warning" style={{ marginTop: 16 }}>
                <strong>Alertas de captura</strong>
                <ul>
                  {vm.summary.alertas.map((a) => (
                    <li key={a.indice}>Ubicación {a.indice} ({a.nombreUbicacion}): {a.alertas.join(', ')}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Form */}
        <div className="card">
          <div className="card__header">
            <h3>{vm.editingIndex ? `Editando ubicación #${vm.editingIndex}` : 'Nueva ubicación'}</h3>
          </div>
          <div className="card__body">
            <form className="form" onSubmit={vm.onSubmit}>
              <div className="form__row">
                <div className="form__group">
                  <label className="form__label" htmlFor="nombreUbicacion">Nombre *</label>
                  <input className="form__input" id="nombreUbicacion" {...vm.form.register('nombreUbicacion')} />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="codigoPostal">Código postal *</label>
                  <input className="form__input" id="codigoPostal" {...vm.form.register('codigoPostal')} />
                </div>
              </div>

              <div className="form__group">
                <label className="form__label" htmlFor="direccion">Dirección *</label>
                <input className="form__input" id="direccion" {...vm.form.register('direccion')} />
              </div>

              <div className="form__row form__row--3col">
                <div className="form__group">
                  <label className="form__label" htmlFor="estado">Estado</label>
                  <input className="form__input" id="estado" {...vm.form.register('estado')} />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="municipio">Municipio</label>
                  <input className="form__input" id="municipio" {...vm.form.register('municipio')} />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="ciudad">Ciudad</label>
                  <input className="form__input" id="ciudad" {...vm.form.register('ciudad')} />
                </div>
              </div>

              <div className="form__row">
                <div className="form__group">
                  <label className="form__label" htmlFor="colonia">Colonia</label>
                  <input className="form__input" id="colonia" {...vm.form.register('colonia')} />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="tipoConstructivo">Tipo constructivo</label>
                  <input className="form__input" id="tipoConstructivo" {...vm.form.register('tipoConstructivo')} />
                </div>
              </div>

              <div className="form__row">
                <div className="form__group">
                  <label className="form__label" htmlFor="nivel">Nivel</label>
                  <input className="form__input" id="nivel" type="number" {...vm.form.register('nivel')} />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="anioConstruccion">Año construcción</label>
                  <input className="form__input" id="anioConstruccion" type="number" {...vm.form.register('anioConstruccion')} />
                </div>
              </div>

              <div className="form__row">
                <div className="form__group">
                  <label className="form__label" htmlFor="giroCodigo">Giro (código)</label>
                  <input className="form__input" id="giroCodigo" {...vm.form.register('giroCodigo')} />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="giroClaveIncendio">Clave incendio</label>
                  <input className="form__input" id="giroClaveIncendio" {...vm.form.register('giroClaveIncendio')} />
                </div>
              </div>

              <div className="form__row">
                <div className="form__group">
                  <label className="form__label" htmlFor="garantiaCodigo">Garantía</label>
                  <input className="form__input" id="garantiaCodigo" {...vm.form.register('garantiaCodigo')} />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="sumaAsegurada">Suma asegurada</label>
                  <input className="form__input" id="sumaAsegurada" type="number" {...vm.form.register('sumaAsegurada')} />
                </div>
              </div>

              {vm.errorMessage && <p className="form__error">{vm.errorMessage}</p>}

              <div className="form__actions">
                <button className="btn btn--primary" disabled={vm.isSaving} type="submit">
                  {vm.isSaving ? 'Guardando...' : vm.editingIndex ? 'Actualizar ubicación' : 'Agregar ubicación'}
                </button>
                {vm.editingIndex && (
                  <button className="btn btn--ghost" type="button" onClick={vm.cancelEdit}>Cancelar</button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}