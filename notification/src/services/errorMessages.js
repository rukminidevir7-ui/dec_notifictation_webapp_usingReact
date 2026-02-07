/**
 * ERROR MESSAGES CLASSIFICATION
 * ==============================
 * 
 * This file defines all error messages used in the application
 * Organized by category for security best practices
 */

// ============================================
// 1. GENERAL AUTHENTICATION FAILURES
// ============================================
export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: 'Invalid username or password.',
  LOGIN_FAILED: 'Login failed. Please check your credentials and try again.',
  GENERIC_LOGIN_FAILURE: 'Login details are incorrect.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  UNAUTHORIZED: 'You are not authorized to access this resource.',
};

// ============================================
// 2. FIELD-SPECIFIC VALIDATION ERRORS
// ============================================
export const VALIDATION_ERRORS = {
  INVALID_EMAIL: 'Please enter a valid email address.',
  EMAIL_REQUIRED: 'Email cannot be empty.',
  PASSWORD_REQUIRED: 'Password cannot be empty.',
  OLD_PASSWORD_REQUIRED: 'Old password cannot be empty.',
  NEW_PASSWORD_REQUIRED: 'New password cannot be empty.',
  CONFIRM_PASSWORD_REQUIRED: 'Please confirm your password.',
  PASSWORDS_NOT_MATCH: 'Passwords do not match.',
  OTP_REQUIRED: 'Please enter the OTP.',
  INVALID_OTP_FORMAT: 'OTP must be a 6-digit number.',
  INVALID_OLD_PASSWORD: 'Old password is incorrect.',
};

// ============================================
// 3. SECURITY & ACCOUNT LOCKOUT ALERTS
// ============================================
export const SECURITY_ERRORS = {
  TOO_MANY_ATTEMPTS: 'Too many failed login attempts. Please try again in 15 minutes.',
  ACCOUNT_LOCKED: 'Your account has been locked. Please verify with OTP to unlock.',
  INVALID_LOGIN_ATTEMPT: 'Invalid login attempt.',
  ACCOUNT_DOES_NOT_EXIST: 'This account does not exist. Please check your email.',
  OTP_INVALID: 'Invalid or expired OTP.',
  OTP_EXPIRED: 'OTP has expired. Please request a new one.',
};

// ============================================
// 4. TECHNICAL & SYSTEM ERRORS
// ============================================
export const SYSTEM_ERRORS = {
  SYSTEM_UNAVAILABLE: 'The system is currently unavailable. Please try again in a few minutes.',
  INTERNAL_SERVER_ERROR: '500 Internal Server Error. Please contact support.',
  UNAUTHORIZED_ACCESS: '401 Unauthorized: Access Denied.',
  TOO_MANY_REQUESTS: '429 Too Many Requests. Please wait a moment and try again.',
  NETWORK_ERROR: 'A network error has occurred. Please check your internet connection.',
  CONNECTION_FAILED: 'Failed to connect to server. Check your internet connection.',
};

// ============================================
// 5. ACCOUNT STATUS & SESSION ERRORS
// ============================================
export const ACCOUNT_ERRORS = {
  EMAIL_NOT_VERIFIED: 'Your email is not verified. Please check your inbox.',
  LOGIN_REQUIRED: 'You must first log in before using the system.',
  PASSWORD_EXPIRED: 'Your password has expired. Please reset your password.',
  PASSWORD_EXPIRING_SOON: 'Your password is expiring soon. Please change it to continue.',
};

// ============================================
// 6. PASSWORD MANAGEMENT ERRORS
// ============================================
export const PASSWORD_ERRORS = {
  PASSWORD_CHANGED: 'Password changed successfully.',
  PASSWORD_RESET: 'Password reset successful. Please login with your new password.',
  PASSWORD_WEAK: 'Password must contain uppercase, lowercase, number, and special character.',
};

// ============================================
// 7. SUCCESS MESSAGES
// ============================================
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGOUT_SUCCESS: 'Logged out successfully.',
  PASSWORD_CHANGED: 'Password changed successfully.',
  PASSWORD_RESET: 'Password reset successful. Please login.',
  OTP_SENT: 'OTP has been sent to your email.',
  OTP_VERIFIED: 'OTP verified successfully.',
  ACCOUNT_UNLOCKED: 'Account unlocked successfully. Please login now.',
};

// ============================================
// ERROR HANDLER FUNCTION
// ============================================
export const getErrorMessage = (errorType, customMessage = null) => {
  // If backend provides custom message, use it with safety
  if (customMessage) {
    // Sanitize the message to remove sensitive info
    if (customMessage.includes('password') && customMessage.toLowerCase().includes('incorrect')) {
      return AUTH_ERRORS.INVALID_CREDENTIALS;
    }
    return customMessage;
  }

  // Return appropriate error message based on type
  return errorType || SYSTEM_ERRORS.NETWORK_ERROR;
};

// ============================================
// ERROR MAPPING FROM BACKEND
// ============================================
export const mapBackendError = (backendMessage) => {
  const message = (backendMessage || '').toLowerCase();

  // Account locked
  if (message.includes('account locked') || message.includes('otp required')) {
    return SECURITY_ERRORS.ACCOUNT_LOCKED;
  }

  // Invalid credentials
  if (message.includes('invalid credentials')) {
    return AUTH_ERRORS.INVALID_CREDENTIALS;
  }

  // OTP errors
  if (message.includes('otp') && message.includes('invalid')) {
    return SECURITY_ERRORS.OTP_INVALID;
  }

  if (message.includes('otp') && message.includes('expired')) {
    return SECURITY_ERRORS.OTP_EXPIRED;
  }

  // Password errors
  if (message.includes('password') && message.includes('incorrect')) {
    return AUTH_ERRORS.INVALID_CREDENTIALS;
  }

  if (message.includes('password') && message.includes('match')) {
    return VALIDATION_ERRORS.PASSWORDS_NOT_MATCH;
  }

  // User not found
  if (message.includes('user not found')) {
    return SECURITY_ERRORS.ACCOUNT_DOES_NOT_EXIST;
  }

  // Network error
  if (message.includes('network') || message.includes('connection')) {
    return SYSTEM_ERRORS.NETWORK_ERROR;
  }

  // Default
  return SYSTEM_ERRORS.NETWORK_ERROR;
};

// ============================================
// FRONTEND-ONLY ERRORS
// ============================================
export const FRONTEND_VALIDATION = {
  validateEmail: (email) => {
    if (!email) return VALIDATION_ERRORS.EMAIL_REQUIRED;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return VALIDATION_ERRORS.INVALID_EMAIL;
    return null;
  },

  validatePassword: (password) => {
    if (!password) return VALIDATION_ERRORS.PASSWORD_REQUIRED;
    // Password should be at least 8 chars with uppercase, lowercase, number, special char
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) return PASSWORD_ERRORS.PASSWORD_WEAK;
    return null;
  },

  validateOTP: (otp) => {
    if (!otp) return VALIDATION_ERRORS.OTP_REQUIRED;
    if (!/^\d{6}$/.test(otp)) return VALIDATION_ERRORS.INVALID_OTP_FORMAT;
    return null;
  },

  validatePasswordMatch: (newPassword, confirmPassword) => {
    if (newPassword !== confirmPassword) return VALIDATION_ERRORS.PASSWORDS_NOT_MATCH;
    return null;
  },
};

export default {
  AUTH_ERRORS,
  VALIDATION_ERRORS,
  SECURITY_ERRORS,
  SYSTEM_ERRORS,
  ACCOUNT_ERRORS,
  PASSWORD_ERRORS,
  SUCCESS_MESSAGES,
  mapBackendError,
  FRONTEND_VALIDATION,
};
