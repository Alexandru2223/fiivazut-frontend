import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LogoutButton from '../../LogoutButton';
import { closeMyBrief, getMyBriefById, type Brief } from '../../api/brief.api';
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

function BusinessBriefDetailPage() {
  const { briefId } = useParams<{ briefId: string }>();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [brief, setBrief] = useState<Brief | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!briefId) {
      setErrorMessage('ID-ul brief-ului nu este valid.');
      return;
    }

    let isMounted = true;

    const fetchBrief = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const data = await getMyBriefById(briefId);
        if (isMounted) {
          setBrief(data);
        }
      } catch (error) {
        console.error('Error loading brief:', error);
        if (!isMounted) return;

        const message =
          error instanceof Error && error.message
            ? error.message
            : 'Nu am putut încărca brief-ul. Te rugăm să încerci din nou.';
        setErrorMessage(message);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchBrief();

    return () => {
      isMounted = false;
    };
  }, [briefId]);

  const handleCloseBrief = async () => {
    if (!briefId || !brief || brief.status === 'CLOSED' || brief.status === 'CANCELLED') {
      return;
    }

    setActionError(null);
    setIsClosing(true);

    try {
      await closeMyBrief(briefId);
      // Actualizăm status-ul local după ce backend-ul a confirmat cu 201
      setBrief((prev) => (prev ? { ...prev, status: 'CLOSED' } : prev));
    } catch (error) {
      console.error('Error closing brief:', error);
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Nu am putut închide brief-ul. Te rugăm să încerci din nou.';
      setActionError(message);
    } finally {
      setIsClosing(false);
    }
  };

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
          <Link to="/app/business/briefs" className="back-link">
            ← Înapoi la lista de brief-uri
          </Link>
          <h1 className="dashboard-title">
            {brief ? brief.title : 'Detalii brief'}
          </h1>
          {brief && (
            <p className="dashboard-subtitle">
              {videoTypeLabels[brief.videoType] ?? brief.videoType} ·{' '}
              {budgetRangeLabels[brief.budgetRange] ?? brief.budgetRange}
            </p>
          )}
        </div>

        <section className="dashboard-section">
          <div className="section-content">
            {isLoading ? (
              <div className="empty-state">
                <div className="empty-icon">⏳</div>
                <p className="empty-text">Se încarcă detaliile brief-ului...</p>
              </div>
            ) : errorMessage ? (
              <div className="empty-state">
                <div className="empty-icon">⚠️</div>
                <p className="empty-text">Nu am putut încărca brief-ul.</p>
                <p className="empty-subtext">{errorMessage}</p>
              </div>
            ) : !brief ? (
              <div className="empty-state">
                <div className="empty-icon">❓</div>
                <p className="empty-text">Brief-ul nu a fost găsit.</p>
              </div>
            ) : (
              <div className="brief-card">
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
                    className={`status-pill ${brief.status.toLowerCase().replace('_', '-')}`}
                  >
                    {statusLabels[brief.status] ?? brief.status}
                  </span>
                </div>

                <div className="brief-description">
                  {brief.description}
                </div>

                {brief.deliverables && (
                  <div className="brief-deliverables">
                    <div className="brief-section-label">Livrabile așteptate</div>
                    <div>{brief.deliverables}</div>
                  </div>
                )}

                <div className="brief-footer-row">
                  <span>Termen: {formatDate(brief.deadline)}</span>
                  <span>Creat: {formatDate(brief.createdAt)}</span>
                </div>

                {actionError && (
                  <div className="brief-alert brief-alert-error" role="alert">
                    <div className="brief-alert-content">
                      <div className="brief-alert-title">Nu am putut închide brief-ul</div>
                      <div className="brief-alert-message">{actionError}</div>
                    </div>
                    <button
                      type="button"
                      className="brief-alert-close"
                      onClick={() => setActionError(null)}
                      aria-label="Închide mesajul de eroare"
                    >
                      ×
                    </button>
                  </div>
                )}

                {brief.status !== 'CLOSED' && brief.status !== 'CANCELLED' && (
                  <div className="brief-actions-row">
                    <Link
                      to={`/app/business/briefs/${brief.id}/edit`}
                      className="brief-edit-button"
                    >
                      Editează brief-ul
                    </Link>
                    <button
                      type="button"
                      className="brief-close-button"
                      onClick={handleCloseBrief}
                      disabled={isClosing}
                    >
                      {isClosing ? 'Se închide...' : 'Închide brief-ul'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default BusinessBriefDetailPage;


