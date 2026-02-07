import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { mapBackendError, FRONTEND_VALIDATION, AUTH_ERRORS } from '../services/errorMessages';
import '../styles/Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [accountLocked, setAccountLocked] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showOtpVerification, setShowOtpVerification] = useState(false);
  const [validationError, setValidationError] = useState('');
  const { login } = useAuth();

  const validateForm = () => {
    setValidationError('');
    
    // Validate email
    const emailError = FRONTEND_VALIDATION.validateEmail(email);
    if (emailError) {
      setValidationError(emailError);
      return false;
    }

    // Validate password
    if (!password) {
      setValidationError('Password cannot be empty.');
      return false;
    }

    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setValidationError('');

    // Frontend validation
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await authService.login(email, password);

      if (response.success) {
        setSuccess('✓ Login successful! Redirecting...');
        login({ 
          email, 
          role: response.role,
          daysUntilExpiry: response.daysUntilExpiry // Include password expiry info
        });
        setTimeout(() => window.location.href = '/dashboard', 1500);
      } else {
        // Map backend error to user-friendly message
        const errorMessage = mapBackendError(response.message);
        setError(errorMessage);
        setAttemptsLeft(response.attemptsLeft || 3);
        setAccountLocked(response.accountLocked || false);

        if (response.accountLocked && response.otpRequired) {
          setShowOtpVerification(true);
        }
      }
    } catch (err) {
      setError('Failed to connect to server. Check your internet connection.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (showForgotPassword) {
    return <ForgotPassword onBack={() => setShowForgotPassword(false)} />;
  }

  if (showOtpVerification && accountLocked) {
    return <VerifyOtp email={email} onBack={() => { setShowOtpVerification(false); setAccountLocked(false); }} />;
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>🔐 Login</h1>
        <p className="subtitle">Welcome back! Please login to continue</p>

        {validationError && (
          <div className="alert alert-warning">
            ⚠️ {validationError}
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            ⚠️ {error}
            {attemptsLeft > 0 && !accountLocked && (
              <p style={{ marginTop: '8px', fontSize: '14px' }}>Attempts left: {attemptsLeft}</p>
            )}
          </div>
        )}

        {success && <div className="alert alert-success">✓ {success}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading || accountLocked}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading || accountLocked}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading || accountLocked}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || accountLocked}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="auth-links">
          {accountLocked ? (
            <>
              <p>Account locked? Check your email for OTP</p>
              <button className="link-btn" onClick={() => setShowOtpVerification(true)}>
                Verify OTP
              </button>
            </>
          ) : (
            <button className="link-btn" onClick={() => setShowForgotPassword(true)}>
              Forgot Password?
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const ForgotPassword = ({ onBack }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await authService.forgotPassword(email);
      if (response.success) {
        setSuccess('✓ OTP sent to your email!');
        setOtpSent(true);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (otpSent) {
    return <ResetPassword email={email} onBack={onBack} />;
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>🔑 Forgot Password</h1>
        <p className="subtitle">Enter your email to reset password</p>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleForgotPassword}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Sending OTP...' : 'Send OTP'}
          </button>
        </form>

        <button className="link-btn" onClick={onBack}>
          ← Back to Login
        </button>
      </div>
    </div>
  );
};

const ResetPassword = ({ email, onBack }) => {
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await authService.resetPassword(email, otp, newPassword, confirmPassword);
      if (response.success) {
        setSuccess('✓ Password reset successful! Redirecting to login...');
        setTimeout(() => window.location.href = '/', 2000);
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
    <div className="auth-container">
      <div className="auth-card">
        <h1>🔐 Reset Password</h1>
        <p className="subtitle">Enter OTP and new password</p>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleResetPassword}>
          <div className="form-group">
            <label htmlFor="otp">OTP</label>
            <input
              id="otp"
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.slice(0, 6))}
              maxLength="6"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <div className="password-input">
              <input
                id="newPassword"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                disabled={loading}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type={showPassword ? 'text' : 'password'}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>

        <button className="link-btn" onClick={onBack}>
          ← Back
        </button>
      </div>
    </div>
  );
};

const VerifyOtp = ({ email, onBack }) => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await authService.verifyOtp(email, otp);
      if (response.success) {
        setSuccess('✓ Account unlocked! Please login again.');
        setTimeout(() => onBack(), 1500);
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
    <div className="auth-container">
      <div className="auth-card">
        <h1>🔓 Verify OTP</h1>
        <p className="subtitle">Enter OTP to unlock your account</p>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleVerifyOtp}>
          <div className="form-group">
            <label htmlFor="otp">OTP</label>
            <input
              id="otp"
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.slice(0, 6))}
              maxLength="6"
              required
              disabled={loading}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>

        <button className="link-btn" onClick={onBack}>
          ← Back to Login
        </button>
      </div>
    </div>
  );
};

export default Login;
