import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LogoutButton from '../../LogoutButton';
import { getMyOffers } from '../../api/offer.api';
import type { OfferDTO, OfferStatusFilterDTO } from '../../types/api';
import './Dashboard.css';

const offerStatusFilterLabels: Record<OfferStatusFilterDTO, string> = {
  ALL: 'Toate',
  PENDING: 'Neprocesate',
  ACCEPTED: 'Acceptate',
  REJECTED: 'Respinse',
  WITHDRAWN: 'Retrase',
};

function BusinessOffersPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [offers, setOffers] = useState<OfferDTO[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<OfferStatusFilterDTO>('ALL');

  useEffect(() => {
    let isMounted = true;

    const fetchOffers = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const data = await getMyOffers(statusFilter);
        if (isMounted) {
          setOffers(data);
        }
      } catch (error) {
        console.error('Error loading offers:', error);
        if (!isMounted) return;

        const message =
          error instanceof Error && error.message
            ? error.message
            : 'Nu am putut încărca ofertele. Te rugăm să încerci din nou.';
        setErrorMessage(message);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchOffers();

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
              className="dashboard-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Brief-uri
            </Link>
            <Link
              to="/app/business/offers"
              className="dashboard-nav-link active"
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
          <h1 className="dashboard-title">Ofertele primite</h1>
          <p className="dashboard-subtitle">
            Vezi și gestionează ofertele primite de la videografi pentru brief-urile tale.
          </p>
        </div>

        <section className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Toate ofertele</h2>
            <div className="section-filters">
              {(['ALL', 'PENDING', 'ACCEPTED', 'REJECTED', 'WITHDRAWN'] as OfferStatusFilterDTO[]).map(
                (status) => (
                  <button
                    key={status}
                    type="button"
                    className={`filter-chip ${statusFilter === status ? 'filter-chip-active' : ''}`}
                    onClick={() => setStatusFilter(status)}
                  >
                    {offerStatusFilterLabels[status]}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="section-content">
            {isLoading ? (
              <div className="empty-state">
                <div className="empty-icon">⏳</div>
                <p className="empty-text">Se încarcă ofertele...</p>
              </div>
            ) : errorMessage ? (
              <div className="empty-state">
                <div className="empty-icon">⚠️</div>
                <p className="empty-text">Nu am putut încărca ofertele.</p>
                <p className="empty-subtext">{errorMessage}</p>
              </div>
            ) : offers.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📨</div>
                <p className="empty-text">Momentan nu ai oferte primite.</p>
                <p className="empty-subtext">
                  După ce postezi brief-uri, ofertele videografilor vor apărea aici pentru a le compara și accepta.
                </p>
                <Link to="/app/business/post-brief" className="empty-action">
                  Postează un brief nou
                </Link>
              </div>
            ) : (
              <div className="offers-list">
                {offers.map((offer) => (
                  <div key={offer.id} className="offer-card">
                    <div className="offer-header-row">
                      <div>
                        <div className="offer-amount">
                          {offer.amount.toLocaleString('ro-RO', {
                            style: 'currency',
                            currency: offer.currency || 'RON',
                            maximumFractionDigits: 0,
                          })}
                        </div>
                        <div className="offer-meta">
                          <span className="offer-meta-item">
                            Videograf: {offer.videographer.firstName || ''}{' '}
                            {offer.videographer.lastName || ''}
                          </span>
                          <span className="offer-meta-item">
                            Brief #{offer.briefId}
                          </span>
                          {offer.deliveryEstimateDays != null && (
                            <span className="offer-meta-item">
                              Livrare estimată: {offer.deliveryEstimateDays} zile
                            </span>
                          )}
                        </div>
                      </div>
                      <span className={`offer-status-pill ${offer.status.toLowerCase()}`}>
                        {offer.status === 'PENDING' && 'În așteptare'}
                        {offer.status === 'ACCEPTED' && 'Acceptată'}
                        {offer.status === 'REJECTED' && 'Respinsă'}
                        {offer.status === 'WITHDRAWN' && 'Retrasă'}
                      </span>
                    </div>
                    {offer.message && (
                      <div className="offer-message">
                        {offer.message}
                      </div>
                    )}
                    <div className="offer-footer-row">
                      <span>
                        Trimisă: {new Date(offer.createdAt).toLocaleString('ro-RO')}
                      </span>
                      <Link
                        to={`/app/business/briefs/${offer.briefId}`}
                        className="brief-detail-link"
                      >
                        Vezi brief-ul
                      </Link>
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

export default BusinessOffersPage;

