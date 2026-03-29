import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getQuoteState } from '../../../shared/api/quote.api';
import { getLocations } from '../../locations/api/locations.api';
import {
  getLocationCoverageOptions,
  updateLocationCoverageOptions,
  getCalculation,
  calculateQuote,
  type CoverageOption,
} from '../api/terms.api';
import { formatCurrency } from '../../../shared/lib/formatters';

export function useTermsViewModel() {
  const { folio } = useParams();
  const queryClient = useQueryClient();
  const pendingSaveRef = useRef<Promise<unknown> | null>(null);
  const [selectedLocationIndice, setSelectedLocationIndice] = useState<number | null>(null);

  const locationsQuery = useQuery({
    queryKey: ['locations', folio],
    queryFn: () => getLocations(folio!),
    enabled: !!folio,
  });

  const coverageQuery = useQuery({
    queryKey: ['coverage-options', folio, selectedLocationIndice],
    queryFn: () => getLocationCoverageOptions(folio!, selectedLocationIndice!),
    enabled: !!folio && selectedLocationIndice !== null,
  });

  const calculationQuery = useQuery({
    queryKey: ['quote-calculation', folio],
    queryFn: () => getCalculation(folio!),
    enabled: !!folio,
  });

  const stateQuery = useQuery({
    queryKey: ['quote-state', folio],
    queryFn: () => getQuoteState(folio!),
    enabled: !!folio,
  });

  const locations = locationsQuery.data?.data.locations ?? [];

  useEffect(() => {
    if (locations.length === 0) {
      setSelectedLocationIndice(null);
      return;
    }

    if (!locations.some((location) => location.indice === selectedLocationIndice)) {
      setSelectedLocationIndice(locations[0]?.indice ?? null);
    }
  }, [locations, selectedLocationIndice]);

  const coverages: CoverageOption[] = coverageQuery.data?.data.coverageOptions ?? [];
  const version = coverageQuery.data?.data.version ?? stateQuery.data?.data.version ?? 1;

  const saveMutation = useMutation({
    mutationFn: (options: CoverageOption[]) =>
      updateLocationCoverageOptions(folio!, selectedLocationIndice!, { version, coverageOptions: options }),
    onMutate: async (newOptions) => {
      await queryClient.cancelQueries({ queryKey: ['coverage-options', folio, selectedLocationIndice] });
      const previous = queryClient.getQueryData(['coverage-options', folio, selectedLocationIndice]);
      queryClient.setQueryData(['coverage-options', folio, selectedLocationIndice], (old: any) =>
        old ? { ...old, data: { ...old.data, coverageOptions: newOptions } } : old,
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['coverage-options', folio, selectedLocationIndice], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['coverage-options', folio, selectedLocationIndice] });
      queryClient.invalidateQueries({ queryKey: ['quote-state', folio] });
      queryClient.invalidateQueries({ queryKey: ['coverage-options', folio] });
    },
  });

  const calcMutation = useMutation({
    mutationFn: async () => {
      await pendingSaveRef.current;
      return calculateQuote(folio!);
    },
    onSuccess: (res) => {
      queryClient.setQueryData(['quote-calculation', folio], res);
      queryClient.invalidateQueries({ queryKey: ['quote-state', folio] });
      queryClient.invalidateQueries({ queryKey: ['folios'] });
      queryClient.invalidateQueries({ queryKey: ['general-info', folio] });
    },
  });

  function toggleCoverage(cobertura: string) {
    if (selectedLocationIndice === null) {
      return;
    }

    const updated = coverages.map((c) =>
      c.cobertura === cobertura ? { ...c, aplicar: !c.aplicar } : c,
    );
    const savePromise = saveMutation.mutateAsync(updated).finally(() => {
      if (pendingSaveRef.current === savePromise) {
        pendingSaveRef.current = null;
      }
    });

    pendingSaveRef.current = savePromise;
  }

  function selectLocation(indice: number) {
    if (pendingSaveRef.current || calcMutation.isPending) {
      return;
    }

    setSelectedLocationIndice(indice);
  }

  function runCalculation() {
    calcMutation.mutate();
  }

  return {
    folio,
    locations,
    coverages,
    activeCoverages: coverages.filter((coverage) => coverage.aplicar).length,
    selectedLocationIndice,
    isLoading:
      locationsQuery.isLoading ||
      stateQuery.isLoading ||
      calculationQuery.isLoading ||
      (selectedLocationIndice !== null && coverageQuery.isLoading),
    isSavingCoverage: saveMutation.isPending,
    isCalculating: calcMutation.isPending,
    calculationResult: calculationQuery.data?.data ?? null,
    calcError: calcMutation.error?.message ?? null,
    quoteState: stateQuery.data?.data.estadoCotizacion ?? 'borrador',
    hasLocations: locations.length > 0,
    toggleCoverage,
    selectLocation,
    runCalculation,
    formatCurrency,
  };
}
