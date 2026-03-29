import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect } from 'react';
import { getGeneralInfo, updateGeneralInfo, getRiskClassifications, getAgents } from '../api/general-info.api';
import { ApiError } from '../../../shared/api/http-client';
import { getQuoteState } from '../../../shared/api/quote.api';

const generalInfoSchema = z.object({
  nombreAsegurado: z.string().min(1, 'Requerido'),
  rfcAsegurado: z.string().default(''),
  codigoAgente: z.string().default(''),
  clasificacionRiesgo: z.string().default(''),
  tipoNegocio: z.string().default(''),
});

export type GeneralInfoFormValues = z.infer<typeof generalInfoSchema>;

function getApiErrorMessage(error: unknown): string | null {
  if (!(error instanceof ApiError)) return null;

  const body = error.body as { errors?: { message?: string } } | null;
  const message = body?.errors?.message;

  if (typeof message === 'string' && message.length > 0) {
    return message;
  }

  return `Error: ${error.status}`;
}

export function useGeneralInfoViewModel() {
  const { folio } = useParams();
  const queryClient = useQueryClient();

  const infoQuery = useQuery({
    queryKey: ['general-info', folio],
    queryFn: () => getGeneralInfo(folio!),
    enabled: !!folio,
    refetchOnMount: 'always',
  });

  const stateQuery = useQuery({
    queryKey: ['quote-state', folio],
    queryFn: () => getQuoteState(folio!),
    enabled: !!folio,
    retry: false,
    refetchOnMount: 'always',
  });

  const riskQuery = useQuery({
    queryKey: ['risk-classifications'],
    queryFn: getRiskClassifications,
  });

  const agentsQuery = useQuery({
    queryKey: ['agents'],
    queryFn: getAgents,
  });

  const form = useForm<GeneralInfoFormValues>({
    resolver: zodResolver(generalInfoSchema),
    defaultValues: {
      nombreAsegurado: '',
      rfcAsegurado: '',
      codigoAgente: '',
      clasificacionRiesgo: '',
      tipoNegocio: '',
    },
  });

  useEffect(() => {
    if (infoQuery.data?.data) {
      const info = infoQuery.data.data;
      const datos = info.datosAsegurado;
      form.reset({
        nombreAsegurado: (datos.nombreAsegurado as string) ?? (datos.nombre as string) ?? '',
        rfcAsegurado: (datos.rfcAsegurado as string) ?? (datos.rfc as string) ?? '',
        codigoAgente: info.codigoAgente ?? '',
        clasificacionRiesgo: info.clasificacionRiesgo ?? '',
        tipoNegocio: info.tipoNegocio ?? '',
      });
    }
  }, [infoQuery.data]);

  const mutation = useMutation({
    mutationFn: async (values: GeneralInfoFormValues) => {
      const latestState = await queryClient.fetchQuery({
        queryKey: ['quote-state', folio],
        queryFn: () => getQuoteState(folio!),
        staleTime: 0,
      });

      const version = latestState.data.version ?? infoQuery.data?.data.version ?? 1;

      return updateGeneralInfo(folio!, {
        version,
        datosAsegurado: {
          nombreAsegurado: values.nombreAsegurado,
          rfcAsegurado: values.rfcAsegurado,
        },
        codigoAgente: values.codigoAgente || undefined,
        clasificacionRiesgo: values.clasificacionRiesgo || undefined,
        tipoNegocio: values.tipoNegocio || undefined,
      });
    },
    onSuccess: (response, values) => {
      queryClient.setQueryData(['general-info', folio], (current: any) => {
        if (!current) return current;

        return {
          ...current,
          data: {
            ...current.data,
            datosAsegurado: {
              ...current.data.datosAsegurado,
              nombreAsegurado: values.nombreAsegurado,
              rfcAsegurado: values.rfcAsegurado,
            },
            codigoAgente: values.codigoAgente || undefined,
            clasificacionRiesgo: values.clasificacionRiesgo || undefined,
            tipoNegocio: values.tipoNegocio || undefined,
            version: response.data.version,
            fechaUltimaActualizacion: response.data.fechaUltimaActualizacion,
          },
        };
      });

      queryClient.setQueryData(['quote-state', folio], (current: any) => {
        if (!current) return current;

        return {
          ...current,
          data: {
            ...current.data,
            version: response.data.version,
            fechaUltimaActualizacion: response.data.fechaUltimaActualizacion,
          },
        };
      });

      queryClient.invalidateQueries({ queryKey: ['general-info', folio] });
      queryClient.invalidateQueries({ queryKey: ['quote-state', folio] });
      queryClient.invalidateQueries({ queryKey: ['folios'] });
    },
    onError: async (error) => {
      if (error instanceof ApiError && error.status === 409) {
        await queryClient.invalidateQueries({ queryKey: ['general-info', folio] });
        await queryClient.invalidateQueries({ queryKey: ['quote-state', folio] });
      }
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    await mutation.mutateAsync(values);
  });

  return {
    folio: folio ?? 'sin-folio',
    form,
    onSubmit,
    isLoading: infoQuery.isLoading || stateQuery.isLoading,
    isSaving: mutation.isPending,
    saveSuccess: mutation.isSuccess,
    errorMessage: getApiErrorMessage(mutation.error),
    quoteState: 'draft',
    version: stateQuery.data?.data.version ?? infoQuery.data?.data.version ?? 1,
    riskClassifications: riskQuery.data?.data ?? [],
    agents: agentsQuery.data?.data ?? [],
  };
}