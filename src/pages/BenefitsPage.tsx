import { Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import LoginButton from '../LoginButton';
import LogoutButton from '../LogoutButton';
import './BenefitsPage.css';

function BenefitsPage() {
  const { isAuthenticated } = useAuth0();

  return (
    <div className="benefits-page-wrapper">
      <header className="homepage-header">
        <Link to="/" className="homepage-logo">FiiVazut</Link>

        <nav className="homepage-nav">
          <Link to="/cum-functioneaza" className="nav-link">
            Cum funcționează
          </Link>
          <Link to="/pentru-cine" className="nav-link">
            Pentru cine e
          </Link>
          <Link to="/beneficii" className="nav-link active">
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

      <main className="benefits-page-main">
        <div className="benefits-page-hero">
          <h1 className="benefits-page-title">Beneficii și avantaje</h1>
          <p className="benefits-page-subtitle">
            De ce să alegi o platformă verticală pentru servicii video, în loc de un marketplace generalist
          </p>
        </div>

        <section className="benefits-main-section">
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🎯</div>
              <h2 className="benefit-title">Focus exclusiv pe video</h2>
              <p className="benefit-description">
                Nu căutăm printre mii de servicii generale. Platforma este construită special pentru
                producție video, cu template-uri, fluxuri și funcționalități dedicate.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">⚡</div>
              <h2 className="benefit-title">Proces rapid și standardizat</h2>
              <p className="benefit-description">
                Brief-uri clare, oferte comparabile și matching inteligent reduc timpul de la cerere
                la începerea proiectului cu până la 50% față de procesele tradiționale.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">🔍</div>
              <h2 className="benefit-title">Matching relevant</h2>
              <p className="benefit-description">
                Algoritmi care conectează business-uri cu videografii potriviți pe baza stilului,
                nișei, bugetului și preferințelor. Fără spam, doar cereri relevante.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">📊</div>
              <h2 className="benefit-title">Transparență totală</h2>
              <p className="benefit-description">
                Oferte cu prețuri clare, timeline-uri realiste și portofolii verificat. Toate informațiile
                necesare pentru o decizie informată, într-un singur loc.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">🛡️</div>
              <h2 className="benefit-title">Siguranță și încredere</h2>
              <p className="benefit-description">
                Rating-uri B2B, istoric de proiecte și plăți securizate. Colaborezi cu parteneri verificați,
                într-un mediu sigur și profesional.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">📈</div>
              <h2 className="benefit-title">Scalabil pentru toți</h2>
              <p className="benefit-description">
                Fie că ești un startup care are nevoie de primul video sau o corporație cu zeci de proiecte,
                platforma se adaptează la nevoile tale și crește odată cu tine.
              </p>
            </div>
          </div>
        </section>

        <section className="benefits-comparison-section">
          <h2 className="benefits-comparison-title">Platforma noastră vs. Marketplace-uri generale</h2>
          <div className="benefits-comparison-table">
            <div className="comparison-header">
              <div className="comparison-cell">Criteriu</div>
              <div className="comparison-cell">FiiVazut</div>
              <div className="comparison-cell">Marketplace-uri generale</div>
            </div>
            <div className="comparison-row">
              <div className="comparison-cell">Template-uri de brief</div>
              <div className="comparison-cell positive">✓ Specializate pe video</div>
              <div className="comparison-cell negative">✗ Generice sau inexistente</div>
            </div>
            <div className="comparison-row">
              <div className="comparison-cell">Matching relevanță</div>
              <div className="comparison-cell positive">✓ Algoritmi pe nișă video</div>
              <div className="comparison-cell negative">✗ Matching generalist</div>
            </div>
            <div className="comparison-row">
              <div className="comparison-cell">Oferte comparabile</div>
              <div className="comparison-cell positive">✓ Standardizate pentru video</div>
              <div className="comparison-cell negative">✗ Formate variate</div>
            </div>
            <div className="comparison-row">
              <div className="comparison-cell">Gestionare fișiere</div>
              <div className="comparison-cell positive">✓ Optimizat pentru video</div>
              <div className="comparison-cell negative">✗ Generic</div>
            </div>
            <div className="comparison-row">
              <div className="comparison-cell">Comunitate</div>
              <div className="comparison-cell positive">✓ Specializată B2B video</div>
              <div className="comparison-cell negative">✗ Amestec de servicii</div>
            </div>
          </div>
        </section>

        <section className="benefits-architecture-section">
          <div className="benefits-architecture-content">
            <h2 className="benefits-architecture-title">Arhitectură gândită pentru scalare</h2>
            <p className="benefits-architecture-description">
              Sub capotă, platforma este construită pe principii de arhitectură clară și separare a responsabilităților.
              Asta înseamnă pentru tine o experiență coerentă, rapidă și ușor de extins cu noi funcționalități.
            </p>
            <div className="benefits-architecture-features">
              <div className="architecture-feature">
                <strong>Routing role-based</strong> – fiecare rol are experiența sa dedicată
              </div>
              <div className="architecture-feature">
                <strong>Onboarding modular</strong> – pași clari și extensibili
              </div>
              <div className="architecture-feature">
                <strong>API layer separat</strong> – integrare ușoară cu sisteme externe
              </div>
              <div className="architecture-feature">
                <strong>State management clar</strong> – performanță și predictibilitate
              </div>
            </div>
          </div>
        </section>

        <section className="benefits-cta-section">
          <div className="benefits-cta-content">
            <h2 className="benefits-cta-title">Convinse de beneficii?</h2>
            <p className="benefits-cta-subtitle">
              Începe să explorezi platforma și descoperă cum poți conecta business-ul cu videografii potriviți.
            </p>
            <div className="benefits-cta-buttons">
              <LoginButton />
              <Link to="/cum-functioneaza" className="secondary-cta">
                Vezi cum funcționează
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

export default BenefitsPage;

