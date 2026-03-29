import { apiClient } from '../../../shared/api/http-client';
import type { ApiEnvelope, LocationsSummary } from '../../../shared/types/quote';

export async function getLocationsSummary(folio: string): Promise<ApiEnvelope<LocationsSummary>> {
  return apiClient.get(`/v1/quotes/${encodeURIComponent(folio)}/locations/summary`);
}
