import { useState } from 'react';
import Sidebar from './Sidebar';

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="12" x2="21" y2="12"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  );
}

export default function DashboardLayout({ children, title, subtitle, headerActions }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="main-content">
        <header className="page-header">
          <div className="page-header-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <button
                className="mobile-menu-btn"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open menu"
              >
                <IconMenu />
              </button>
              <div>
                <h1 className="page-title">{title}</h1>
                {subtitle && <p className="page-subtitle">{subtitle}</p>}
              </div>
            </div>
            {headerActions && (
              <div className="header-actions">{headerActions}</div>
            )}
          </div>
        </header>
        <div className="page-body page-enter">
          {children}
        </div>
      </main>
    </div>
  );
}
