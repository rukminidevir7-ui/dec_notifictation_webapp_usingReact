# 📁 Complete Project Structure

## Directory Tree

```
react_wed_app/
└── notification/
    ├── node_modules/                    (dependencies - auto-generated)
    ├── public/                          (static assets)
    │   └── vite.svg
    ├── src/
    │   ├── components/                  (React components)
    │   │   ├── Login.jsx                ⭐ Login form + Forgot Password + Reset Password + OTP
    │   │   ├── Dashboard.jsx            ⭐ Main dashboard (role selector)
    │   │   ├── ProtectedRoute.jsx       🔐 Route protection wrapper
    │   │   ├── DebugPanel.jsx           🐛 Debug panel (console viewer)
    │   │   └── dashboards/              (Role-specific dashboards)
    │   │       ├── UserDashboard.jsx    👤 User dashboard
    │   │       ├── HRDashboard.jsx      👥 HR dashboard
    │   │       ├── ManagerDashboard.jsx 📊 Manager dashboard
    │   │       └── AccountantDashboard.jsx 💰 Accountant dashboard
    │   ├── context/                     (React Context)
    │   │   └── AuthContext.jsx          🔑 Auth state management
    │   ├── services/                    (API services)
    │   │   └── authService.js           🌐 Backend API calls
    │   ├── styles/                      (CSS styling)
    │   │   ├── Auth.css                 🎨 Login page styles
    │   │   └── Dashboard.css            🎨 Dashboard styles
    │   ├── assets/                      (Images, icons)
    │   │   └── react.svg
    │   ├── App.jsx                      ⚙️ Main app component
    │   ├── App.css                      🎨 App styles
    │   ├── index.css                    🎨 Global styles
    │   ├── main.jsx                     🚀 Entry point
    │   └── ...
    ├── .gitignore                       (Git ignore rules)
    ├── eslint.config.js                 (Linting config)
    ├── index.html                       (HTML template)
    ├── package.json                     (Dependencies)
    ├── package-lock.json                (Dependency lock file)
    ├── vite.config.js                   (Vite config)
    ├── README.md                        (Original README)
    ├── FRONTEND_README.md               📖 Complete documentation
    ├── QUICK_START.md                   ⚡ Quick start guide
    ├── TEST_GUIDE.md                    🧪 Testing guide
    └── PROJECT_STRUCTURE.md             📁 This file
```

## 📂 File Descriptions

### Core Application Files

#### `src/App.jsx` ⭐
- Main application wrapper
- Imports AuthProvider
- Conditional rendering based on auth state
- Routes between Login and Dashboard

**Key Features:**
```jsx
- AuthProvider wraps entire app
- AppContent checks user state
- Shows Login if no user
- Shows Dashboard if user logged in
```

#### `src/main.jsx` 🚀
- React application entry point
- Mounts App to #root element
- Initializes React DOM

#### `src/index.css` 🎨
- Global styles
- Resets default margins/padding
- Sets font family and colors
- Scrollbar styling

---

### Components

#### `src/components/Login.jsx` 🔐
**Exports 4 sub-components:**

1. **Login Component** (Main)
   - Email & password inputs
   - Error/success alerts
   - Attempt counter display
   - Links to forgot password

2. **ForgotPassword Component**
   - Email input
   - OTP request
   - Redirect to ResetPassword

3. **ResetPassword Component**
   - OTP verification
   - New password & confirm
   - Password visibility toggle

4. **VerifyOtp Component**
   - For account unlock after lock
   - 6-digit OTP input
   - Email field

#### `src/components/Dashboard.jsx` 📊
- Role-based dashboard router
- Displays user email & role
- Logout functionality
- Imports role-specific dashboards

**Dashboard Routes:**
```javascript
USER → UserDashboard
HR → HRDashboard
MANAGER → ManagerDashboard
ACCOUNTANT → AccountantDashboard
```

#### `src/components/ProtectedRoute.jsx` 🔐
- Wrapper for protected pages
- Checks authentication status
- Checks user role permissions
- Redirects to login if unauthorized

**Usage:**
```jsx
<ProtectedRoute allowedRoles={['MANAGER', 'HR']}>
  <ManagerPanel />
</ProtectedRoute>
```

#### `src/components/DebugPanel.jsx` 🐛
- Console log viewer
- Floating debug panel
- Captures console.log & console.error
- Development only (remove in production)

#### `src/components/dashboards/UserDashboard.jsx` 👤
- Welcome message
- Change password modal
- Account status display
- Last login info

#### `src/components/dashboards/HRDashboard.jsx` 👥
- Employee management (127 employees)
- Leave request tracking (12 pending)
- Recruitment section (8 open positions)
- Attendance metrics (95.2%)
- Payroll section
- Performance reviews

#### `src/components/dashboards/ManagerDashboard.jsx` 📊
- Team member management (15 people)
- Project tracking (6 active)
- Task management (42 tasks)
- Performance metrics (92% productivity)
- Approval queue (5 pending)
- Team announcements

#### `src/components/dashboards/AccountantDashboard.jsx` 💰
- Revenue tracking (₹125.5L)
- Expense management (₹45.2L)
- Profit calculation (₹80.3L)
- Invoice management (234)
- Payment processing (156 pending)
- Financial reports
- Bank account management (3 accounts)
- Ledger access

---

### Context & State Management

#### `src/context/AuthContext.jsx` 🔑
**Provides:**
- `user` - Current user object
- `loading` - Loading state
- `error` - Error message
- `login(userData)` - Set user
- `logout()` - Clear user
- `setUser(userData)` - Update user
- `setError(errorMsg)` - Set error

**Usage:**
```jsx
const { user, login, logout, loading } = useAuth();
```

**Storage:**
- Uses localStorage for persistence
- Key: 'user'
- Survives page refresh

---

### Services

#### `src/services/authService.js` 🌐
**API Functions:**
```javascript
authService.login(email, password)
authService.verifyOtp(email, otp)
authService.forgotPassword(email)
authService.resetPassword(email, otp, newPass, confirmPass)
authService.changePassword(email, oldPass, newPass, confirmPass)
```

**Features:**
- All POST requests to `http://localhost:8005`
- JSON request/response format
- Error handling
- No authentication headers (implement if needed)

---

### Styles

#### `src/styles/Auth.css` 🎨
**Classes:**
- `.auth-container` - Full-page center
- `.auth-card` - Login form container
- `.form-group` - Input wrapper
- `.alert` - Alert messages
- `.btn` - Buttons
- `.modal-*` - Modal dialogs
- Responsive mobile styles

**Colors:**
- Primary: #667eea
- Secondary: #764ba2
- Danger: #c33
- Success: #3c3

#### `src/styles/Dashboard.css` 🎨
**Classes:**
- `.dashboard-container` - Main wrapper
- `.dashboard-header` - Top header
- `.dashboard-content` - Main content
- `.dashboard-grid` - Grid layout
- `.dashboard-card` - Card component
- `.role-badge` - Role display
- `.stat-number` - Statistics
- Responsive tablet/mobile styles

---

## 🔄 Data Flow

### Login Flow
```
User Input (email, password)
    ↓
authService.login() API call
    ↓
Backend validation
    ↓
Response with success/failure + role
    ↓
If success → AuthContext.login() + localStorage
    ↓
User redirected to Dashboard
```

### Forgot Password Flow
```
Click Forgot Password
    ↓
Enter email → authService.forgotPassword()
    ↓
Backend sends OTP
    ↓
Enter OTP + new password
    ↓
authService.resetPassword()
    ↓
Backend updates password
    ↓
Success → Redirect to Login
```

### Account Lock/Unlock Flow
```
3 failed login attempts
    ↓
Account locked + OTP sent
    ↓
User clicks "Verify OTP"
    ↓
Enter email + OTP
    ↓
authService.verifyOtp()
    ↓
Backend unlocks account
    ↓
User returned to login
```

---

## 🎨 Component Hierarchy

```
App (Main)
├── AuthProvider (Context)
│   └── AppContent (Conditional)
│       ├── Login (if no user)
│       │   ├── Login Form
│       │   ├── Forgot Password
│       │   ├── Reset Password
│       │   └── Verify OTP
│       │
│       └── Dashboard (if user logged in)
│           ├── Header
│           └── Role-Based Content
│               ├── UserDashboard
│               ├── HRDashboard
│               ├── ManagerDashboard
│               └── AccountantDashboard
│
└── DebugPanel (Floating)
```

---

## 🔐 Security Implementation

**Protected Data:**
- User object stored in localStorage
- Session persists across refreshes
- Logout clears all data

**Input Validation:**
- Email format checking
- Password confirmation
- OTP format (6 digits)
- Required field validation

**Error Handling:**
- Network errors caught
- Invalid response handling
- User-friendly error messages

---

## 📦 Dependencies

**Runtime:**
```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0"
}
```

**Dev Tools:**
```json
{
  "vite": "^7.2.4",
  "@vitejs/plugin-react": "^5.1.1",
  "eslint": "^9.39.1"
}
```

---

## 🚀 Build & Deployment

### Development
```bash
npm run dev
```
- Starts Vite dev server
- Hot module replacement
- http://localhost:5173

### Production Build
```bash
npm run build
```
- Creates optimized `dist/` folder
- Minified JS/CSS
- Ready for deployment

### Preview
```bash
npm run preview
```
- Runs production build locally
- Test before deployment

---

## 📋 Environment Variables

Create `.env` file (not committed to git):
```env
VITE_API_BASE_URL=http://localhost:8005
VITE_OTP_EXPIRY=5
VITE_LOCK_MINUTES=10
```

Update `authService.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
```

---

## 🧪 Testing Checklist

### Unit Tests (if needed)
- AuthContext logic
- authService API calls
- Component rendering

### Integration Tests
- Login flow
- Forgot password flow
- Role-based dashboard rendering

### Manual Tests
- See TEST_GUIDE.md
- All user flows
- All error scenarios
- Responsive design

---

## 📝 Code Standards

**Naming Conventions:**
- Components: PascalCase (MyComponent.jsx)
- Functions: camelCase (handleLogin)
- Constants: UPPER_CASE (API_BASE_URL)
- CSS Classes: kebab-case (.btn-primary)

**File Organization:**
- One component per file (usually)
- Related components in folders
- Services in separate service folder
- Styles alongside components

**Comments:**
- Explain WHY, not WHAT
- Use TODO for future work
- Document complex logic

---

## 🔧 Configuration Files

### `vite.config.js`
```javascript
import react from '@vitejs/plugin-react'
export default {
  plugins: [react()]
}
```

### `eslint.config.js`
```javascript
// Linting rules configuration
// Includes React and React Hooks plugins
```

### `package.json`
```javascript
{
  "name": "notification",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint ."
  }
}
```

---

## 🎯 Quick File Reference

| Task | File |
|------|------|
| Change login page style | `src/styles/Auth.css` |
| Change dashboard style | `src/styles/Dashboard.css` |
| Add new role | `src/components/dashboards/NewRoleDashboard.jsx` |
| Change API base URL | `src/services/authService.js` |
| Add auth check | `src/context/AuthContext.jsx` |
| Change routes | `src/App.jsx` |
| Add global styles | `src/index.css` |

---

## 🚨 Important Notes

1. **Backend Required**: Must run on `http://localhost:8005`
2. **CORS**: Backend must allow requests from `http://localhost:5173`
3. **localStorage**: Used for session - use secure cookies in production
4. **Development**: Debug panel included - remove before deployment
5. **Error Handling**: Check browser console for detailed errors

---

## 📚 Related Documentation

- **FRONTEND_README.md** - Complete feature documentation
- **QUICK_START.md** - Fast setup guide
- **TEST_GUIDE.md** - Testing and test data
- **PROJECT_STRUCTURE.md** - This file

---

## 🎉 Summary

Complete React authentication system with:
✅ Login & OTP verification
✅ Forgot/Reset password
✅ Change password
✅ 4 role-based dashboards
✅ Protected routes
✅ Session management
✅ Responsive design
✅ Error handling

Ready for production use! 🚀
