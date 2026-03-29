import { apiClient } from '../../../shared/api/http-client';
import type { ApiEnvelope, FolioSummary } from '../../../shared/types/quote';

export async function listFolios(): Promise<ApiEnvelope<FolioSummary[]>> {
  return apiClient.get('/v1/folios');
}
