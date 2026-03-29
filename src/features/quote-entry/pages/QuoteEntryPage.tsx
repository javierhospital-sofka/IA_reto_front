import { useQuoteEntryViewModel } from '../viewmodels/useQuoteEntryViewModel';
import { QuoteEntryForm } from '../components/QuoteEntryForm';

export function QuoteEntryPage() {
  const viewModel = useQuoteEntryViewModel();

  return (
    <div className="page">
      <div className="page__header">
        <h2>Abrir folio operativo</h2>
        <p className="page__subtitle">Arranca un nuevo expediente o retoma uno existente.</p>
      </div>

      <div className="page__grid page__grid--2col">
        <div className="card">
          <div className="card__header">
            <h3>Inicio del folio</h3>
            <p>Crea o recupera el número de folio que gobierna toda la cotización.</p>
          </div>
          <div className="card__body">
            <QuoteEntryForm
              errorMessage={viewModel.errorMessage}
              form={viewModel.form}
              isSubmitting={viewModel.isSubmitting}
              onSubmit={viewModel.onSubmit}
            />
          </div>
        </div>

        <div className="card">
          <div className="card__header">
            <h3>Capacidades del sistema</h3>
            <p>Funcionalidades disponibles en este flujo.</p>
          </div>
          <div className="card__body">
            <ul className="checklist">
              {viewModel.capabilities.map((capability) => (
                <li key={capability} className="checklist__item">
                  <span className="checklist__icon">✓</span>
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}