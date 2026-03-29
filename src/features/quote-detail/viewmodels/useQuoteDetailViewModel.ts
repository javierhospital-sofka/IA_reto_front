import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

import { getQuoteState } from '../../../shared/api/quote.api';
import { getGeneralInfo } from '../../general-info/api/general-info.api';
import { getLocations, getLocationsSummary } from '../../locations/api/locations.api';
import { getCalculation, getCoverageOptions } from '../../terms-and-conditions/api/terms.api';

export function useQuoteDetailViewModel() {
  const { folio } = useParams();

  const stateQuery = useQuery({
    queryKey: ['quote-state', folio],
    queryFn: () => getQuoteState(folio!),
    enabled: !!folio,
  });

  const generalInfoQuery = useQuery({
    queryKey: ['general-info', folio],
    queryFn: () => getGeneralInfo(folio!),
    enabled: !!folio,
  });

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

  const coverageQuery = useQuery({
    queryKey: ['coverage-options', folio],
    queryFn: () => getCoverageOptions(folio!),
    enabled: !!folio,
  });

  const calculationQuery = useQuery({
    queryKey: ['quote-calculation', folio],
    queryFn: () => getCalculation(folio!),
    enabled: !!folio,
  });

  const coverages = coverageQuery.data?.data.coverageOptions ?? [];
  const activeCoverages = coverages.filter((coverage) => coverage.aplicar);

  return {
    folio: folio ?? '',
    isLoading:
      stateQuery.isLoading ||
      generalInfoQuery.isLoading ||
      locationsQuery.isLoading ||
      summaryQuery.isLoading ||
      coverageQuery.isLoading ||
      calculationQuery.isLoading,
    state: stateQuery.data?.data ?? null,
    generalInfo: generalInfoQuery.data?.data ?? null,
    locations: locationsQuery.data?.data.locations ?? [],
    summary: summaryQuery.data?.data ?? null,
    coverages,
    activeCoverages,
    calculation: calculationQuery.data?.data ?? null,
  };
}