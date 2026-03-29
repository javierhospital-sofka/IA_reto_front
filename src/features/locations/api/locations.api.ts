import { apiClient } from '../../../shared/api/http-client';
import type { ApiEnvelope, QuoteLocation, LocationsSummary } from '../../../shared/types/quote';

export async function getLocations(folio: string) {
  return apiClient.get<ApiEnvelope<{ locations: QuoteLocation[] }>>(`/v1/quotes/${folio}/locations`);
}

export async function upsertLocations(folio: string, ubicaciones: QuoteLocation[]) {
  return apiClient.put<ApiEnvelope<{ locations: QuoteLocation[] }>>(`/v1/quotes/${folio}/locations`, { ubicaciones });
}

export async function patchLocation(folio: string, indice: number, patch: Partial<QuoteLocation>) {
  return apiClient.patch<ApiEnvelope<QuoteLocation>>(`/v1/quotes/${folio}/locations/${indice}`, patch);
}

export async function getLocationsSummary(folio: string) {
  return apiClient.get<ApiEnvelope<LocationsSummary>>(`/v1/quotes/${folio}/locations/summary`);
}

export async function getLocationsLayout(folio: string) {
  return apiClient.get<ApiEnvelope<{ layout: Record<string, unknown> }>>(`/v1/quotes/${folio}/locations/layout`);
}

export async function updateLocationsLayout(folio: string, layout: Record<string, unknown>) {
  return apiClient.put<ApiEnvelope<{ layout: Record<string, unknown> }>>(`/v1/quotes/${folio}/locations/layout`, { layout });
}
