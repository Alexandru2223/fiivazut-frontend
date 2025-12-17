import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../state/user.store';
import LogoutButton from '../../LogoutButton';
import './Onboarding.css';

function BusinessOnboardingPage() {
  const navigate = useNavigate();
  const { appUser, setAppUser } = useUserStore();
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appUser) return;

    setIsSubmitting(true);

    // TODO: API call real pentru a salva profilul business
    // await api.post('/onboarding/business', { companyName, industry });

    // Simulare API call
    setTimeout(() => {
      // Setăm user-ul cu onboarding completat
      setAppUser({
        ...appUser,
        onboardingStatus: 'completed',
      });

      // Redirect la dashboard
      navigate('/app/business');
    }, 500);
  };

  return (
    <div className="onboarding-wrapper">
      <div className="onboarding-header-bar">
        <div className="onboarding-header-logo">FiiVazut</div>
        <LogoutButton />
      </div>
      <div className="onboarding-container">
        <div className="onboarding-header">
          <h1 className="onboarding-title">Completează profilul tău de business</h1>
          <p className="onboarding-subtitle">
            Adaugă informații despre business-ul tău pentru a primi recomandări relevante.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="form-group">
            <label htmlFor="companyName" className="form-label">
              Numele companiei
            </label>
            <input
              id="companyName"
              type="text"
              className="form-input"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
              placeholder="ex: TechStart SRL"
            />
          </div>

          <div className="form-group">
            <label htmlFor="industry" className="form-label">
              Industrie
            </label>
            <select
              id="industry"
              className="form-input"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              required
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

          <div className="onboarding-actions">
            <button
              type="submit"
              className="onboarding-button primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Se salvează...' : 'Finalizează profilul'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BusinessOnboardingPage;

