import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import '../../styles/Dashboard.css';

const AccountantDashboard = () => {
  const { user } = useAuth();
  const [showChangePassword, setShowChangePassword] = useState(false);

  return (
    <div className="dashboard-grid">
      <div className="dashboard-card card-primary">
        <h2>💰 Accountant Dashboard</h2>
        <p>Manage finances and accounts</p>
      </div>

      <div className="dashboard-card">
        <h3>🔑 Account Security</h3>
        <p>Manage your password</p>
        <button 
          className="btn btn-secondary"
          onClick={() => setShowChangePassword(true)}
        >
          🔐 Change Password
        </button>
      </div>

      {showChangePassword && (
        <ChangePasswordModal 
          email={user.email} 
          onClose={() => setShowChangePassword(false)} 
        />
      )}

      <div className="dashboard-card">
        <h3>💵 Revenue</h3>
        <p className="stat-number">₹125.5L</p>
        <p>Monthly Revenue</p>
        <button className="btn btn-secondary">View Details</button>
      </div>

      <div className="dashboard-card">
        <h3>💸 Expenses</h3>
        <p className="stat-number">₹45.2L</p>
        <p>Monthly Expenses</p>
        <button className="btn btn-secondary">Analyze</button>
      </div>

      <div className="dashboard-card">
        <h3>📈 Profit</h3>
        <p className="stat-number">₹80.3L</p>
        <p>Net Profit</p>
        <button className="btn btn-secondary">Report</button>
      </div>

      <div className="dashboard-card">
        <h3>📋 Invoices</h3>
        <p className="stat-number">234</p>
        <p>This Month</p>
        <button className="btn btn-secondary">Manage</button>
      </div>

      <div className="dashboard-card">
        <h3>💳 Payments</h3>
        <p className="stat-number">156</p>
        <p>Pending Payments</p>
        <button className="btn btn-secondary">Process</button>
      </div>

      <div className="dashboard-card">
        <h3>📊 Financial Reports</h3>
        <p>Generate Reports</p>
        <button className="btn btn-secondary">Create</button>
      </div>

      <div className="dashboard-card">
        <h3>🏦 Bank Accounts</h3>
        <p className="stat-number">3</p>
        <p>Active Accounts</p>
        <button className="btn btn-secondary">View</button>
      </div>

      <div className="dashboard-card">
        <h3>📝 Ledger</h3>
        <p>View Transactions</p>
        <button className="btn btn-secondary">Open</button>
      </div>
    </div>
  );
};

const ChangePasswordModal = ({ email, onClose }) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await authService.changePassword(
        email,
        oldPassword,
        newPassword,
        confirmPassword
      );

      if (response.success) {
        setSuccess('✓ Password changed successfully!');
        setTimeout(() => onClose(), 1500);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>🔐 Change Password</h2>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleChangePassword}>
          <div className="form-group">
            <label>Old Password</label>
            <div className="password-input">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter old password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group">
            <label>New Password</label>
            <div className="password-input">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <div className="password-input">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                style={{ right: '12px' }}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <div className="modal-buttons">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Changing...' : 'Change Password'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AccountantDashboard;
