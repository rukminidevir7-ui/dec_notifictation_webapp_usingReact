/**
 * PASSWORD EXPIRY SERVICE
 * =======================
 * 
 * Handles password expiry notifications
 * Password expires every 2 months
 * User is notified 7 days before expiry
 * 
 * BACKEND RESPONSIBILITY:
 * - Calculate password_updated_at when user changes password
 * - Include password_expires_at in login response
 * - Include days_until_expiry in user data
 * 
 * FRONTEND RESPONSIBILITY:
 * - Display warning when password expiring soon
 * - Show countdown (days/hours remaining)
 * - Block login if password already expired
 * - Redirect to change password page
 */

export const PASSWORD_CONFIG = {
  EXPIRY_DAYS: 60, // Password expires every 60 days
  WARNING_DAYS: 7, // Show warning 7 days before expiry
  WARNING_HOURS: 24, // Show warning if less than 24 hours left
};

/**
 * Check if password is expiring soon
 * @param {number} daysUntilExpiry - Days until password expires (from backend)
 * @returns {object} { isExpiringSoon: boolean, days: number, hours: number, message: string }
 */
export const checkPasswordExpiry = (daysUntilExpiry) => {
  if (!daysUntilExpiry && daysUntilExpiry !== 0) {
    return {
      isExpiringSoon: false,
      isExpired: false,
      days: null,
      hours: null,
      message: null,
    };
  }

  const isExpired = daysUntilExpiry < 0;
  const isExpiringSoon = daysUntilExpiry <= PASSWORD_CONFIG.WARNING_DAYS && daysUntilExpiry > 0;

  return {
    isExpiringSoon,
    isExpired,
    days: Math.max(0, Math.floor(daysUntilExpiry)),
    hours: Math.max(0, Math.floor((daysUntilExpiry % 1) * 24)),
    message: isExpired 
      ? `Your password has expired. Please change it immediately.`
      : isExpiringSoon
      ? `⚠️ Your password expires in ${Math.ceil(daysUntilExpiry)} days. Please change it soon.`
      : null,
  };
};

/**
 * Get password expiry alert level
 * @param {number} daysUntilExpiry
 * @returns {string} 'critical', 'warning', 'info', or 'none'
 */
export const getExpiryAlertLevel = (daysUntilExpiry) => {
  if (daysUntilExpiry < 0) return 'critical'; // Expired
  if (daysUntilExpiry <= 1) return 'critical'; // Less than 1 day
  if (daysUntilExpiry <= 3) return 'warning'; // 3 days or less
  if (daysUntilExpiry <= PASSWORD_CONFIG.WARNING_DAYS) return 'info'; // 7 days
  return 'none';
};

/**
 * Format password expiry message for display
 * @param {number} daysUntilExpiry
 * @returns {string} Formatted message
 */
export const formatExpiryMessage = (daysUntilExpiry) => {
  if (daysUntilExpiry < 0) {
    return '🔴 CRITICAL: Your password has expired. Please change it immediately.';
  }

  if (daysUntilExpiry === 0) {
    return '🔴 Your password expires TODAY. Please change it immediately.';
  }

  if (daysUntilExpiry === 1) {
    return '🟠 Your password expires TOMORROW. Please change it soon.';
  }

  if (daysUntilExpiry <= 3) {
    return `🟠 Your password expires in ${daysUntilExpiry} days. Please change it soon.`;
  }

  if (daysUntilExpiry <= PASSWORD_CONFIG.WARNING_DAYS) {
    return `🟡 Your password expires in ${daysUntilExpiry} days. Consider changing it.`;
  }

  return null;
};

/**
 * Determine if user should be forced to change password
 * @param {number} daysUntilExpiry
 * @returns {boolean}
 */
export const shouldForcePasswordChange = (daysUntilExpiry) => {
  return daysUntilExpiry < 0; // Force change if already expired
};

/**
 * Calculate password expiry date
 * @param {string} passwordUpdatedAt - ISO string of when password was last changed
 * @returns {object} { expiryDate: Date, daysUntilExpiry: number }
 */
export const calculateExpiryDate = (passwordUpdatedAt) => {
  if (!passwordUpdatedAt) return { expiryDate: null, daysUntilExpiry: null };

  const updatedDate = new Date(passwordUpdatedAt);
  const expiryDate = new Date(updatedDate.getTime() + PASSWORD_CONFIG.EXPIRY_DAYS * 24 * 60 * 60 * 1000);
  
  const now = new Date();
  const diffTime = expiryDate - now;
  const daysUntilExpiry = diffTime / (1000 * 60 * 60 * 24);

  return {
    expiryDate,
    daysUntilExpiry: Number(daysUntilExpiry.toFixed(2)),
  };
};

export default {
  PASSWORD_CONFIG,
  checkPasswordExpiry,
  getExpiryAlertLevel,
  formatExpiryMessage,
  shouldForcePasswordChange,
  calculateExpiryDate,
};
