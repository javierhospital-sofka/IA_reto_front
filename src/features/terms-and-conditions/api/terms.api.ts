import { apiClient } from '../../../shared/api/http-client';
import type { ApiEnvelope, CalculationResult } from '../../../shared/types/quote';

export interface CoverageOption {
  cobertura: string;
  label: string;
  aplicar: boolean;
  deducible?: number;
  coaseguro?: number;
  limitMaximo?: number;
}

export interface CoverageOptionsResponse {
  coverageOptions: CoverageOption[];
  version?: number;
}

/** Convert frontend array to backend record. */
function arrayToOptionsRecord(arr: CoverageOption[]): Record<string, unknown> {
  const rec: Record<string, unknown> = {};
  for (const c of arr) {
    const { cobertura, label: _label, ...rest } = c;
    rec[cobertura] = rest;
  }
  return rec;
}

export async function getCoverageOptions(folio: string): Promise<ApiEnvelope<CoverageOptionsResponse>> {
  return apiClient.get(`/v1/quotes/${encodeURIComponent(folio)}/coverage-options`);
}

export async function getLocationCoverageOptions(
  folio: string,
  indice: number,
): Promise<ApiEnvelope<CoverageOptionsResponse>> {
  return apiClient.get(`/v1/quotes/${encodeURIComponent(folio)}/locations/${indice}/coverage-options`);
}

export async function updateCoverageOptions(
  folio: string,
  body: { version: number; coverageOptions: CoverageOption[] },
): Promise<ApiEnvelope<CoverageOptionsResponse>> {
  return apiClient.put<ApiEnvelope<CoverageOptionsResponse>>(
    `/v1/quotes/${encodeURIComponent(folio)}/coverage-options`,
    { options: arrayToOptionsRecord(body.coverageOptions) },
  );
}

export async function updateLocationCoverageOptions(
  folio: string,
  indice: number,
  body: { version: number; coverageOptions: CoverageOption[] },
): Promise<ApiEnvelope<CoverageOptionsResponse>> {
  return apiClient.put<ApiEnvelope<CoverageOptionsResponse>>(
    `/v1/quotes/${encodeURIComponent(folio)}/locations/${indice}/coverage-options`,
    { options: arrayToOptionsRecord(body.coverageOptions) },
  );
}

export async function getCalculation(folio: string): Promise<ApiEnvelope<CalculationResult | null>> {
  return apiClient.get(`/v1/quotes/${encodeURIComponent(folio)}/calculation`);
}

export async function calculateQuote(folio: string): Promise<ApiEnvelope<CalculationResult>> {
  return apiClient.post(`/v1/quotes/${encodeURIComponent(folio)}/calculate`);
}
