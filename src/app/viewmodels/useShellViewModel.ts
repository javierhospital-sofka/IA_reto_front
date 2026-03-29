import { useQuery } from '@tanstack/react-query';
import { useLocation, useParams } from 'react-router-dom';
import { useState, useCallback } from 'react';

import { getQuoteState } from '../../shared/api/quote.api';
import { formatQuoteStatus, getQuoteStatusTone } from '../../shared/lib/quote-status';

const stepDefinitions = [
  {
    key: 'general-info',
    label: 'Datos generales',
    description: 'Asegurado, agente y contexto comercial.'
  },
  {
    key: 'locations',
    label: 'Ubicaciones',
    description: 'Riesgos, garantias y captura operativa.'
  },
  {
    key: 'technical-info',
    label: 'Lectura técnica',
    description: 'Completitud, alertas y calculabilidad.'
  },
  {
    key: 'terms-and-conditions',
    label: 'Coberturas',
    description: 'Selección y resultado financiero.'
  }
];

const PAGE_TITLES: Record<string, string> = {
  '/cotizador': 'Nuevo folio',
  '/folios': 'Mis folios',
  detail: 'Detalle de cotización',
  'general-info': 'Datos generales',
  locations: 'Ubicaciones',
  'technical-info': 'Lectura técnica',
  'terms-and-conditions': 'Coberturas y cálculo',
};

export function useShellViewModel() {
  const { folio } = useParams();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = useCallback(() => setSidebarCollapsed((prev) => !prev), []);

  const stateQuery = useQuery({
    queryKey: ['quote-state', folio],
    queryFn: () => getQuoteState(folio!),
    enabled: Boolean(folio),
    retry: false,
  });

  const state = stateQuery.data?.data;
  const status = state?.estadoCotizacion ?? 'draft';

  const activeStepKey = stepDefinitions.find((step) => location.pathname.includes(step.key))?.key ?? null;
  const isDetailPage = location.pathname.includes('/detail');

  // Determine page title
  let currentPageTitle = 'Cotizador de Daños';
  if (location.pathname === '/cotizador') {
    currentPageTitle = PAGE_TITLES['/cotizador'];
  } else if (location.pathname === '/folios') {
    currentPageTitle = PAGE_TITLES['/folios'];
  } else if (isDetailPage) {
    currentPageTitle = PAGE_TITLES.detail;
  } else if (activeStepKey) {
    currentPageTitle = PAGE_TITLES[activeStepKey] ?? 'Cotizador';
  }

  return {
    activeStep: activeStepKey,
    folio: folio ?? null,
    formattedStatus: formatQuoteStatus(status),
    statusTone: getQuoteStatusTone(status),
    stepDefinitions,
    version: state?.version ?? null,
    hasCalculation: state?.tieneCalculo ?? false,
    locationsCount: state?.ubicacionesRegistradas ?? 0,
    sidebarCollapsed,
    toggleSidebar,
    currentPageTitle,
  };
}