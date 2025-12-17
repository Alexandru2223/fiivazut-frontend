import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUserStore } from '../../state/user.store';
import LogoutButton from '../../LogoutButton';
import './Dashboard.css';

function BusinessDashboard() {
  const { appUser } = useUserStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header-bar">
        <div className="dashboard-header-content">
          <div className="dashboard-header-logo">FiiVazut</div>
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
              className="dashboard-nav-link active"
              onClick={() => setMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              to="/app/business/projects"
              className="dashboard-nav-link"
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
          <h1 className="dashboard-title">Bine ai venit, {appUser?.name || appUser?.email}!</h1>
          <p className="dashboard-subtitle">
            Gestionează proiectele tale video, brief-urile și colaborările cu videografii.
          </p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-content">
              <div className="stat-value">0</div>
              <div className="stat-label">Brief-uri active</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💼</div>
            <div className="stat-content">
              <div className="stat-value">0</div>
              <div className="stat-label">Proiecte active</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📥</div>
            <div className="stat-content">
              <div className="stat-value">0</div>
              <div className="stat-label">Oferte primite</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-value">0</div>
              <div className="stat-label">Proiecte finalizate</div>
            </div>
          </div>
        </div>

        <div className="dashboard-actions">
          <Link to="/app/business/post-brief" className="dashboard-action-button primary">
            <span className="action-icon">➕</span>
            <span>Postează un brief nou</span>
          </Link>
          <button className="dashboard-action-button secondary">
            <span className="action-icon">🔍</span>
            <span>Caută videografi</span>
          </button>
        </div>

        <div className="dashboard-sections">
          <section className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">Brief-uri recente</h2>
              <Link to="/app/business/briefs" className="section-link">
                Vezi toate →
              </Link>
            </div>
            <div className="section-content">
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <p className="empty-text">Nu ai brief-uri active momentan</p>
                <Link to="/app/business/post-brief" className="empty-action">Postează primul brief</Link>
              </div>
            </div>
          </section>

          <section className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">Proiecte active</h2>
              <Link to="/app/business/projects" className="section-link">
                Vezi toate →
              </Link>
            </div>
            <div className="section-content">
              <div className="empty-state">
                <div className="empty-icon">🎬</div>
                <p className="empty-text">Nu ai proiecte active momentan</p>
                <button className="empty-action">Explorează oferte</button>
              </div>
            </div>
          </section>

          <section className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">Oferte noi</h2>
              <Link to="/app/business/offers" className="section-link">
                Vezi toate →
              </Link>
            </div>
            <div className="section-content">
              <div className="empty-state">
                <div className="empty-icon">📨</div>
                <p className="empty-text">Nu ai oferte noi momentan</p>
                <p className="empty-subtext">Ofertele vor apărea aici după ce postezi brief-uri</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default BusinessDashboard;
