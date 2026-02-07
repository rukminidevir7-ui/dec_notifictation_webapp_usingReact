import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { formatExpiryMessage, getExpiryAlertLevel } from '../services/passwordExpiryService';
import '../styles/Alerts.css';

/**
 * PASSWORD EXPIRY ALERT COMPONENT
 * Shows warning when password is expiring soon
 * 
 * BACKEND RESPONSIBILITY:
 * Include daysUntilExpiry in login response
 * 
 * FRONTEND RESPONSIBILITY:
 * Display countdown and warn user
 */
const PasswordExpiryAlert = ({ onChangePassword }) => {
  const { user, passwordExpiryInfo } = useAuth();
  const [isVisible, setIsVisible] = useState(true);

  if (!passwordExpiryInfo || !passwordExpiryInfo.message || !isVisible) {
    return null;
  }

  const alertLevel = getExpiryAlertLevel(passwordExpiryInfo.days);

  return (
    <div className={`password-expiry-alert alert-${alertLevel}`}>
      <div className="alert-content">
        <div className="alert-message">
          {formatExpiryMessage(passwordExpiryInfo.days)}
        </div>
        <div className="alert-countdown">
          {passwordExpiryInfo.days > 0 ? (
            <span>
              {passwordExpiryInfo.days}d {Math.floor(passwordExpiryInfo.hours)}h remaining
            </span>
          ) : (
            <span>Password expired</span>
          )}
        </div>
      </div>
      <div className="alert-actions">
        <button className="btn btn-alert" onClick={onChangePassword}>
          Change Password
        </button>
        {alertLevel !== 'critical' && (
          <button 
            className="btn btn-dismiss" 
            onClick={() => setIsVisible(false)}
          >
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
};

/**
 * GENERAL ERROR ALERT COMPONENT
 */
export const ErrorAlert = ({ message, onClose, type = 'error' }) => {
  if (!message) return null;

  return (
    <div className={`alert alert-${type}`}>
      <div className="alert-content">
        <span className="alert-icon">⚠️</span>
        <span className="alert-message">{message}</span>
      </div>
      {onClose && (
        <button className="alert-close" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
};

/**
 * SUCCESS ALERT COMPONENT
 */
export const SuccessAlert = ({ message, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!onClose) {
      const timer = setTimeout(() => setIsVisible(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [onClose]);

  if (!message || !isVisible) return null;

  return (
    <div className="alert alert-success">
      <div className="alert-content">
        <span className="alert-icon">✓</span>
        <span className="alert-message">{message}</span>
      </div>
      {onClose && (
        <button className="alert-close" onClick={() => { setIsVisible(false); onClose(); }}>
          ✕
        </button>
      )}
    </div>
  );
};

/**
 * WARNING ALERT COMPONENT
 */
export const WarningAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="alert alert-warning">
      <div className="alert-content">
        <span className="alert-icon">⚠️</span>
        <span className="alert-message">{message}</span>
      </div>
      {onClose && (
        <button className="alert-close" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
};

/**
 * INFO ALERT COMPONENT
 */
export const InfoAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="alert alert-info">
      <div className="alert-content">
        <span className="alert-icon">ℹ️</span>
        <span className="alert-message">{message}</span>
      </div>
      {onClose && (
        <button className="alert-close" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
};

export default PasswordExpiryAlert;
