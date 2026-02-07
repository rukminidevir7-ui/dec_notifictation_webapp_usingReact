# 🎯 Quick Reference Card

## 🚀 Start Here

```bash
cd c:\Users\ADMIN\Documents\react_wed_app\notification
npm install
npm run dev
```

Visit: `http://localhost:5173`

---

## 🔑 Test Credentials

| Field | Value |
|-------|-------|
| Email | rukku1304@gmail.com |
| Password | Rukmini0103@ |

**Note:** Email field is EMPTY - you must type it!

---

## 🎯 Key Features

### Login Page
✅ Empty email field (no default)
✅ Password show/hide toggle (👁️)
✅ Failed attempt counter
✅ Account lock after 3 failures
✅ OTP verification

### Password Management
✅ Show/hide on all password fields
✅ Forgot password flow
✅ Reset password with OTP
✅ Change password (logged in)

### Dashboards
✅ USER - Welcome screen
✅ HR - Employee management
✅ MANAGER - Team management
✅ ACCOUNTANT - Financial tracking

---

## 🔐 Change Password (Logged In)

```
1. Click "🔑 Change Password" on Dashboard
2. Modal opens with 3 fields:
   - Old Password (with 👁️)
   - New Password (with 👁️)
   - Confirm Password (with 👁️)
3. Enter credentials
4. Click "Change Password"
5. ✅ Success! Can login with new password
```

---

## 🎨 Password Toggle

```
Click 👁️ icon:
  Hidden: ●●●●●●●●●● 👁️‍🗨️
  → Visible: MyPassword123! 👁️
  → Hidden: ●●●●●●●●●● 👁️‍🗨️
```

---

## 📱 Endpoints (All Working)

| Method | URL | Purpose |
|--------|-----|---------|
| POST | /login | Login |
| POST | /verify-otp | Unlock account |
| POST | /forgot-password | Send OTP |
| POST | /reset-password | Reset password |
| POST | /change-password | Change password |

**Base URL:** `http://localhost:8005`

---

## 📚 Documentation

- **QUICK_START.md** - Fast setup
- **TEST_GUIDE.md** - Test scenarios
- **API_DOCUMENTATION.md** - API details
- **UI_VISUAL_GUIDE.md** - Design guide

---

## 🧪 Quick Tests

### Test 1: Login
```
Email: rukku1304@gmail.com
Password: Rukmini0103@
→ Redirects to Dashboard
```

### Test 2: Toggle Password
```
Click 👁️ icon → password visible
Click again → password hidden
```

### Test 3: Change Password
```
Dashboard → "Change Password"
Enter old/new passwords
Click "Change Password"
→ Success message
```

### Test 4: Wrong Password
```
Enter wrong password
→ Error: "Attempts left: X"
```

### Test 5: Forgot Password
```
Click "Forgot Password?"
Enter email
→ OTP sent to email
Enter OTP + new password
→ Success
```

---

## 🛠️ File Locations

| Component | File |
|-----------|------|
| Login | `src/components/Login.jsx` |
| Dashboard | `src/components/Dashboard.jsx` |
| User Dashboard | `src/components/dashboards/UserDashboard.jsx` |
| Auth API | `src/services/authService.js` |
| Auth Context | `src/context/AuthContext.jsx` |
| Auth Styles | `src/styles/Auth.css` |
| Dashboard Styles | `src/styles/Dashboard.css` |

---

## 🐛 DevTools Check

**F12 → Console:**
- Check for errors
- API responses logged

**F12 → Network:**
- Monitor API calls
- Check responses

**F12 → Storage:**
- LocalStorage → user data
- Session info stored

---

## ⚡ Common Tasks

### Change API URL
**File:** `src/services/authService.js`
```javascript
const API_BASE_URL = 'http://localhost:8005';
```

### Add New Dashboard
**File:** `src/components/dashboards/NewDashboard.jsx`
```javascript
const NewDashboard = () => {
  return <div>New Dashboard Content</div>;
};
export default NewDashboard;
```

### Update Colors
**File:** `src/styles/Auth.css` or `Dashboard.css`
```css
/* Find and update */
#667eea  /* Primary color */
#764ba2  /* Secondary color */
```

---

## 🎯 Error Messages

| Error | Cause | Fix |
|-------|-------|-----|
| "Invalid credentials" | Wrong email/password | Check spelling |
| "Attempts left: 0" | 3 failed attempts | Verify OTP to unlock |
| "Invalid or expired OTP" | Wrong/expired OTP | Request new OTP |
| "Network error" | Backend not running | Start backend on 8005 |
| "User not found" | Email doesn't exist | Check email spelling |

---

## 📊 Roles & Dashboards

| Role | Features |
|------|----------|
| **USER** | Welcome, Change password |
| **HR** | Employees, Leave, Recruitment |
| **MANAGER** | Team, Projects, Tasks |
| **ACCOUNTANT** | Revenue, Expenses, Invoices |

---

## 🔒 Security Features

✅ Password masking by default
✅ Show/hide toggle
✅ Input validation
✅ Protected routes
✅ Role-based access
✅ Secure logout
✅ Session persistence

---

## 🚀 Production Checklist

- [ ] Change API URL to production
- [ ] Remove DebugPanel
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Implement CSRF tokens
- [ ] Use secure cookies
- [ ] Test all flows
- [ ] Set up monitoring

---

## 📞 Need Help?

1. **Check Console** - F12 for errors
2. **Check Network** - See API responses
3. **Check Docs** - See documentation files
4. **Check Backend** - Verify running on 8005

---

## 📋 Project Files

```
notification/
├── src/
│   ├── components/           (React components)
│   ├── context/              (Auth state)
│   ├── services/             (API calls)
│   ├── styles/               (CSS)
│   ├── App.jsx               (Main app)
│   └── main.jsx              (Entry point)
├── QUICK_START.md            (Setup)
├── TEST_GUIDE.md             (Testing)
├── API_DOCUMENTATION.md      (APIs)
└── package.json              (Dependencies)
```

---

## 🎉 You're Ready!

Everything is set up and working. Just:

1. Run `npm install`
2. Run `npm run dev`
3. Open `http://localhost:5173`
4. Login with test credentials
5. Test all features

Enjoy! 🚀
