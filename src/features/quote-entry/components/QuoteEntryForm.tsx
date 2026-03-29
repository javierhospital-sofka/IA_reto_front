import type { FormEventHandler } from 'react';
import type { UseFormReturn } from 'react-hook-form';

import type { QuoteEntryFormValues } from '../viewmodels/useQuoteEntryViewModel';

interface QuoteEntryFormProps {
  form: UseFormReturn<QuoteEntryFormValues>;
  isSubmitting: boolean;
  errorMessage: string | null;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export function QuoteEntryForm({ errorMessage, form, isSubmitting, onSubmit }: QuoteEntryFormProps) {
  const idempotencyKeyError = form.formState.errors.idempotencyKey?.message;

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__group">
        <label className="form__label" htmlFor="idempotencyKey">
          Llave de idempotencia
        </label>
        <input
          className="form__input"
          id="idempotencyKey"
          placeholder="sofka-demo-001"
          {...form.register('idempotencyKey')}
        />
        <p className="form__hint">
          Si envías la misma llave, el backend reutiliza el folio existente.
        </p>
      </div>

      {idempotencyKeyError ? <p className="form__error">{idempotencyKeyError}</p> : null}
      {errorMessage ? <p className="form__error">{errorMessage}</p> : null}

      <button className="btn btn--primary" disabled={isSubmitting} type="submit">
        {isSubmitting ? 'Procesando...' : 'Crear o abrir folio'}
      </button>
    </form>
  );
}