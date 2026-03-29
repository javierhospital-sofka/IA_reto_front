export interface CreateFolioRequest {
  idempotencyKey?: string;
}

export type QuoteStatus = 'draft' | 'rated' | 'incomplete';

export interface CreateFolioResponse {
  data: {
    estadoCotizacion: string;
    numeroFolio: string;
    version: number;
  };
  meta: {
    wasCreated: boolean;
    timestamp: string;
  };
}

export interface GeneralInfo {
  numeroFolio: string;
  datosAsegurado: Record<string, unknown>;
  codigoAgente?: string;
  clasificacionRiesgo?: string;
  tipoNegocio?: string;
  version: number;
  fechaUltimaActualizacion: string;
}

export interface QuoteState {
  numeroFolio: string;
  estadoCotizacion: QuoteStatus;
  version: number;
  fechaUltimaActualizacion?: string;
  ubicacionesRegistradas?: number;
  tieneCalculo?: boolean;
}

export interface FolioSummary {
  numeroFolio: string;
  estadoCotizacion: QuoteStatus;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateGeneralInfoRequest {
  version: number;
  datosAsegurado: Record<string, unknown>;
  codigoAgente?: string;
  clasificacionRiesgo?: string;
  tipoNegocio?: string;
}

export interface QuoteLocation {
  indice: number;
  nombreUbicacion: string;
  direccion: string;
  codigoPostal: string;
  estado: string;
  municipio: string;
  colonia: string;
  ciudad: string;
  tipoConstructivo: string;
  nivel: number;
  anioConstruccion: number;
  giro: { codigo: string; claveIncendio: string };
  garantias: Array<{ codigo: string; sumaAsegurada: number }>;
  zonaCatastrofica: string;
  alertasBloqueantes: string[];
  estadoValidacion: 'pendiente' | 'completa' | 'incompleta';
}

export interface LocationsSummary {
  total: number;
  completas: number;
  incompletas: number;
  pendientes: number;
  alertas: Array<{ indice: number; nombreUbicacion: string; alertas: string[] }>;
}

export interface CalculationResult {
  primaNeta: number;
  primaComercial: number;
  primasPorUbicacion: Array<{
    indice: number;
    nombreUbicacion?: string;
    esCalculable: boolean;
    primaNeta: number;
    primaComercial: number;
    breakdown: Record<string, number>;
    warnings: string[];
  }>;
  warnings: string[];
}

export interface CatalogItem {
  codigo: string;
  descripcion?: string;
  nombre?: string;
}

export interface ApiEnvelope<T> {
  data: T;
  meta: { timestamp: string; [key: string]: unknown };
}