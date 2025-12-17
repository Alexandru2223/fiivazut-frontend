import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUserStore } from '../../state/user.store';
import { useAuth0 } from '@auth0/auth0-react';
import LogoutButton from '../../LogoutButton';
import './ProfilePage.css';

function ProfilePage() {
  const { appUser } = useUserStore();
  const { user } = useAuth0();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    industry: '',
    phone: '',
    website: '',
    description: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    // TODO: API call real pentru a salva profilul
    // await api.put('/profile', formData);
    setIsEditing(false);
  };

  return (
    <div className="dashboard-wrapper">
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
              className="dashboard-nav-link active"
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

      <div className="profile-container">
        <div className="profile-header">
          <h1 className="profile-title">Profilul meu</h1>
          <p className="profile-subtitle">
            Gestionează informațiile despre business-ul tău și preferințele tale.
          </p>
        </div>

        <div className="profile-content">
          <div className="profile-section">
            <div className="profile-section-header">
              <h2 className="profile-section-title">Informații de autentificare</h2>
            </div>
            <div className="profile-info-grid">
              <div className="profile-info-item">
                <label className="profile-info-label">Email</label>
                <div className="profile-info-value">{user?.email || appUser?.email}</div>
              </div>
              <div className="profile-info-item">
                <label className="profile-info-label">Nume</label>
                <div className="profile-info-value">{user?.name || appUser?.name || 'Nu este setat'}</div>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <div className="profile-section-header">
              <h2 className="profile-section-title">Informații business</h2>
              {!isEditing && (
                <button className="profile-edit-button" onClick={() => setIsEditing(true)}>
                  Editează
                </button>
              )}
            </div>

            {isEditing ? (
              <form className="profile-form" onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
                <div className="profile-form-grid">
                  <div className="form-group">
                    <label htmlFor="companyName" className="form-label">
                      Numele companiei
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      className="form-input"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="ex: TechStart SRL"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="industry" className="form-label">
                      Industrie
                    </label>
                    <select
                      id="industry"
                      name="industry"
                      className="form-input"
                      value={formData.industry}
                      onChange={handleChange}
                    >
                      <option value="">Selectează industria</option>
                      <option value="tech">Tech & Software</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="marketing">Marketing & Advertising</option>
                      <option value="education">Educație</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="other">Altele</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                      Telefon
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="ex: +40 123 456 789"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="website" className="form-label">
                      Website
                    </label>
                    <input
                      id="website"
                      name="website"
                      type="url"
                      className="form-input"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="ex: https://example.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="description" className="form-label">
                    Despre business
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    className="form-input form-textarea"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Descrie business-ul tău în câteva cuvinte..."
                  />
                </div>

                <div className="profile-form-actions">
                  <button
                    type="button"
                    className="profile-button cancel"
                    onClick={() => setIsEditing(false)}
                  >
                    Anulează
                  </button>
                  <button
                    type="submit"
                    className="profile-button save"
                  >
                    Salvează modificările
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-info-grid">
                <div className="profile-info-item">
                  <label className="profile-info-label">Numele companiei</label>
                  <div className="profile-info-value">
                    {formData.companyName || 'Nu este setat'}
                  </div>
                </div>
                <div className="profile-info-item">
                  <label className="profile-info-label">Industrie</label>
                  <div className="profile-info-value">
                    {formData.industry || 'Nu este setat'}
                  </div>
                </div>
                <div className="profile-info-item">
                  <label className="profile-info-label">Telefon</label>
                  <div className="profile-info-value">
                    {formData.phone || 'Nu este setat'}
                  </div>
                </div>
                <div className="profile-info-item">
                  <label className="profile-info-label">Website</label>
                  <div className="profile-info-value">
                    {formData.website ? (
                      <a href={formData.website} target="_blank" rel="noopener noreferrer" className="profile-link">
                        {formData.website}
                      </a>
                    ) : (
                      'Nu este setat'
                    )}
                  </div>
                </div>
                <div className="profile-info-item full-width">
                  <label className="profile-info-label">Despre business</label>
                  <div className="profile-info-value">
                    {formData.description || 'Nu este setat'}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;

