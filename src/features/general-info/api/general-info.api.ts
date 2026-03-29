import { apiClient } from '../../../shared/api/http-client';
import type { ApiEnvelope, GeneralInfo, UpdateGeneralInfoRequest, CatalogItem } from '../../../shared/types/quote';

export async function getGeneralInfo(folio: string) {
  return apiClient.get<ApiEnvelope<GeneralInfo>>(`/v1/quotes/${folio}/general-info`);
}

export async function updateGeneralInfo(folio: string, body: UpdateGeneralInfoRequest) {
  return apiClient.put<ApiEnvelope<{ numeroFolio: string; version: number; fechaUltimaActualizacion: string }>>(
    `/v1/quotes/${folio}/general-info`,
    body,
  );
}

export async function getRiskClassifications() {
  return apiClient.get<{ data: CatalogItem[] }>('/v1/catalogs/risk-classification');
}

export async function getAgents() {
  return apiClient.get<{ data: Array<{ codigo: string; nombre: string }> }>('/v1/agents');
}

export async function getBusinessLines() {
  return apiClient.get<{ data: Array<{ codigo: string; descripcion: string; clave_incendio: string }> }>('/v1/business-lines');
}
