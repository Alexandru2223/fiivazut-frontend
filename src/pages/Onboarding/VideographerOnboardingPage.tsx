import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../state/user.store';
import LogoutButton from '../../LogoutButton';
import './Onboarding.css';

function VideographerOnboardingPage() {
  const navigate = useNavigate();
  const { appUser, setAppUser } = useUserStore();
  const [studioName, setStudioName] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appUser) return;

    setIsSubmitting(true);

    // TODO: API call real pentru a salva profilul videograf
    // await api.post('/onboarding/videographer', { studioName, specialization });

    // Simulare API call
    setTimeout(() => {
      // Setăm user-ul cu onboarding completat
      setAppUser({
        ...appUser,
        onboardingStatus: 'completed',
      });

      // Redirect la dashboard
      navigate('/app/videographer');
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
          <h1 className="onboarding-title">Completează profilul tău de videograf</h1>
          <p className="onboarding-subtitle">
            Adaugă informații despre serviciile tale pentru a primi cereri relevante.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="form-group">
            <label htmlFor="studioName" className="form-label">
              Numele studioului / Numele tău
            </label>
            <input
              id="studioName"
              type="text"
              className="form-input"
              value={studioName}
              onChange={(e) => setStudioName(e.target.value)}
              required
              placeholder="ex: VideoPro Studio"
            />
          </div>

          <div className="form-group">
            <label htmlFor="specialization" className="form-label">
              Specializare
            </label>
            <select
              id="specialization"
              className="form-input"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              required
            >
              <option value="">Selectează specializarea</option>
              <option value="commercial">Video comercial / Reclame</option>
              <option value="corporate">Video corporate / Brand</option>
              <option value="events">Evenimente</option>
              <option value="social">Social media video</option>
              <option value="documentary">Documentar</option>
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

export default VideographerOnboardingPage;

