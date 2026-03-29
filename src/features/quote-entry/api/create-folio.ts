import { apiClient } from '../../../shared/api/http-client';
import type { CreateFolioRequest, CreateFolioResponse } from '../../../shared/types/quote';

export async function createFolio(payload: CreateFolioRequest) {
  return apiClient.post<CreateFolioResponse>('/v1/folios', payload);
}