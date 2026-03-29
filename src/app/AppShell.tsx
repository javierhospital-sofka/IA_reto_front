import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Home, FileText, MapPin, Search, DollarSign, PanelLeftClose, PanelLeftOpen, List, Menu, X } from 'lucide-react';

import { useShellViewModel } from './viewmodels/useShellViewModel';

const STEP_ICONS: Record<string, React.ReactNode> = {
  'general-info': <FileText size={18} />,
  locations: <MapPin size={18} />,
  'technical-info': <Search size={18} />,
  'terms-and-conditions': <DollarSign size={18} />,
};

export function AppShell() {
  const vm = useShellViewModel();
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  return (
    <div className="dashboard">
      {/* ── Sidebar ── */}
      <aside
        className={`sidebar${vm.sidebarCollapsed ? ' sidebar--collapsed' : ''}${mobileNavOpen ? ' sidebar--mobile-open' : ''}`}
      >
        <div className="sidebar__brand">
          <div className="sidebar__logo">S</div>
          <span className="sidebar__title">Sofka AI</span>
          <button
            className="sidebar__close"
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Cerrar menu"
          >
            <X size={18} />
          </button>
        </div>

        <button
          className="sidebar__toggle"
          type="button"
          onClick={vm.toggleSidebar}
          aria-label={vm.sidebarCollapsed ? 'Expandir menu' : 'Colapsar menu'}
        >
          {vm.sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>

        <nav className="sidebar__nav">
          <span className="sidebar__section-label">
            <span className="sidebar__section-text">Inicio</span>
          </span>
          <NavLink
            to="/cotizador"
            className={({ isActive }) => `sidebar__link${isActive ? ' sidebar__link--active' : ''}`}
          >
            <span className="sidebar__icon"><Home size={18} /></span>
            <span className="sidebar__link-label">Nuevo folio</span>
          </NavLink>

          <NavLink
            to="/folios"
            className={({ isActive }) => `sidebar__link${isActive ? ' sidebar__link--active' : ''}`}
          >
            <span className="sidebar__icon"><List size={18} /></span>
            <span className="sidebar__link-label">Mis folios</span>
          </NavLink>

          <span className="sidebar__section-label">
            <span className="sidebar__section-text">Flujo de cotización</span>
          </span>
          {vm.stepDefinitions.map((step, i) => {
            const target = vm.folio ? `/quotes/${vm.folio}/${step.key}` : '/cotizador';
            return (
              <NavLink
                key={step.key}
                to={target}
                className={({ isActive }) => `sidebar__link${isActive ? ' sidebar__link--active' : ''}${!vm.folio ? ' sidebar__link--disabled' : ''}`}
                onClick={(e) => { if (!vm.folio) e.preventDefault(); }}
              >
                <span className="sidebar__icon">{STEP_ICONS[step.key]}</span>
                <span className="sidebar__link-label">{`${i + 1}. ${step.label}`}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar__footer">
          <small>Cotizador de Daños v1.0</small>
        </div>
      </aside>
      {mobileNavOpen && (
        <button
          className="sidebar__backdrop"
          type="button"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Cerrar navegacion"
        />
      )}

      {/* ── Main area ── */}
      <div className="main-area">
        {/* Top bar */}
        <header className="topbar">
          <div className="topbar__left">
            <button
              className="topbar__menu-button"
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Abrir menu"
            >
              <Menu size={18} />
            </button>
            <h1 className="topbar__page-title">{vm.currentPageTitle}</h1>
          </div>
          <div className="topbar__right">
            {vm.folio && (
              <>
                <div className="topbar__chip">
                  <span className="topbar__chip-label">Folio</span>
                  <span className="topbar__chip-value">{vm.folio}</span>
                </div>
                <div className={`topbar__chip topbar__chip--${vm.statusTone}`}>
                  <span className="topbar__chip-label">Estado</span>
                  <span className="topbar__chip-value">{vm.formattedStatus}</span>
                </div>
                {vm.version && (
                  <div className="topbar__chip">
                    <span className="topbar__chip-label">v{vm.version}</span>
                  </div>
                )}
              </>
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}