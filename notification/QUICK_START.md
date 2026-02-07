# Quick Start Guide - Frontend Setup

## 📋 Prerequisites
- Node.js v18+ installed
- Backend running on `http://localhost:8005`
- npm or yarn package manager

## 🚀 Quick Start (3 steps)

### Step 1: Install Dependencies
```bash
cd c:\Users\ADMIN\Documents\react_wed_app\notification
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to: `http://localhost:5173`

---

## ✅ Test the Application

### Login Page
- Email: `rukku1304@gmail.com`
- Password: `Rukmini0103@`
- Click **Login**

### Features to Test

1. **✓ Login Successfully**
   - Enter correct credentials
   - Should be redirected to Dashboard
   - Role displayed as "USER"

2. **✓ Failed Login Attempt**
   - Enter wrong password 3 times
   - Account should lock
   - OTP request appears
   - Check email for OTP

3. **✓ Account Unlock with OTP**
   - After account locked, click "Verify OTP"
   - Check email for OTP code
   - Enter OTP and email
   - Account should unlock

4. **✓ Forgot Password**
   - Click "Forgot Password?" on login page
   - Enter email
   - Check email for OTP
   - Enter OTP and new password
   - Password reset successful

5. **✓ Change Password (After Login)**
   - Login to dashboard
   - Click "🔑 Change Password"
   - Enter old password
   - Enter new password (twice)
   - Password changed

6. **✓ Role-Based Dashboards**
   - Different users see different dashboards
   - USER: Basic dashboard
   - HR: HR features
   - MANAGER: Team management
   - ACCOUNTANT: Financial tracking

7. **✓ Logout**
   - Click "Logout" button in header
   - Session cleared
   - Redirected to login page

---

## 🛠️ Development Tips

### Hot Module Replacement (HMR)
- Changes save automatically in browser
- No need to restart dev server

### Console Debugging
- Open DevTools: `F12`
- Check Console tab for errors
- Check Network tab for API calls

### LocalStorage Inspection
- DevTools → Application → LocalStorage
- Find `http://localhost:5173`
- Check stored user data

### React DevTools
- Install React DevTools extension
- Inspect component hierarchy
- Check props and state

---

## 📱 Responsive Testing

### Desktop
- Works on 1920x1080 and above

### Tablet
- Optimized for 768px - 1024px width

### Mobile
- Responsive design for 320px+ width
- Touch-friendly buttons and inputs

Test with DevTools Device Emulation (F12 → Toggle device toolbar)

---

## 🔄 Workflow

```
Login Page
    ↓
[Correct Credentials] → Dashboard (Role-based)
[Wrong Credentials] → Error Message
[Account Locked] → Verify OTP → Dashboard
[Forgot Password] → Reset Password → Login

Dashboard
    ↓
[Change Password] → Modal
[Logout] → Login Page
```

---

## 📊 File Structure Quick Reference

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app wrapper, routing logic |
| `src/components/Login.jsx` | All auth forms |
| `src/components/Dashboard.jsx` | Dashboard container |
| `src/components/dashboards/*.jsx` | Role-specific dashboards |
| `src/context/AuthContext.jsx` | Auth state management |
| `src/services/authService.js` | API integration |
| `src/styles/Auth.css` | Login page styling |
| `src/styles/Dashboard.css` | Dashboard styling |

---

## 🌐 API Integration

All API calls are in `src/services/authService.js`

Each function:
- Makes HTTP request to backend
- Returns JSON response
- Handles errors gracefully

Backend Base URL: `http://localhost:8005`

---

## 💾 Saving Your Progress

### Session Persistence
- User data saved in localStorage
- Session maintained on page refresh
- Logout clears session

### Database
- All permanent data stored in backend
- Frontend is stateless

---

## 🆘 Common Issues & Solutions

### Issue: Blank page or "Loading..."
**Solution**: 
- Wait 2-3 seconds for app to load
- Check browser console for errors
- Refresh page (F5)

### Issue: API calls failing
**Solution**:
- Verify backend is running: `http://localhost:8005`
- Check CORS headers in backend
- Look at Network tab in DevTools

### Issue: Styles not showing
**Solution**:
- Hard refresh: `Ctrl+Shift+R`
- Clear browser cache
- Restart dev server: `npm run dev`

### Issue: Can't login with test credentials
**Solution**:
- Check backend database has user data
- Verify backend API responses in Network tab
- Check console for errors

---

## 📞 Support Checklist

Before reporting issues, verify:
- [ ] Backend is running on port 8005
- [ ] npm dependencies installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] Using correct test credentials
- [ ] No console errors (F12)
- [ ] Network requests successful (DevTools Network tab)
- [ ] Database has test user data

---

## 🎉 You're All Set!

Your authentication system is ready to use. Enjoy! 🚀

Questions? Check:
1. FRONTEND_README.md (full documentation)
2. Browser console (F12)
3. Network tab (API responses)
4. Backend logs
