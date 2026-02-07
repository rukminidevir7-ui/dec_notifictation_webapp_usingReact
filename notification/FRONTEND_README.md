# Authentication System - Frontend

Complete React authentication system with login, password management, and role-based dashboards.

## 🚀 Features

✅ **Login & OTP Verification**
- Email/password authentication
- Account lock after 3 failed attempts
- OTP-based account unlock
- Attempt tracking

✅ **Password Management**
- Forgot password with OTP verification
- Reset password via OTP
- Change password (for logged-in users)
- Password confirmation validation

✅ **Role-Based Dashboards**
- **USER**: Basic user dashboard with password change
- **HR**: Employee management, leave requests, recruitment, payroll
- **MANAGER**: Team management, projects, task tracking, performance
- **ACCOUNTANT**: Financial tracking, invoices, payments, ledger

✅ **Security Features**
- LocalStorage-based session management
- Protected routes
- Auto-logout capability
- Password visibility toggle
- Responsive design

## 📁 Project Structure

```
src/
├── components/
│   ├── Login.jsx                 # Login, Forgot Password, Reset Password, OTP components
│   ├── Dashboard.jsx             # Main dashboard (role selector)
│   ├── ProtectedRoute.jsx        # Route protection wrapper
│   └── dashboards/
│       ├── UserDashboard.jsx     # User role dashboard
│       ├── HRDashboard.jsx       # HR role dashboard
│       ├── ManagerDashboard.jsx  # Manager role dashboard
│       └── AccountantDashboard.jsx # Accountant role dashboard
├── context/
│   └── AuthContext.jsx           # Authentication state management
├── services/
│   └── authService.js            # API calls to backend
├── styles/
│   ├── Auth.css                  # Login & auth pages styling
│   └── Dashboard.css             # Dashboard styling
├── App.jsx                       # Main app wrapper
├── main.jsx                      # Entry point
└── index.css                     # Global styles
```

## 🔧 Setup Instructions

### 1. Install Dependencies

```bash
cd c:\Users\ADMIN\Documents\react_wed_app\notification
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The app will be available at: `http://localhost:5173`

### 3. Backend API Configuration

Ensure your backend is running on `http://localhost:8005`

Update the API URL if needed in `src/services/authService.js`:
```javascript
const API_BASE_URL = 'http://localhost:8005';
```

## 📋 API Endpoints Integration

### Login (`POST /login`)
```javascript
{
  "email": "user@example.com",
  "password": "password123"
}
// Returns: { success, role, accountLocked, otpRequired, attemptsLeft }
```

### Verify OTP (`POST /verify-otp`)
```javascript
{
  "email": "user@example.com",
  "otp": "123456"
}
// Returns: { success, message, accountLocked, attemptsLeft }
```

### Forgot Password (`POST /forgot-password`)
```javascript
{
  "email": "user@example.com"
}
// Returns: { success, message }
```

### Reset Password (`POST /reset-password`)
```javascript
{
  "email": "user@example.com",
  "otp": "123456",
  "newPassword": "newpass123",
  "confirmPassword": "newpass123"
}
// Returns: { success, message }
```

### Change Password (`POST /change-password`)
```javascript
{
  "email": "user@example.com",
  "oldPassword": "oldpass123",
  "newPassword": "newpass123",
  "confirmPassword": "newpass123"
}
// Returns: { success, message }
```

## 🧪 Test Credentials

| Email | Password | Role |
|-------|----------|------|
| rukku1304@gmail.com | Rukmini0103@ | USER |

## 🎯 User Flows

### 1. Normal Login
1. User enters email & password
2. Backend validates credentials
3. User redirected to dashboard
4. Session stored in localStorage

### 2. Forgot Password Flow
1. Click "Forgot Password?" on login page
2. Enter email address
3. OTP sent to email
4. Enter OTP and new password
5. Password reset successful

### 3. Account Unlock (After 3 Failed Attempts)
1. Account automatically locked
2. OTP sent to email
3. User clicks "Verify OTP"
4. Enters email and OTP
5. Account unlocked

### 4. Change Password
1. User logged in → Dashboard
2. Click "Change Password"
3. Enter old password
4. Enter new password (twice)
5. Password changed successfully

## 🎨 Styling & UI

- **Color Scheme**: Purple gradient (Primary: #667eea, Secondary: #764ba2)
- **Responsive**: Mobile, Tablet, Desktop
- **Components**: Cards, Forms, Buttons, Modals, Alerts
- **Animations**: Smooth transitions and fade effects

## 🔐 Security Best Practices

✅ Password fields use type="password"
✅ Password visibility toggle available
✅ Session stored in localStorage (use secure cookies in production)
✅ XSS protection with React's automatic escaping
✅ CSRF tokens can be added to API calls if needed
✅ Input validation on client side
✅ Error messages don't expose sensitive info

## ⚠️ Production Recommendations

1. **Switch to Secure Cookies**: Replace localStorage with httpOnly cookies
2. **Add CSRF Tokens**: Include CSRF protection in API calls
3. **Enable HTTPS**: Use SSL/TLS for all communications
4. **Add Rate Limiting**: Implement client-side rate limiting
5. **Input Validation**: Add more detailed validation
6. **Error Handling**: Log errors to monitoring service
7. **Session Timeout**: Auto-logout inactive users
8. **Refresh Tokens**: Implement token refresh mechanism

## 🚀 Build for Production

```bash
npm run build
npm run preview
```

## 📝 Environment Variables

Create `.env` file in project root:
```env
VITE_API_BASE_URL=http://localhost:8005
```

Update `src/services/authService.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
```

## 🐛 Troubleshooting

### CORS Issues
- Ensure backend has CORS headers enabled
- Add to backend: `Access-Control-Allow-Origin: http://localhost:5173`

### API Not Responding
- Check backend is running on port 8005
- Verify `authService.js` API_BASE_URL is correct

### Styles Not Applied
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server (npm run dev)

### Session Lost on Refresh
- Check localStorage in DevTools (F12 → Application → LocalStorage)
- Verify AuthContext is properly wrapping App component

## 📞 Support

For issues or questions, check:
1. Backend API responses
2. Browser console (F12)
3. Network tab in DevTools
4. Backend logs

## 📄 License

This is part of your internal authentication system.
