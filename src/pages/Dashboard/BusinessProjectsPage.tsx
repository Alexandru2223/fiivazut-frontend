import { useState } from 'react';
import { Link } from 'react-router-dom';
import LogoutButton from '../../LogoutButton';
import './Dashboard.css';

function BusinessProjectsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header-bar">
        <div className="dashboard-header-content">
          <Link to="/app/business" className="dashboard-header-logo">
            FiiVazut
          </Link>
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
          <nav className={`dashboard-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <Link
              to="/app/business"
              className="dashboard-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              to="/app/business/projects"
              className="dashboard-nav-link active"
              onClick={() => setMobileMenuOpen(false)}
            >
              Proiecte
            </Link>
            <Link
              to="/app/business/briefs"
              className="dashboard-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Brief-uri
            </Link>
            <Link
              to="/app/business/offers"
              className="dashboard-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Oferte
            </Link>
            <Link
              to="/app/business/profile"
              className="dashboard-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Profil
            </Link>
            <div className="mobile-nav-actions">
              <LogoutButton />
            </div>
          </nav>
          <div className="dashboard-header-actions">
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="dashboard-container">
        <div className="dashboard-welcome">
          <h1 className="dashboard-title">Proiectele tale video</h1>
          <p className="dashboard-subtitle">
            Monitorizează statusul proiectelor, livrabilele și colaborarea cu videografii.
          </p>
        </div>

        <section className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Proiecte active</h2>
            <div className="section-filters">
              <button className="filter-chip filter-chip-active">Active</button>
              <button className="filter-chip">În negociere</button>
              <button className="filter-chip">Finalizate</button>
              <button className="filter-chip">Toate</button>
            </div>
          </div>

          <div className="section-content">
            <div className="empty-state">
              <div className="empty-icon">🎬</div>
              <p className="empty-text">Nu ai proiecte active momentan.</p>
              <p className="empty-subtext">
                După ce accepți o ofertă pentru un brief, proiectul va apărea aici.
              </p>
              <Link to="/app/business/briefs" className="empty-action">
                Vezi brief-urile tale
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default BusinessProjectsPage;


