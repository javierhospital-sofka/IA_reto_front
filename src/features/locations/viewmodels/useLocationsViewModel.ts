import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getLocations, upsertLocations, getLocationsSummary } from '../api/locations.api';
import { ApiError } from '../../../shared/api/http-client';
import type { QuoteLocation } from '../../../shared/types/quote';

const locationFormSchema = z.object({
  nombreUbicacion: z.string().min(1, 'Requerido'),
  direccion: z.string().min(1, 'Requerido'),
  codigoPostal: z.string().min(1, 'Requerido'),
  estado: z.string().default(''),
  municipio: z.string().default(''),
  colonia: z.string().default(''),
  ciudad: z.string().default(''),
  tipoConstructivo: z.string().default('CONCRETO'),
  nivel: z.coerce.number().default(1),
  anioConstruccion: z.coerce.number().default(2020),
  giroCodigo: z.string().default(''),
  giroClaveIncendio: z.string().default(''),
  sumaAsegurada: z.coerce.number().min(0).default(0),
  garantiaCodigo: z.string().default('INC_EDI'),
});

export type LocationFormValues = z.infer<typeof locationFormSchema>;

export function useLocationsViewModel() {
  const { folio } = useParams();
  const queryClient = useQueryClient();
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const locationsQuery = useQuery({
    queryKey: ['locations', folio],
    queryFn: () => getLocations(folio!),
    enabled: !!folio,
  });

  const summaryQuery = useQuery({
    queryKey: ['locations-summary', folio],
    queryFn: () => getLocationsSummary(folio!),
    enabled: !!folio,
  });

  const form = useForm<LocationFormValues>({
    resolver: zodResolver(locationFormSchema),
    defaultValues: {
      nombreUbicacion: '',
      direccion: '',
      codigoPostal: '',
      estado: '',
      municipio: '',
      colonia: '',
      ciudad: '',
      tipoConstructivo: 'CONCRETO',
      nivel: 1,
      anioConstruccion: 2020,
      giroCodigo: '',
      giroClaveIncendio: '',
      sumaAsegurada: 100000,
      garantiaCodigo: 'INC_EDI',
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: LocationFormValues) => {
      const existing = locationsQuery.data?.data.locations ?? [];
      const nextIndex = editingIndex ?? (existing.length > 0 ? Math.max(...existing.map((l) => l.indice)) + 1 : 1);

      const newLoc: QuoteLocation = {
        indice: nextIndex,
        nombreUbicacion: values.nombreUbicacion,
        direccion: values.direccion,
        codigoPostal: values.codigoPostal,
        estado: values.estado,
        municipio: values.municipio,
        colonia: values.colonia,
        ciudad: values.ciudad,
        tipoConstructivo: values.tipoConstructivo,
        nivel: values.nivel,
        anioConstruccion: values.anioConstruccion,
        giro: { codigo: values.giroCodigo, claveIncendio: values.giroClaveIncendio },
        garantias: values.sumaAsegurada > 0
          ? [{ codigo: values.garantiaCodigo, sumaAsegurada: values.sumaAsegurada }]
          : [],
        zonaCatastrofica: '',
        alertasBloqueantes: [],
        estadoValidacion: values.codigoPostal && values.giroClaveIncendio && values.sumaAsegurada > 0 ? 'completa' : 'incompleta',
      };

      const others = existing.filter((l) => l.indice !== nextIndex);
      return upsertLocations(folio!, [...others, newLoc]);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations', folio] });
      queryClient.invalidateQueries({ queryKey: ['locations-summary', folio] });
      form.reset();
      setEditingIndex(null);
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    await mutation.mutateAsync(values);
  });

  const startEdit = (loc: QuoteLocation) => {
    setEditingIndex(loc.indice);
    form.reset({
      nombreUbicacion: loc.nombreUbicacion,
      direccion: loc.direccion,
      codigoPostal: loc.codigoPostal,
      estado: loc.estado,
      municipio: loc.municipio,
      colonia: loc.colonia,
      ciudad: loc.ciudad,
      tipoConstructivo: loc.tipoConstructivo,
      nivel: loc.nivel,
      anioConstruccion: loc.anioConstruccion,
      giroCodigo: loc.giro?.codigo ?? '',
      giroClaveIncendio: loc.giro?.claveIncendio ?? '',
      sumaAsegurada: loc.garantias?.[0]?.sumaAsegurada ?? 0,
      garantiaCodigo: loc.garantias?.[0]?.codigo ?? 'INC_EDI',
    });
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    form.reset();
  };

  return {
    folio: folio ?? '',
    locations: locationsQuery.data?.data.locations ?? [],
    summary: summaryQuery.data?.data ?? null,
    form,
    onSubmit,
    isLoading: locationsQuery.isLoading,
    isSaving: mutation.isPending,
    errorMessage: mutation.error instanceof ApiError ? `Error: ${mutation.error.status}` : null,
    editingIndex,
    startEdit,
    cancelEdit,
  };
}
