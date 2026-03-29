import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { AppShell } from '../AppShell';
import { FoliosPage } from '../../features/folios/pages/FoliosPage';
import { GeneralInfoPage } from '../../features/general-info/pages/GeneralInfoPage';
import { LocationsPage } from '../../features/locations/pages/LocationsPage';
import { QuoteDetailPage } from '../../features/quote-detail/pages/QuoteDetailPage';
import { QuoteEntryPage } from '../../features/quote-entry/pages/QuoteEntryPage';
import { TechnicalInfoPage } from '../../features/technical-info/pages/TechnicalInfoPage';
import { TermsAndConditionsPage } from '../../features/terms-and-conditions/pages/TermsAndConditionsPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/cotizador" replace />} />
        <Route element={<AppShell />}>
          <Route path="/cotizador" element={<QuoteEntryPage />} />
          <Route path="/folios" element={<FoliosPage />} />
          <Route path="/quotes/:folio/detail" element={<QuoteDetailPage />} />
          <Route path="/quotes/:folio/general-info" element={<GeneralInfoPage />} />
          <Route path="/quotes/:folio/locations" element={<LocationsPage />} />
          <Route path="/quotes/:folio/technical-info" element={<TechnicalInfoPage />} />
          <Route path="/quotes/:folio/terms-and-conditions" element={<TermsAndConditionsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}