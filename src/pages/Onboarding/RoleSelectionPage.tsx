import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../state/user.store';
import LogoutButton from '../../LogoutButton';
import './Onboarding.css';

function RoleSelectionPage() {
  const navigate = useNavigate();
  const { setAppUser, authUser, appUser, isReady } = useUserStore();
  const [selectedRole, setSelectedRole] = useState<'business' | 'videographer' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dacă user-ul are deja onboarding completat (vine din /user/me),
  // nu îl mai lăsăm pe pagina de onboarding, îl trimitem direct în dashboard.
  useEffect(() => {
    if (!isReady || !appUser) return;

    if (appUser.onboardingStatus === 'completed') {
      if (appUser.role === 'business') {
        navigate('/app/business', { replace: true });
      } else if (appUser.role === 'videographer') {
        navigate('/app/videographer', { replace: true });
      }
    }
  }, [appUser, isReady, navigate]);

  const handleRoleSelect = (role: 'business' | 'videographer') => {
    setSelectedRole(role);
  };

  const handleContinue = async () => {
    if (!selectedRole || !authUser) return;

    setIsSubmitting(true);

    // TODO: Aici va fi API call real pentru a salva rolul
    // await api.post('/onboarding/role', { role: selectedRole });

    // Simulare API call
    setTimeout(() => {
      // Setăm user-ul cu rolul selectat
      // Pentru business, onboarding-ul este complet automat
      // Pentru videograf, trebuie să completeze profilul
      if (selectedRole === 'business') {
        setAppUser({
          id: authUser.id,
          email: authUser.email,
          role: selectedRole,
          onboardingStatus: 'completed',
          name: authUser.name,
        });
        // Redirect direct la dashboard
        navigate('/app/business');
      } else {
        setAppUser({
          id: authUser.id,
          email: authUser.email,
          role: selectedRole,
          onboardingStatus: 'in_progress',
          name: authUser.name,
        });
        // Redirect la onboarding pentru videograf
        navigate('/onboarding/videographer');
      }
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
          <h1 className="onboarding-title">Alege rolul tău</h1>
          <p className="onboarding-subtitle">
            Selectează tipul de cont pe care vrei să îl creezi. Această alegere nu poate fi schimbată ulterior.
          </p>
        </div>

        <div className="role-selection-grid">
          <div
            className={`role-selection-card ${selectedRole === 'business' ? 'selected' : ''}`}
            onClick={() => handleRoleSelect('business')}
          >
            <div className="role-icon">🏢</div>
            <div className="role-selection-content">
              <h2 className="role-selection-title">Business</h2>
              <p className="role-selection-description">
                Ești un business owner sau faci parte dintr-o echipă de marketing care are nevoie de servicii video.
              </p>
              <ul className="role-selection-features">
                <li>Postezi brief-uri</li>
                <li>Primești oferte</li>
                <li>Gestionăm colaborările</li>
              </ul>
            </div>
          </div>

          <div
            className={`role-selection-card ${selectedRole === 'videographer' ? 'selected' : ''}`}
            onClick={() => handleRoleSelect('videographer')}
          >
            <div className="role-icon">🎥</div>
            <div className="role-selection-content">
              <h2 className="role-selection-title">Videograf</h2>
              <p className="role-selection-description">
                Ești videograf sau faci parte dintr-un studiu de producție care oferă servicii video.
              </p>
              <ul className="role-selection-features">
                <li>Primești cereri relevante</li>
                <li>Trimiți oferte</li>
                <li>Pipeline de proiecte</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="onboarding-actions">
          <button
            className="onboarding-button primary"
            onClick={handleContinue}
            disabled={!selectedRole || isSubmitting}
          >
            {isSubmitting ? 'Se procesează...' : 'Continuă'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoleSelectionPage;

