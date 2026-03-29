export type QuoteStatusTone = 'default' | 'success' | 'warning';

export function formatQuoteStatus(status: string) {
  switch (status) {
    case 'draft':
      return 'Borrador';
    case 'rated':
      return 'Calculada';
    case 'incomplete':
      return 'Incompleta';
    default:
      return status;
  }
}

export function getQuoteStatusTone(status: string): QuoteStatusTone {
  switch (status) {
    case 'rated':
      return 'success';
    case 'incomplete':
      return 'warning';
    default:
      return 'default';
  }
}