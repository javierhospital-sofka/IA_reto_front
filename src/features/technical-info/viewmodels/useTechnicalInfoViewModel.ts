import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getQuoteState } from '../../../shared/api/quote.api';
import { getLocationsSummary } from '../api/technical-info.api';

export function useTechnicalInfoViewModel() {
  const { folio } = useParams();

  const stateQuery = useQuery({
    queryKey: ['quote-state', folio],
    queryFn: () => getQuoteState(folio!),
    enabled: !!folio,
  });

  const summaryQuery = useQuery({
    queryKey: ['locations-summary', folio],
    queryFn: () => getLocationsSummary(folio!),
    enabled: !!folio,
  });

  const state = stateQuery.data?.data;
  const summary = summaryQuery.data?.data;

  const canCalculate = summary ? summary.incompletas === 0 && summary.total > 0 : false;

  return {
    folio,
    isLoading: stateQuery.isLoading || summaryQuery.isLoading,
    quoteState: state?.estadoCotizacion ?? 'borrador',
    version: state?.version ?? 0,
    summary,
    canCalculate,
  };
}
