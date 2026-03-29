import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';

import { ApiError } from '../../../shared/api/http-client';
import type { CreateFolioRequest } from '../../../shared/types/quote';
import { createFolio } from '../api/create-folio';

const quoteEntrySchema = z.object({
  idempotencyKey: z.string().max(120)
});

export type QuoteEntryFormValues = z.infer<typeof quoteEntrySchema>;

export function toCreateFolioInput(values: QuoteEntryFormValues): CreateFolioRequest {
  const normalizedKey = values.idempotencyKey.trim();

  return normalizedKey ? { idempotencyKey: normalizedKey } : {};
}

export function useQuoteEntryViewModel() {
  const navigate = useNavigate();
  const form = useForm<QuoteEntryFormValues>({
    resolver: zodResolver(quoteEntrySchema),
    defaultValues: {
      idempotencyKey: ''
    }
  });

  const mutation = useMutation({
    mutationFn: async (values: QuoteEntryFormValues) => createFolio(toCreateFolioInput(values)),
    onSuccess: (payload) => {
      navigate(`/quotes/${payload.data.numeroFolio}/general-info`);
    }
  });

  const onSubmit = form.handleSubmit(async (values) => {
    await mutation.mutateAsync(values);
  });

  return {
    capabilities: [
      'Creacion o recuperacion de folios con trazabilidad.',
      'Captura modular por pasos con estado visible.',
      'Preparado para alertas de ubicaciones incompletas.'
    ],
    errorMessage:
      mutation.error instanceof ApiError
        ? `Error al crear folio. Estado HTTP: ${mutation.error.status}.`
        : null,
    form,
    isSubmitting: mutation.isPending,
    onSubmit
  };
}