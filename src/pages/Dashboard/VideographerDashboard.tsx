import { useUserStore } from '../../state/user.store';
import './Dashboard.css';

function VideographerDashboard() {
  const { appUser } = useUserStore();

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard Videograf</h1>
          <p className="dashboard-subtitle">
            Bine ai venit, {appUser?.name || appUser?.email}! Aici vei putea gestiona ofertele, proiectele și portofoliul tău.
          </p>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-placeholder">
            <p>Dashboard-ul va fi disponibil în curând.</p>
            <p className="dashboard-placeholder-note">
              Aici vei putea vedea cereri, trimite oferte și gestiona proiectele tale active.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideographerDashboard;

