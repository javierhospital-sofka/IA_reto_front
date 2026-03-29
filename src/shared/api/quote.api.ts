import { apiClient } from './http-client';
import type { ApiEnvelope, QuoteState } from '../types/quote';

export async function getQuoteState(folio: string): Promise<ApiEnvelope<QuoteState>> {
  return apiClient.get(`/v1/quotes/${encodeURIComponent(folio)}/state`);
}