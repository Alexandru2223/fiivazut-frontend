import { Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import LoginButton from '../LoginButton';
import LogoutButton from '../LogoutButton';
import './ForWhoPage.css';

function ForWhoPage() {
  const { isAuthenticated } = useAuth0();

  return (
    <div className="forwho-page-wrapper">
      <header className="homepage-header">
        <Link to="/" className="homepage-logo">FiiVazut</Link>

        <nav className="homepage-nav">
          <Link to="/cum-functioneaza" className="nav-link">
            Cum funcționează
          </Link>
          <Link to="/pentru-cine" className="nav-link active">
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

      <main className="forwho-page-main">
        <div className="forwho-page-hero">
          <h1 className="forwho-page-title">Pentru cine este platforma</h1>
          <p className="forwho-page-subtitle">
            Două roluri, două experiențe dedicate, un singur marketplace vertical pentru servicii video
          </p>
        </div>

        <section className="forwho-roles-section">
          <div className="forwho-roles-grid">
            <div className="forwho-role-card business-role">
              <div className="forwho-role-header">
                <div className="forwho-role-icon">🏢</div>
                <div className="forwho-role-badge">Pentru business</div>
              </div>
              <h2 className="forwho-role-title">Business owners & echipe de marketing</h2>
              <p className="forwho-role-description">
                Ai nevoie de video pentru brand, campanii sau evenimente? Platforma te ajută să găsești
                videografii potriviți rapid, cu brief-uri clare și oferte comparabile.
              </p>

              <div className="forwho-role-features">
                <h3 className="forwho-features-title">Ce primești:</h3>
                <ul className="forwho-features-list">
                  <li>
                    <span className="feature-icon">✓</span>
                    <div>
                      <strong>Template-uri de brief</strong> pentru diferite tipuri de video (reclame, social media, evenimente)
                    </div>
                  </li>
                  <li>
                    <span className="feature-icon">✓</span>
                    <div>
                      <strong>Oferte comparabile</strong> pe criterii standardizate (preț, timeline, stil)
                    </div>
                  </li>
                  <li>
                    <span className="feature-icon">✓</span>
                    <div>
                      <strong>Portofolii relevante</strong> filtrate pe industria și stilul tău
                    </div>
                  </li>
                  <li>
                    <span className="feature-icon">✓</span>
                    <div>
                      <strong>Dashboard dedicat</strong> pentru gestionarea tuturor proiectelor video
                    </div>
                  </li>
                  <li>
                    <span className="feature-icon">✓</span>
                    <div>
                      <strong>Istoric și rating-uri</strong> pentru a alege parteneri de încredere
                    </div>
                  </li>
                </ul>
              </div>

              <div className="forwho-role-use-cases">
                <h3 className="forwho-use-cases-title">Perfect pentru:</h3>
                <div className="forwho-use-cases-tags">
                  <span className="use-case-tag">Agenții de marketing</span>
                  <span className="use-case-tag">E-commerce</span>
                  <span className="use-case-tag">Startup-uri</span>
                  <span className="use-case-tag">Corporatii</span>
                  <span className="use-case-tag">Event organizers</span>
                </div>
              </div>
            </div>

            <div className="forwho-role-card videographer-role">
              <div className="forwho-role-header">
                <div className="forwho-role-icon">🎥</div>
                <div className="forwho-role-badge">Pentru videografi</div>
              </div>
              <h2 className="forwho-role-title">Videografi & studiouri de producție</h2>
              <p className="forwho-role-description">
                Cauți proiecte video B2B relevante pentru stilul și nișa ta? Primești cereri filtrate,
                răspunzi cu oferte structurate și îți construiești un pipeline predictibil.
              </p>

              <div className="forwho-role-features">
                <h3 className="forwho-features-title">Ce primești:</h3>
                <ul className="forwho-features-list">
                  <li>
                    <span className="feature-icon">✓</span>
                    <div>
                      <strong>Cereri relevante</strong> filtrate pe nișa și stilul tău de producție
                    </div>
                  </li>
                  <li>
                    <span className="feature-icon">✓</span>
                    <div>
                      <strong>Brief-uri clare</strong> fără ping-pong inutil, cu toate detaliile necesare
                    </div>
                  </li>
                  <li>
                    <span className="feature-icon">✓</span>
                    <div>
                      <strong>Profile orientate pe nișe</strong> pentru a te face vizibil clienților potriviți
                    </div>
                  </li>
                  <li>
                    <span className="feature-icon">✓</span>
                    <div>
                      <strong>Istoric de proiecte</strong> și rating-uri B2B pentru a-ți construi reputația
                    </div>
                  </li>
                  <li>
                    <span className="feature-icon">✓</span>
                    <div>
                      <strong>Dashboard pentru oferte</strong> și gestionarea proiectelor active
                    </div>
                  </li>
                </ul>
              </div>

              <div className="forwho-role-use-cases">
                <h3 className="forwho-use-cases-title">Perfect pentru:</h3>
                <div className="forwho-use-cases-tags">
                  <span className="use-case-tag">Videografi independenți</span>
                  <span className="use-case-tag">Studiouri mici</span>
                  <span className="use-case-tag">Producători video</span>
                  <span className="use-case-tag">Editori video</span>
                  <span className="use-case-tag">Echipe de producție</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="forwho-cta-section">
          <div className="forwho-cta-content">
            <h2 className="forwho-cta-title">Identifică-te cu unul dintre roluri?</h2>
            <p className="forwho-cta-subtitle">
              Creează contul și începe să explorezi platforma în funcție de nevoile tale.
            </p>
            <div className="forwho-cta-buttons">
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

export default ForWhoPage;

