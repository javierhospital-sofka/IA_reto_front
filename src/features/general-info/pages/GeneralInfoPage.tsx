import { useGeneralInfoViewModel } from '../viewmodels/useGeneralInfoViewModel';

export function GeneralInfoPage() {
  const vm = useGeneralInfoViewModel();

  if (vm.isLoading) {
    return <div className="page"><div className="card"><div className="card__body">Cargando datos generales...</div></div></div>;
  }

  return (
    <div className="page">
      <div className="page__header">
        <h2>Datos generales del riesgo</h2>
        <p className="page__subtitle">Identidad del asegurado, agente y clasificación comercial del negocio.</p>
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
        <div className="kpi">
          <span className="kpi__label">Agentes</span>
          <span className="kpi__value">{vm.agents.length}</span>
        </div>
        <div className="kpi">
          <span className="kpi__label">Clasificaciones</span>
          <span className="kpi__value">{vm.riskClassifications.length}</span>
        </div>
      </div>

      <div className="card">
        <div className="card__header">
          <h3>Formulario de datos generales</h3>
        </div>
        <div className="card__body">
          <form className="form" onSubmit={vm.onSubmit}>
            <div className="form__row">
              <div className="form__group">
                <label className="form__label" htmlFor="nombreAsegurado">Nombre del asegurado *</label>
                <input className="form__input" id="nombreAsegurado" {...vm.form.register('nombreAsegurado')} />
                {vm.form.formState.errors.nombreAsegurado ? (
                  <p className="form__error">{vm.form.formState.errors.nombreAsegurado.message}</p>
                ) : null}
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="rfcAsegurado">RFC</label>
                <input className="form__input" id="rfcAsegurado" {...vm.form.register('rfcAsegurado')} />
              </div>
            </div>

            <div className="form__row form__row--3col">
              <div className="form__group">
                <label className="form__label" htmlFor="codigoAgente">Agente</label>
                <select className="form__input" id="codigoAgente" {...vm.form.register('codigoAgente')}>
                  <option value="">Seleccionar</option>
                  {vm.agents.map((a) => (
                    <option key={a.codigo} value={a.codigo}>{a.nombre}</option>
                  ))}
                </select>
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="clasificacionRiesgo">Clasificación de riesgo</label>
                <select className="form__input" id="clasificacionRiesgo" {...vm.form.register('clasificacionRiesgo')}>
                  <option value="">Seleccionar</option>
                  {vm.riskClassifications.map((r) => (
                    <option key={r.codigo} value={r.codigo}>{r.descripcion ?? r.codigo}</option>
                  ))}
                </select>
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="tipoNegocio">Tipo de negocio</label>
                <input className="form__input" id="tipoNegocio" {...vm.form.register('tipoNegocio')} />
              </div>
            </div>

            {vm.errorMessage && <p className="form__error">{vm.errorMessage}</p>}
            {vm.saveSuccess && <div className="alert alert--success">Datos guardados correctamente.</div>}

            <div className="form__actions">
              <button className="btn btn--primary" disabled={vm.isSaving} type="submit">
                {vm.isSaving ? 'Guardando...' : 'Guardar datos generales'}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="alert alert--info">
        <strong>Siguiente paso:</strong> Después de guardar estos datos, captura las ubicaciones para habilitar el resumen técnico y el cálculo financiero.
      </div>
    </div>
  );
}