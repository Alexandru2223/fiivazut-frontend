import { Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import LoginButton from '../LoginButton';
import LogoutButton from '../LogoutButton';
import './HowItWorksPage.css';

function HowItWorksPage() {
  const { isAuthenticated } = useAuth0();

  return (
    <div className="how-page-wrapper">
      <header className="homepage-header">
        <Link to="/" className="homepage-logo">FiiVazut</Link>

        <nav className="homepage-nav">
          <Link to="/cum-functioneaza" className="nav-link active">
            Cum funcționează
          </Link>
          <Link to="/pentru-cine" className="nav-link">
            Pentru cine e
          </Link>
          <Link to="/beneficii" className="nav-link">
            Beneficii
          </Link>
        </nav>

        <div className="homepage-auth">
          {isAuthenticated ? (
            <>
              <span className="nav-pill">Ești autentificat</span>
              <LogoutButton />
            </>
          ) : (
            <LoginButton />
          )}
        </div>
      </header>

      <main className="how-page-main">
        <div className="how-page-hero">
          <h1 className="how-page-title">Cum funcționează platforma</h1>
          <p className="how-page-subtitle">
            Un proces simplu, standardizat și gândit special pentru producție video B2B
          </p>
        </div>

        <section className="how-steps-section">
          <div className="how-steps-container">
            <div className="how-step-card">
              <div className="how-step-number">1</div>
              <div className="how-step-content">
                <h2 className="how-step-title">Autentificare & Onboarding</h2>
                <p className="how-step-description">
                  Te autentifici rapid și alegi rolul tău: <strong>business</strong> sau <strong>videograf</strong>.
                  Apoi completezi un profil minim care ne ajută să te conectăm cu partenerii potriviți.
                </p>
                <ul className="how-step-features">
                  <li>✓ Alegere rol unică (nu poți schimba ulterior)</li>
                  <li>✓ Profil structurat pe nișe și preferințe</li>
                  <li>✓ Verificare rapidă a identității</li>
                </ul>
              </div>
            </div>

            <div className="how-step-card">
              <div className="how-step-number">2</div>
              <div className="how-step-content">
                <h2 className="how-step-title">Brief-uri & Oferte Standardizate</h2>
                <p className="how-step-description">
                  Business-urile postează cereri structurate folosind template-uri specializate.
                  Videografii primesc notificări relevante și răspund cu oferte clare, comparabile.
                </p>
                <ul className="how-step-features">
                  <li>✓ Template-uri de brief pentru fiecare tip de video</li>
                  <li>✓ Oferte cu prețuri, timeline și portofoliu</li>
                  <li>✓ Comparație ușoară între propuneri</li>
                </ul>
              </div>
            </div>

            <div className="how-step-card">
              <div className="how-step-number">3</div>
              <div className="how-step-content">
                <h2 className="how-step-title">Colaborare & Livrare</h2>
                <p className="how-step-description">
                  Odată acceptată oferta, tot procesul de colaborare se desfășoară în platformă:
                  comunicare, schimb de fișiere, milestone-uri și plăți.
                </p>
                <ul className="how-step-features">
                  <li>✓ Chat integrat pentru comunicare</li>
                  <li>✓ Upload și gestionare fișiere video</li>
                  <li>✓ Tracking progres și milestone-uri</li>
                  <li>✓ Plăți securizate și automate</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="how-flow-section">
          <h2 className="how-section-title">Fluxul complet al unui proiect</h2>
          <div className="how-flow-diagram">
            <div className="flow-step">
              <div className="flow-icon">📋</div>
              <h3 className="flow-title">Brief</h3>
              <p className="flow-text">Business postează cererea</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="flow-icon">🎯</div>
              <h3 className="flow-title">Matching</h3>
              <p className="flow-text">Videografii relevanți primesc notificare</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="flow-icon">💼</div>
              <h3 className="flow-title">Oferte</h3>
              <p className="flow-text">Videografii trimit propuneri</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="flow-icon">✅</div>
              <h3 className="flow-title">Alegere</h3>
              <p className="flow-text">Business alege oferta potrivită</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="flow-icon">🎬</div>
              <h3 className="flow-title">Producție</h3>
              <p className="flow-text">Colaborare și livrare în platformă</p>
            </div>
          </div>
        </section>

        <section className="how-cta-section">
          <div className="how-cta-content">
            <h2 className="how-cta-title">Gata să începi?</h2>
            <p className="how-cta-subtitle">
              Creează contul tău și explorează platforma în câteva minute.
            </p>
            <div className="how-cta-buttons">
              <LoginButton />
              <Link to="/pentru-cine" className="secondary-cta">
                Vezi pentru cine e
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="homepage-footer">
        <span>© {new Date().getFullYear()} FiiVazut · Focus exclusiv pe servicii video.</span>
      </footer>
    </div>
  );
}

export default HowItWorksPage;

