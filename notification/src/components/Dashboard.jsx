import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import PasswordExpiryAlert from './Alerts';
import UserDashboard from './dashboards/UserDashboard';
import HRDashboard from './dashboards/HRDashboard';
import ManagerDashboard from './dashboards/ManagerDashboard';
import AccountantDashboard from './dashboards/AccountantDashboard';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [showChangePassword, setShowChangePassword] = useState(false);

  if (!user) {
    return <div>Loading...</div>;
  }

  const renderDashboard = () => {
    switch (user.role) {
      case 'USER':
        return <UserDashboard showChangePassword={showChangePassword} onPasswordChange={() => setShowChangePassword(true)} />;
      case 'HR':
        return <HRDashboard />;
      case 'MANAGER':
        return <ManagerDashboard />;
      case 'ACCOUNTANT':
        return <AccountantDashboard />;
      default:
        return <UserDashboard />;
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>📊 Dashboard</h1>
          <p>Role: <span className="role-badge">{user.role}</span></p>
        </div>
        <div className="header-right">
          <p className="user-email">👤 {user.email}</p>
          <button className="btn btn-logout" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        {/* Password Expiry Alert */}
        <PasswordExpiryAlert onChangePassword={() => setShowChangePassword(true)} />

        {renderDashboard()}
      </main>
    </div>
  );
};

export default Dashboard;
