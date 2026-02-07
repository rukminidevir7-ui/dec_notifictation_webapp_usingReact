import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import '../../styles/Dashboard.css';

const ManagerDashboard = () => {
  const { user } = useAuth();
  const [showChangePassword, setShowChangePassword] = useState(false);

  return (
    <div className="dashboard-grid">
      <div className="dashboard-card card-primary">
        <h2>📈 Manager Dashboard</h2>
        <p>Manage your team and projects</p>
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
        <h3>👥 Team Members</h3>
        <p className="stat-number">15</p>
        <p>Under Your Supervision</p>
        <button className="btn btn-secondary">View Team</button>
      </div>

      <div className="dashboard-card">
        <h3>📋 Active Projects</h3>
        <p className="stat-number">6</p>
        <p>In Progress</p>
        <button className="btn btn-secondary">View Projects</button>
      </div>

      <div className="dashboard-card">
        <h3>✅ Tasks</h3>
        <p className="stat-number">42</p>
        <p>Total Tasks</p>
        <button className="btn btn-secondary">Manage Tasks</button>
      </div>

      <div className="dashboard-card">
        <h3>📊 Performance</h3>
        <p className="stat-number">92%</p>
        <p>Team Productivity</p>
        <button className="btn btn-secondary">Analyze</button>
      </div>

      <div className="dashboard-card">
        <h3>📅 Approvals</h3>
        <p className="stat-number">5</p>
        <p>Pending Approvals</p>
        <button className="btn btn-secondary">Review</button>
      </div>

      <div className="dashboard-card">
        <h3>💬 Announcements</h3>
        <p>Team Notifications</p>
        <button className="btn btn-secondary">Send</button>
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

export default ManagerDashboard;
