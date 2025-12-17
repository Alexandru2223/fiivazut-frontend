import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { BootstrapGate } from './auth/bootstrap/BootstrapGate';
import { RequireAuth } from './routing/guards/RequireAuth';
import { RequirePublic } from './routing/guards/RequirePublic';
import { RequireOnboardingComplete } from './routing/guards/RequireOnboardingComplete';
import HomePage from './pages/HomePage';
import HowItWorksPage from './pages/HowItWorksPage';
import ForWhoPage from './pages/ForWhoPage';
import BenefitsPage from './pages/BenefitsPage';
import RoleSelectionPage from './pages/Onboarding/RoleSelectionPage';
import BusinessOnboardingPage from './pages/Onboarding/BusinessOnboardingPage';
import VideographerOnboardingPage from './pages/Onboarding/VideographerOnboardingPage';
import BusinessDashboard from './pages/Dashboard/BusinessDashboard';
import BusinessProjectsPage from './pages/Dashboard/BusinessProjectsPage';
import BusinessBriefsPage from './pages/Dashboard/BusinessBriefsPage';
import BusinessBriefDetailPage from './pages/Dashboard/BusinessBriefDetailPage';
import BusinessEditBriefPage from './pages/Dashboard/BusinessEditBriefPage';
import BusinessOffersPage from './pages/Dashboard/BusinessOffersPage';
import VideographerDashboard from './pages/Dashboard/VideographerDashboard';
import PostBriefPage from './pages/Dashboard/PostBriefPage';
import ProfilePage from './pages/Dashboard/ProfilePage';
import './App.css';

function App() {
  const { isLoading, error } = useAuth0();

  if (isLoading) {
    return (
      <div className="app-shell">
        <div className="loading-state">
          <div className="loading-logo">FiiVazut</div>
          <div className="loading-orbit">
            <div className="loading-orbit-ring" />
            <div className="loading-orbit-ring loading-orbit-ring-inner" />
            <div className="loading-core" />
          </div>
          <div className="loading-text">Pregătim platforma...</div>
          <div className="loading-subtitle">
            Te conectăm cu videografii potriviți pentru proiectele tale video.
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-shell">
        <div className="error-state">
          <div className="error-title">Oops!</div>
          <div className="error-message">A apărut o eroare neașteptată</div>
          <div className="error-sub-message">{error.message}</div>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <BootstrapGate>
        <Routes>
          {/* Rute publice - doar pentru neautentificați */}
          <Route
            path="/"
            element={
              <RequirePublic>
                <HomePage />
              </RequirePublic>
            }
          />
          <Route
            path="/cum-functioneaza"
            element={
              <RequirePublic>
                <HowItWorksPage />
              </RequirePublic>
            }
          />
          <Route
            path="/pentru-cine"
            element={
              <RequirePublic>
                <ForWhoPage />
              </RequirePublic>
            }
          />
          <Route
            path="/beneficii"
            element={
              <RequirePublic>
                <BenefitsPage />
              </RequirePublic>
            }
          />

          {/* Rute de onboarding - doar pentru autentificați */}
          <Route
            path="/onboarding/role"
            element={
              <RequireAuth>
                <RoleSelectionPage />
              </RequireAuth>
            }
          />
          <Route
            path="/onboarding/business"
            element={
              <RequireAuth>
                <BusinessOnboardingPage />
              </RequireAuth>
            }
          />
          <Route
            path="/onboarding/videographer"
            element={
              <RequireAuth>
                <VideographerOnboardingPage />
              </RequireAuth>
            }
          />

          {/* Rute de dashboard - doar pentru autentificați cu profil complet */}
          <Route
            path="/app/business"
            element={
              <RequireAuth>
                <RequireOnboardingComplete>
                  <BusinessDashboard />
                </RequireOnboardingComplete>
              </RequireAuth>
            }
          />
          <Route
            path="/app/business/post-brief"
            element={
              <RequireAuth>
                <RequireOnboardingComplete>
                  <PostBriefPage />
                </RequireOnboardingComplete>
              </RequireAuth>
            }
          />
          <Route
            path="/app/business/projects"
            element={
              <RequireAuth>
                <RequireOnboardingComplete>
                  <BusinessProjectsPage />
                </RequireOnboardingComplete>
              </RequireAuth>
            }
          />
          <Route
            path="/app/business/briefs"
            element={
              <RequireAuth>
                <RequireOnboardingComplete>
                  <BusinessBriefsPage />
                </RequireOnboardingComplete>
              </RequireAuth>
            }
          />
          <Route
            path="/app/business/briefs/:briefId"
            element={
              <RequireAuth>
                <RequireOnboardingComplete>
                  <BusinessBriefDetailPage />
                </RequireOnboardingComplete>
              </RequireAuth>
            }
          />
          <Route
            path="/app/business/briefs/:briefId/edit"
            element={
              <RequireAuth>
                <RequireOnboardingComplete>
                  <BusinessEditBriefPage />
                </RequireOnboardingComplete>
              </RequireAuth>
            }
          />
          <Route
            path="/app/business/offers"
            element={
              <RequireAuth>
                <RequireOnboardingComplete>
                  <BusinessOffersPage />
                </RequireOnboardingComplete>
              </RequireAuth>
            }
          />
          <Route
            path="/app/business/profile"
            element={
              <RequireAuth>
                <RequireOnboardingComplete>
                  <ProfilePage />
                </RequireOnboardingComplete>
              </RequireAuth>
            }
          />
          <Route
            path="/app/videographer"
            element={
              <RequireAuth>
                <RequireOnboardingComplete>
                  <VideographerDashboard />
                </RequireOnboardingComplete>
              </RequireAuth>
            }
          />
        </Routes>
      </BootstrapGate>
    </BrowserRouter>
  );
}

export default App;
