import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import LogoutButton from '../../LogoutButton';
import { getMyBriefById, updateMyBrief } from '../../api/brief.api';
import type { Brief } from '../../api/brief.api';
import './PostBriefPage.css';

const budgetRangeMap: Record<string, string> = {
  'under-1000': 'UNDER_1000',
  '1000-3000': 'R_1000_3000',
  '3000-5000': 'R_3000_5000',
  '5000-10000': 'R_5000_10000',
  '10000-20000': 'R_10000_20000',
  'over-20000': 'OVER_20000',
  discuss: 'DISCUSS',
};

const budgetRangeReverseMap: Record<string, string> = {
  UNDER_1000: 'under-1000',
  R_1000_3000: '1000-3000',
  R_3000_5000: '3000-5000',
  R_5000_10000: '5000-10000',
  R_10000_20000: '10000-20000',
  OVER_20000: 'over-20000',
  DISCUSS: 'discuss',
};

const videoTypeMap: Record<string, string> = {
  commercial: 'COMMERCIAL',
  corporate: 'CORPORATE',
  social: 'SOCIAL',
  events: 'EVENTS',
  product: 'PRODUCT',
  educational: 'EDUCATIONAL',
  other: 'OTHER',
};

const videoTypeReverseMap: Record<string, string> = {
  SOCIAL: 'social',
  COMMERCIAL: 'commercial',
  CORPORATE: 'corporate',
  EVENTS: 'events',
  PRODUCT: 'product',
  EDUCATIONAL: 'educational',
  OTHER: 'other',
};

function BusinessEditBriefPage() {
  const { briefId } = useParams<{ briefId: string }>();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: '',
    description: '',
    budget: '',
    deadline: '',
    location: '',
    deliverables: '',
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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
        const data: Brief = await getMyBriefById(briefId);
        if (!isMounted) return;

        setFormData({
          title: data.title ?? '',
          type: videoTypeReverseMap[data.videoType] ?? '',
          description: data.description ?? '',
          budget: budgetRangeReverseMap[data.budgetRange] ?? '',
          deadline: data.deadline ?? '',
          location: data.location ?? '',
          deliverables: data.deliverables ?? '',
        });
      } catch (error) {
        console.error('Error loading brief for edit:', error);
        if (!isMounted) return;

        const message =
          error instanceof Error && error.message
            ? error.message
            : 'Nu am putut încărca brief-ul pentru editare. Te rugăm să încerci din nou.';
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!briefId) return;

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      await updateMyBrief(briefId, {
        title: formData.title,
        videoType: videoTypeMap[formData.type] ?? 'OTHER',
        description: formData.description,
        budgetRange: budgetRangeMap[formData.budget] ?? 'DISCUSS',
        deadline: formData.deadline,
        location: formData.location || undefined,
        deliverables: formData.deliverables || undefined,
      });

      navigate(`/app/business/briefs/${briefId}`);
    } catch (error) {
      console.error('Error updating brief:', error);
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'A apărut o eroare la actualizarea brief-ului. Te rugăm să încerci din nou.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="post-brief-wrapper">
      <header className="dashboard-header-bar">
        <div className="dashboard-header-content">
          <Link to="/app/business" className="dashboard-header-logo">FiiVazut</Link>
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

      <div className="post-brief-container">
        <div className="post-brief-header">
          {errorMessage && (
            <div className="brief-alert brief-alert-error" role="alert">
              <div className="brief-alert-content">
                <div className="brief-alert-title">A apărut o problemă</div>
                <div className="brief-alert-message">{errorMessage}</div>
              </div>
              <button
                type="button"
                className="brief-alert-close"
                onClick={() => setErrorMessage(null)}
                aria-label="Închide mesajul de eroare"
              >
                ×
              </button>
            </div>
          )}
          <Link to="/app/business/briefs" className="back-link">
            ← Înapoi la lista de brief-uri
          </Link>
          <h1 className="post-brief-title">Editează brief-ul</h1>
          <p className="post-brief-subtitle">
            Actualizează detaliile proiectului tău video. Statusul brief-ului nu se modifică de aici.
          </p>
        </div>

        {isLoading ? (
          <div className="empty-state">
            <div className="empty-icon">⏳</div>
            <p className="empty-text">Se încarcă brief-ul pentru editare...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="post-brief-form">
            <div className="form-section">
              <h2 className="form-section-title">Informații generale</h2>

              <div className="form-group">
                <label htmlFor="title" className="form-label">
                  Titlul brief-ului <span className="required">*</span>
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  className="form-input"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="ex: Video promoțional pentru lansarea produsului X"
                />
              </div>

              <div className="form-group">
                <label htmlFor="type" className="form-label">
                  Tipul de video <span className="required">*</span>
                </label>
                <select
                  id="type"
                  name="type"
                  className="form-input"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selectează tipul de video</option>
                  <option value="commercial">Video comercial / Reclame</option>
                  <option value="corporate">Video corporate / Brand</option>
                  <option value="social">Social media video</option>
                  <option value="events">Acoperire eveniment</option>
                  <option value="product">Video de produs</option>
                  <option value="educational">Video educațional</option>
                  <option value="other">Altele</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="description" className="form-label">
                  Descrierea proiectului <span className="required">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  className="form-input form-textarea"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Descrie în detaliu ce ai nevoie: scopul video-ului, mesajul pe care vrei să îl transmiți, stilul dorit, durata aproximativă, etc."
                />
              </div>
            </div>

            <div className="form-section">
              <h2 className="form-section-title">Detalii proiect</h2>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="budget" className="form-label">
                    Buget estimat <span className="required">*</span>
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    className="form-input"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selectează bugetul</option>
                    <option value="under-1000">Sub 1.000 RON</option>
                    <option value="1000-3000">1.000 - 3.000 RON</option>
                    <option value="3000-5000">3.000 - 5.000 RON</option>
                    <option value="5000-10000">5.000 - 10.000 RON</option>
                    <option value="10000-20000">10.000 - 20.000 RON</option>
                    <option value="over-20000">Peste 20.000 RON</option>
                    <option value="discuss">De discutat</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="deadline" className="form-label">
                    Termen limită <span className="required">*</span>
                  </label>
                  <input
                    id="deadline"
                    name="deadline"
                    type="date"
                    className="form-input"
                    value={formData.deadline}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="location" className="form-label">
                  Locația filmării
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  className="form-input"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="ex: București, România sau Online"
                />
              </div>

              <div className="form-group">
                <label htmlFor="deliverables" className="form-label">
                  Livrabile așteptate
                </label>
                <textarea
                  id="deliverables"
                  name="deliverables"
                  className="form-input form-textarea"
                  value={formData.deliverables}
                  onChange={handleChange}
                  rows={4}
                  placeholder="ex: Video final în 4K, versiuni pentru Instagram și YouTube, versiune scurtă pentru TikTok, etc."
                />
              </div>
            </div>

            <div className="form-actions">
              <Link to={`/app/business/briefs/${briefId}`} className="form-button cancel">
                Anulează
              </Link>
              <button
                type="submit"
                className="form-button submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Se salvează...' : 'Salvează modificările'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default BusinessEditBriefPage;


