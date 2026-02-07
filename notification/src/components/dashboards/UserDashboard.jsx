import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import '../../styles/Dashboard.css';

const UserDashboard = () => {
  const { user } = useAuth();
  const [showChangePassword, setShowChangePassword] = useState(false);

  return (
    <div className="dashboard-grid">
      <div className="dashboard-card">
        <h2>👋 Welcome {user.email}</h2>
        <p>You are logged in as a USER</p>
      </div>

      <div className="dashboard-card">
        <h3>📋 Quick Actions</h3>
        <button 
          className="btn btn-secondary"
          onClick={() => setShowChangePassword(true)}
        >
          🔑 Change Password
        </button>
      </div>

      {showChangePassword && (
        <ChangePasswordModal 
          email={user.email} 
          onClose={() => setShowChangePassword(false)} 
        />
      )}

      <div className="dashboard-card">
        <h3>📊 Stats</h3>
        <p>Last Login: Today</p>
        <p>Account Status: Active ✓</p>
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

export default UserDashboard;
