# Firebase Auth - Quick Reference Card

## 📍 File Locations

```
YOUR PROJECT FOLDER
│
├─ index.html ..................... Main login/dashboard page (UPDATED)
├─ firebase-auth.js ............... NEW authentication logic (NEW FILE)
├─ script.js ...................... Attendance tracking (unchanged)
├─ home.html ...................... Home page (unchanged)
├─ about.html ..................... About page (unchanged)
│
├─ FIREBASE_AUTH_GUIDE.md ......... Full detailed guide
├─ SETUP_CHECKLIST.md ............ Step-by-step testing guide
└─ THIS FILE ..................... Quick reference
```

---

## 🔑 Core Functions

### In `firebase-auth.js`:

```javascript
// Create new account
authManager.signupUser(email, password)

// Login to existing account
authManager.loginUser(email, password)

// Logout current user
authManager.logoutUser()

// Check if user already logged in (runs auto on page load)
authManager.checkUserLoggedIn()
```

### In `index.html`:

```javascript
// When user clicks Login button
login()

// When user clicks Sign Up button
signup()

// When user clicks Logout button
logout()

// Toggle between login/signup mode
toggleAuthMode()
```

---

## 🧪 Test Cases

### Test 1: Create Account
```
1. Click "Don't have an account? Sign up"
2. Email: newuser@test.com
3. Password: Test12345
4. Confirm: Test12345
5. Click "Sign Up"
→ Should see dashboard
```

### Test 2: Login
```
1. Click "Have an account? Login"
2. Email: newuser@test.com
3. Password: Test12345
4. Click "Login"
→ Should see dashboard
```

### Test 3: Logout
```
1. Scroll to bottom of dashboard
2. Click red "Logout" button
→ Should see login form
```

### Test 4: Persist Session
```
1. Login with email/password
2. Press F5 (refresh page)
→ Should still be logged in
```

### Test 5: Wrong Password
```
1. Email: newuser@test.com
2. Password: WrongPassword
3. Click "Login"
→ Should show error: "Password is incorrect"
```

### Test 6: No Account
```
1. Email: nobody@example.com
2. Password: Password123
3. Click "Login"
→ Should show error: "No account found with that email"
```

---

## 🛠️ Common Edits

### Change Login Button Text
**File:** `index.html`
```html
<!-- FIND: -->
<button onclick="login()" id="loginBtn">Login</button>

<!-- CHANGE TO: -->
<button onclick="login()" id="loginBtn">Sign In</button>
```

### Change Email Field Label
**File:** `index.html`
```html
<!-- FIND: -->
<label for="username">Email Address</label>

<!-- CHANGE TO: -->
<label for="username">Your Email</label>
```

### Change Error Message Style
**File:** `firebase-auth.js`
```javascript
/* FIND: */
function showAuthError(message) {
  alert("⚠️ " + message);
}

/* CHANGE TO: */
function showAuthError(message) {
  console.error(message);
  // Show red box instead of alert
}
```

### Add Password Requirements Text
**File:** `index.html` (inside login card)
```html
<div style="font-size:0.8em; color:#999; margin-top:8px;">
  Password must be at least 6 characters
</div>
```

---

## ❌ Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| "Firebase is not defined" | SDK not loaded | Check `<script type="module">` in index.html |
| "login is not a function" | firebase-auth.js not loaded | Add `<script src="firebase-auth.js"></script>` |
| "Email already has an account" | Email taken | Use different email |
| "Password is too weak" | Password < 6 chars | Use longer password |
| "No account found" | Email doesn't exist | Create account first (sign up) |
| "Password is incorrect" | Wrong password | Check password spelling |

---

## 📋 What Changed

### REMOVED (Old Mock System)
```javascript
// ❌ GONE - Hardcoded fake users
if (user === "Teacher" && pass === "Teacher123") { ... }

// ❌ GONE - Role dropdown
<select id="role">
  <option value="secretary">Secretary</option>
</select>
```

### ADDED (New Real System)
```javascript
// ✅ NEW - Real Firebase auth
await window.auth.signInWithEmailAndPassword(email, password);

// ✅ NEW - Signup toggle
<a href="javascript:toggleAuthMode()">Sign up</a>

// ✅ NEW - Confirm password field
<input id="confirmPassword" type="password" />
```

---

## 🔐 Security Details

| Feature | How It Works |
|---------|-------------|
| **Password Encryption** | Passwords hashed by Firebase before storage |
| **Session Persistence** | Browser remembers user after logout |
| **Rate Limiting** | Blocks account after 5 wrong passwords |
| **Email Verification** | (Optional) Can verify emails are real |
| **Password Reset** | (Optional) Users can reset forgotten passwords |

---

## 🌍 Firebase Console

Your Firebase project is already created at:
```
Project ID: attendancetracker-bd080
URL: https://console.firebase.google.com
```

In Firebase console you can:
- ✅ View all user accounts created
- ✅ See login history
- ✅ Reset user passwords (admin)
- ✅ Enable/disable accounts
- ✅ Set up email verification

---

## 📱 Device Support

**Works on:**
- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Tablet (iPad, Android tablet)
- ✅ Mobile (iPhone, Android phone)

**Why?** Firebase syncs across devices using cloud

---

## 🎯 User Journey

```
┌─────────────────────────────────────────┐
│  User visits website (index.html)       │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  First time?              Already user? │
│  ↓                        ↓             │
│  Click "Sign up"      Click "Login"   │
│  Enter email          Enter email      │
│  Enter password       Enter password   │
│  ↓                    ↓               │
│  CREATE ACCOUNT       CHECK PASSWORD  │
│  ↓                    ↓               │
│  LOGIN AUTO          LOGIN            │
│  ↓                    ↓               │
└──────────┬────────────┬────────────────┘
           │            │
           ├─── DASHBOARD ─┤
           │                │
           ├─ Create Class  │
           ├─ Attendance    │
           ├─ Reports       │
           │                │
           └──── LOGOUT ────┘
                   ↓
            BACK TO LOGIN
```

---

## 💾 Data Storage

### What Firebase Stores
- ✅ User email address
- ✅ Password (encrypted)
- ✅ User ID (unique identifier)
- ✅ Creation date
- ✅ Last login

### What YOU Store (in script.js)
- Attendance records
- Class information
- Student names

### What Gets Lost on Logout
- ❌ Session (user must login again)
- ✅ BUT: Attendance data stays (in localStorage or database)

---

## 🚀 Deploying to Live

When ready to go live:

1. **Firebase Hosting** (free, easiest)
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase deploy
   ```

2. **Netlify** (free, easiest)
   - Drag-drop folder to netlify.com
   - Gets live URL instantly

3. **GitHub Pages** (free)
   - Push to GitHub
   - Enable Pages in settings

---

## 📞 Need Help?

**Check these files in order:**
1. SETUP_CHECKLIST.md ← Start here (step-by-step)
2. FIREBASE_AUTH_GUIDE.md ← Details on each function
3. Browser Console (F12) ← See what's happening

**Common log messages:**
- `✓ Firebase initialized` = Good
- `✓ Signup successful!` = Good
- Red error = Problem (read carefully)

---

## 🎓 Learning Resources

**Firebase Official:**
- https://firebase.google.com/docs/auth

**Email/Password Auth:**
- https://firebase.google.com/docs/auth/web/password-auth

**JavaScript Promises/Async:**
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise

---

**Last Updated:** 2026-01-18
**System:** Firebase v10.7.1
**Status:** Ready for production ✓

```javascript
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

// SIGNUP
await createUserWithEmailAndPassword(auth, email, password);

// LOGIN
await signInWithEmailAndPassword(auth, email, password);

// LOGOUT
await signOut(auth);

// CHECK IF LOGGED IN
onAuthStateChanged(auth, (user) => {
  if (user) console.log("Logged in:", user.email);
});
```
