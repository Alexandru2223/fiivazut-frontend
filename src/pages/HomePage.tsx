import { useAuth0 } from '@auth0/auth0-react';
import { Link } from 'react-router-dom';
import LoginButton from '../LoginButton';
import LogoutButton from '../LogoutButton';
import Profile from '../Profile';
import './HomePage.css';

function HomePage() {
  const { isAuthenticated } = useAuth0();

  return (
    <div className="homepage-wrapper">
      <header className="homepage-header">
        <Link to="/" className="homepage-logo">FiiVazut</Link>

        <nav className="homepage-nav">
          <Link to="/cum-functioneaza" className="nav-link">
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

      <main className="homepage-main">
        <section className="hero-section">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-badge">Marketplace vertical pentru servicii video</div>
              <h1 className="hero-title">
                Conectează business-urile cu videografii potriviți, în câteva minute.
              </h1>
              <p className="hero-subtitle">
                O platformă B2B gândită special pentru producție video: brief-uri clare,
                oferte comparabile și colaborări predictibile, fără haosul unui marketplace
                generalist.
              </p>

              <div className="hero-actions">
                <div className="hero-primary-cta">
                  <LoginButton />
                </div>
                <Link to="/cum-functioneaza" className="secondary-cta">
                  Află cum funcționează
                </Link>
              </div>

              {isAuthenticated && (
                <div className="hero-profile-preview">
                  <span className="hero-profile-label">Conectat ca:</span>
                  <div className="hero-profile-card">
                    <Profile />
                  </div>
                </div>
              )}
            </div>

            <div className="hero-visual">
              <div className="hero-video-frame">
                <div className="hero-video-gradient" />
                <div className="hero-video-overlay">
                  <p className="hero-video-tagline">
                    De la brief la livrare, un singur loc pentru tot ce ține de video.
                  </p>
                  <div className="hero-metrics">
                    <div className="hero-metric">
                      <div className="hero-metric-value">2x</div>
                      <div className="hero-metric-label">mai rapid față de agenții clasice</div>
                    </div>
                    <div className="hero-metric">
                      <div className="hero-metric-value">100%</div>
                      <div className="hero-metric-label">focus pe proiecte video</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-tags">
                <span className="tag-pill">Reclame</span>
                <span className="tag-pill">Social media video</span>
                <span className="tag-pill">Evenimente</span>
                <span className="tag-pill">Brand video</span>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section">
          <h2 className="section-title">De ce FiiVazut?</h2>
          <p className="section-subtitle">
            Un marketplace vertical construit special pentru servicii video B2B
          </p>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🎯</div>
              <h3 className="feature-title">100% Focus pe video</h3>
              <p className="feature-text">
                Nu căutăm printre mii de servicii. Totul este gândit pentru producție video profesională.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Proces rapid</h3>
              <p className="feature-text">
                De la brief la începerea proiectului în câteva zile, nu săptămâni. Matching inteligent și oferte clare.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔍</div>
              <h3 className="feature-title">Matching relevant</h3>
              <p className="feature-text">
                Algoritmi care conectează business-uri cu videografii potriviți pe baza stilului, nișei și bugetului.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">Transparență totală</h3>
              <p className="feature-text">
                Oferte cu prețuri clare, timeline-uri realiste și portofolii verificate. Toate informațiile într-un singur loc.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Siguranță și încredere</h3>
              <p className="feature-text">
                Rating-uri B2B, istoric de proiecte și plăți securizate. Colaborezi cu parteneri verificați.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📈</div>
              <h3 className="feature-title">Scalabil pentru toți</h3>
              <p className="feature-text">
                Fie că ești startup sau corporație, platforma se adaptează la nevoile tale și crește odată cu tine.
              </p>
            </div>
          </div>
        </section>

        <section className="services-section">
          <h2 className="section-title">Tipuri de servicii video</h2>
          <p className="section-subtitle">
            Găsește sau oferă servicii video pentru orice nevoie de business
          </p>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">📺</div>
              <h3 className="service-title">Reclame video</h3>
              <p className="service-description">
                Spot-uri TV, video pentru YouTube, Facebook Ads și alte platforme de advertising
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">📱</div>
              <h3 className="service-title">Social media video</h3>
              <p className="service-description">
                Conținut pentru Instagram, TikTok, LinkedIn Stories și alte rețele sociale
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎬</div>
              <h3 className="service-title">Brand video</h3>
              <p className="service-description">
                Video-uri corporate, prezentări de brand, storytelling și conținut de brand awareness
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎉</div>
              <h3 className="service-title">Evenimente</h3>
              <p className="service-description">
                Acoperire video pentru conferințe, lansări de produse, evenimente corporative și private
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎓</div>
              <h3 className="service-title">Video educațional</h3>
              <p className="service-description">
                Tutoriale, cursuri online, video-uri de training și conținut educațional pentru echipe
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛍️</div>
              <h3 className="service-title">E-commerce video</h3>
              <p className="service-description">
                Video-uri de produs, unboxing, review-uri și conținut pentru site-uri de e-commerce
              </p>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-value">100%</div>
              <div className="stat-label">Focus pe servicii video</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">2x</div>
              <div className="stat-label">Mai rapid decât procesele tradiționale</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">B2B</div>
              <div className="stat-label">Specializat pentru colaborări business</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">24/7</div>
              <div className="stat-label">Platformă disponibilă oricând</div>
            </div>
          </div>
        </section>

        <section className="quick-steps-section">
          <h2 className="section-title">Începe în 3 pași simpli</h2>
          <div className="quick-steps-grid">
            <div className="quick-step">
              <div className="quick-step-number">1</div>
              <h3 className="quick-step-title">Creează contul</h3>
              <p className="quick-step-text">
                Înregistrează-te gratuit și alege rolul tău: business sau videograf
              </p>
            </div>
            <div className="quick-step">
              <div className="quick-step-number">2</div>
              <h3 className="quick-step-title">Completează profilul</h3>
              <p className="quick-step-text">
                Adaugă informații despre business-ul tău sau portofoliul tău de video
              </p>
            </div>
            <div className="quick-step">
              <div className="quick-step-number">3</div>
              <h3 className="quick-step-title">Începe să colaborezi</h3>
              <p className="quick-step-text">
                Postează brief-uri sau răspunde la cereri și construiește proiecte video de succes
              </p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-content">
            <h2 className="cta-title">Gata să începi?</h2>
            <p className="cta-subtitle">
              Alătură-te platformei FiiVazut și conectează-te cu partenerii potriviți pentru proiectele tale video.
            </p>
            <div className="cta-buttons">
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

export default HomePage;

