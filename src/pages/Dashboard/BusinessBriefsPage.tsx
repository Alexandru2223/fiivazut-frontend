import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LogoutButton from '../../LogoutButton';
import { getMyBriefs, type Brief } from '../../api/brief.api';
import './Dashboard.css';

const budgetRangeLabels: Record<string, string> = {
  UNDER_1000: 'Sub 1.000 RON',
  R_1000_3000: '1.000 - 3.000 RON',
  R_3000_5000: '3.000 - 5.000 RON',
  R_5000_10000: '5.000 - 10.000 RON',
  R_10000_20000: '10.000 - 20.000 RON',
  OVER_20000: 'Peste 20.000 RON',
  DISCUSS: 'De discutat',
};

const videoTypeLabels: Record<string, string> = {
  SOCIAL: 'Social media video',
  COMMERCIAL: 'Video comercial / Reclame',
  CORPORATE: 'Video corporate / Brand',
  EVENTS: 'Acoperire eveniment',
  PRODUCT: 'Video de produs',
  EDUCATIONAL: 'Video educațional',
  OTHER: 'Alte tipuri de video',
};

const statusLabels: Record<string, string> = {
  DRAFT: 'Draft',
  OPEN: 'Deschis',
  IN_PROGRESS: 'În derulare',
  CLOSED: 'Închis',
  CANCELLED: 'Anulat',
};

function formatDate(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('ro-RO', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function BusinessBriefsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [briefs, setBriefs] = useState<Brief[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'OPEN' | 'IN_PROGRESS' | 'CLOSED'>('ALL');

  useEffect(() => {
    let isMounted = true;

    const fetchBriefs = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const data = await getMyBriefs(statusFilter);
        if (isMounted) {
          setBriefs(data);
        }
      } catch (error) {
        console.error('Error loading briefs:', error);
        if (!isMounted) return;

        const message =
          error instanceof Error && error.message
            ? error.message
            : 'Nu am putut încărca brief-urile. Te rugăm să încerci din nou.';
        setErrorMessage(message);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchBriefs();

    return () => {
      isMounted = false;
    };
  }, [statusFilter]);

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
              className="dashboard-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Proiecte
            </Link>
            <Link
              to="/app/business/briefs"
              className="dashboard-nav-link active"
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
          <h1 className="dashboard-title">Brief-urile tale</h1>
          <p className="dashboard-subtitle">
            Aici vezi toate brief-urile pe care le-ai postat și statusul lor în timp real.
          </p>
        </div>

        <div className="dashboard-actions">
          <Link to="/app/business/post-brief" className="dashboard-action-button primary">
            <span className="action-icon">➕</span>
            <span>Postează un brief nou</span>
          </Link>
          <button className="dashboard-action-button secondary">
            <span className="action-icon">⚙️</span>
            <span>Salvează ca draft</span>
          </button>
        </div>

        <section className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Toate brief-urile</h2>
            <div className="section-filters">
              <button
                type="button"
                className={`filter-chip ${statusFilter === 'ALL' ? 'filter-chip-active' : ''}`}
                onClick={() => setStatusFilter('ALL')}
              >
                Toate
              </button>
              <button
                type="button"
                className={`filter-chip ${statusFilter === 'OPEN' ? 'filter-chip-active' : ''}`}
                onClick={() => setStatusFilter('OPEN')}
              >
                Active
              </button>
              <button
                type="button"
                className={`filter-chip ${statusFilter === 'IN_PROGRESS' ? 'filter-chip-active' : ''}`}
                onClick={() => setStatusFilter('IN_PROGRESS')}
              >
                În evaluare
              </button>
              <button
                type="button"
                className={`filter-chip ${statusFilter === 'CLOSED' ? 'filter-chip-active' : ''}`}
                onClick={() => setStatusFilter('CLOSED')}
              >
                Închise
              </button>
            </div>
          </div>

          <div className="section-content">
            {isLoading ? (
              <div className="empty-state">
                <div className="empty-icon">⏳</div>
                <p className="empty-text">Se încarcă brief-urile tale...</p>
              </div>
            ) : errorMessage ? (
              <div className="empty-state">
                <div className="empty-icon">⚠️</div>
                <p className="empty-text">Nu am putut încărca brief-urile.</p>
                <p className="empty-subtext">{errorMessage}</p>
              </div>
            ) : briefs.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <p className="empty-text">Nu ai încă brief-uri postate.</p>
                <p className="empty-subtext">
                  Postează primul tău brief pentru a primi oferte de la videografi verificați.
                </p>
                <Link to="/app/business/post-brief" className="empty-action">
                  Postează un brief nou
                </Link>
              </div>
            ) : (
              <div className="briefs-list">
                {briefs.map((brief) => (
                  <div key={brief.id} className="brief-card">
                    <div className="brief-header-row">
                      <div>
                        <div className="brief-title">{brief.title}</div>
                        <div className="brief-meta">
                          <span className="brief-meta-item">
                            🎯 {videoTypeLabels[brief.videoType] ?? brief.videoType}
                          </span>
                          <span className="brief-meta-item">
                            💰 {budgetRangeLabels[brief.budgetRange] ?? brief.budgetRange}
                          </span>
                          {brief.location && (
                            <span className="brief-meta-item">📍 {brief.location}</span>
                          )}
                        </div>
                      </div>
                      <span
                        className={`status-pill ${brief.status
                          .toLowerCase()
                          .replace('_', '-')}`}
                      >
                        {statusLabels[brief.status] ?? brief.status}
                      </span>
                    </div>
                    <div className="brief-description">
                      {brief.description}
                    </div>
                    <div className="brief-footer-row">
                      <span>Termen: {formatDate(brief.deadline)}</span>
                      <span>
                        Creat: {formatDate(brief.createdAt)} ·{' '}
                        <Link
                          to={`/app/business/briefs/${brief.id}`}
                          className="brief-detail-link"
                        >
                          Vezi detalii
                        </Link>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default BusinessBriefsPage;