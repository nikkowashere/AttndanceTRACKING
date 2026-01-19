# 🔧 Firebase v9+ Troubleshooting Guide

## Common Errors & Fixes

### Error 1: "createUserWithEmailAndPassword is not a function"

**Cause:** Function not imported or not made global

**Fix - Check 1: Is it imported in index.html?**
```html
<script type="module">
  import { 
    createUserWithEmailAndPassword  // ✅ Must import this
  } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
```

**Fix - Check 2: Is it made global?**
```html
<script type="module">
  // ... imports ...
  
  window.createUserWithEmailAndPassword = createUserWithEmailAndPassword;  // ✅ Must do this
</script>
```

**Fix - Check 3: Are you calling it correctly?**
```javascript
// ❌ WRONG - calling on auth object
window.auth.createUserWithEmailAndPassword(email, password)

// ✅ CORRECT - passing auth as argument
window.createUserWithEmailAndPassword(window.auth, email, password)
```

---

### Error 2: "signInWithEmailAndPassword is not a function"

**Same cause & fix as Error 1**

Make sure in index.html:
```javascript
import { signInWithEmailAndPassword } from "...";  // ✅ Imported
window.signInWithEmailAndPassword = signInWithEmailAndPassword;  // ✅ Made global
```

And use correctly:
```javascript
// ✅ CORRECT
window.signInWithEmailAndPassword(window.auth, email, password)

// ❌ WRONG
window.auth.signInWithEmailAndPassword(email, password)
```

---

### Error 3: "signOut is not a function"

**Same pattern as above**

**index.html:**
```javascript
import { signOut } from "...";  // ✅ Import
window.signOut = signOut;       // ✅ Make global
```

**firebase-auth.js:**
```javascript
// ✅ CORRECT
await window.signOut(window.auth)

// ❌ WRONG
await window.auth.signOut()
```

---

### Error 4: "onAuthStateChanged is not a function"

**Same pattern**

**index.html:**
```javascript
import { onAuthStateChanged } from "...";  // ✅ Import
window.onAuthStateChanged = onAuthStateChanged;  // ✅ Make global
```

**firebase-auth.js:**
```javascript
// ✅ CORRECT
window.onAuthStateChanged(window.auth, function(user) {

// ❌ WRONG
window.auth.onAuthStateChanged(function(user) {
```

---

### Error 5: "auth is undefined"

**Cause:** Firebase not initialized properly

**Fix - Check 1: Is `<script type="module">` tag present?**
```html
<!-- ✅ Must have type="module" -->
<script type="module">
  import { initializeApp } from "...";
</script>

<!-- ❌ WRONG - missing type="module" -->
<script>
  import { initializeApp } from "...";  // This won't work
</script>
```

**Fix - Check 2: Is auth created and made global?**
```javascript
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ✅ MUST make it global
window.auth = auth;
```

**Fix - Check 3: Is the script loaded before firebase-auth.js?**

In index.html, order should be:
```html
<!-- 1st: Firebase initialization (module script) -->
<script type="module">
  // ... initialize Firebase ...
  window.auth = auth;
</script>

<!-- 2nd: Your auth logic -->
<script src="firebase-auth.js"></script>
```

---

### Error 6: "Firebase not initialized"

**Cause:** Firebase module script didn't run before other scripts

**Fix:** Make sure `<script type="module">` is BEFORE `<script src="firebase-auth.js">`

```html
<!-- ✅ CORRECT ORDER -->
<body>
  <!-- ... content ... -->
  
  <!-- 1st: Initialize Firebase -->
  <script type="module">
    // Firebase setup here
    window.auth = auth;
  </script>
  
  <!-- 2nd: Load your auth code -->
  <script src="firebase-auth.js"></script>
</body>

<!-- ❌ WRONG ORDER -->
<body>
  <!-- 1st: Load your code (but auth not ready!) -->
  <script src="firebase-auth.js"></script>
  
  <!-- 2nd: Initialize Firebase (too late!) -->
  <script type="module">
    window.auth = auth;
  </script>
</body>
```

---

### Error 7: "CORS error" or "Network error"

**Cause:** Using wrong Firebase SDK URL or network issue

**Fix - Check 1: Using correct version?**
```javascript
// ✅ CORRECT (v10.7.1)
https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js
https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js

// ✅ ALSO CORRECT (latest)
https://www.gstatic.com/firebasejs/latest/firebase-app.js
https://www.gstatic.com/firebasejs/latest/firebase-auth.js
```

**Fix - Check 2: Is internet working?**
- Firebase SDK is loaded from CDN
- No internet = can't load Firebase
- Check if you can access the URL directly

**Fix - Check 3: Open DevTools Network tab**
- F12 → Network tab
- Refresh page
- Look for requests to `gstatic.com`
- If red: Network error or blocked

---

### Error 8: "auth/invalid-api-key" or "Auth is not initialized"

**Cause:** Firebase config is wrong or not loading

**Fix - Check 1: Is config correct?**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyCXikqtp-iZt4asvm7mvn2JojTXDFI2nwk",  // ✅ Must have
  authDomain: "attendancetracker-bd080.firebaseapp.com",  // ✅ Must have
  projectId: "attendancetracker-bd080",  // ✅ Must have
  // ... rest of config
};
```

**Fix - Check 2: Is initializeApp called with correct config?**
```javascript
const app = initializeApp(firebaseConfig);  // ✅ Pass config here
```

---

## Debug Steps: Do These In Order

### Step 1: Open Browser Console
Press F12 → Console tab

### Step 2: Check What's Loaded
Type in console:
```javascript
window.auth
```

**Expected:** Shows auth object with email, uid, etc.
**If shows:** `undefined` → Auth not loaded, go to Step 3

### Step 3: Check if Functions Exist
```javascript
window.createUserWithEmailAndPassword
```

**Expected:** Shows function code
**If shows:** `undefined` → Function not made global in index.html

### Step 4: Check Firebase SDK Loaded
```javascript
window.firebase
```

**Expected:** Shows Firebase object or undefined (both OK with v9+)
**Issue:** Not critical for v9+

### Step 5: Test a Function
```javascript
// Test if signup works
window.createUserWithEmailAndPassword(
  window.auth,
  'test@example.com',
  'password123'
).then(() => console.log("Success!"))
  .catch(e => console.log("Error:", e.message))
```

**Expected:** Either success or specific error (e.g., "Email already in use")
**Issue:** If says "not a function", check Step 3

---

## Console Messages Reference

### ✅ Good Messages
```
✓ Firebase v9+ initialized correctly
✓ Signup successful! user@example.com
✓ Login successful! user@example.com
✓ Logout successful!
✓ User already logged in: user@example.com
```

### ⚠️ Warning Messages (OK)
```
Deprecation warning: ...
Recommend using ... instead of ...
```

### ❌ Error Messages (Fix These)
```
TypeError: ... is not a function
ReferenceError: auth is undefined
Error: Firebase not initialized
```

---

## File Checklist

Before testing, verify these files:

**index.html (bottom of file):**
- [ ] `<script type="module">` tag exists
- [ ] Imports `initializeApp`
- [ ] Imports `getAuth`
- [ ] Imports `createUserWithEmailAndPassword`
- [ ] Imports `signInWithEmailAndPassword`
- [ ] Imports `signOut`
- [ ] Imports `onAuthStateChanged`
- [ ] Calls `initializeApp(firebaseConfig)`
- [ ] Calls `getAuth(app)` and stores in `auth`
- [ ] Sets `window.auth = auth`
- [ ] Sets `window.createUserWithEmailAndPassword = ...`
- [ ] Sets `window.signInWithEmailAndPassword = ...`
- [ ] Sets `window.signOut = ...`
- [ ] Sets `window.onAuthStateChanged = ...`
- [ ] `<script src="firebase-auth.js"></script>` comes AFTER module script

**firebase-auth.js:**
- [ ] `authManager.signupUser` uses `window.createUserWithEmailAndPassword(window.auth, ...)`
- [ ] `authManager.loginUser` uses `window.signInWithEmailAndPassword(window.auth, ...)`
- [ ] `authManager.logoutUser` uses `window.signOut(window.auth)`
- [ ] `authManager.checkUserLoggedIn` uses `window.onAuthStateChanged(window.auth, ...)`

---

## Quick Test

1. Open index.html
2. Press F12 → Console
3. See message: "✓ Firebase v9+ initialized correctly"?
   - YES → Firebase loaded, go to step 4
   - NO → Fix Firebase initialization in index.html

4. Try to signup
5. Check console for errors
6. If error says "not a function" → One of the functions isn't imported/global

---

## Nuclear Option: Reset Everything

If nothing works, try fresh:

1. **Backup your index.html**
2. **Delete these lines from index.html (old module script if exists)**
3. **Copy-paste this EXACT code:**

```html
  <script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
  import { 
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
  } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyCXikqtp-iZt4asvm7mvn2JojTXDFI2nwk",
    authDomain: "attendancetracker-bd080.firebaseapp.com",
    projectId: "attendancetracker-bd080",
    storageBucket: "attendancetracker-bd080.firebasestorage.app",
    messagingSenderId: "781716887565",
    appId: "1:781716887565:web:2867432387f22185595d44",
    measurementId: "G-HTF7TJZWGF"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  
  window.auth = auth;
  window.createUserWithEmailAndPassword = createUserWithEmailAndPassword;
  window.signInWithEmailAndPassword = signInWithEmailAndPassword;
  window.signOut = signOut;
  window.onAuthStateChanged = onAuthStateChanged;
  
  console.log("✓ Firebase v9+ initialized correctly");
</script>

<script src="firebase-auth.js"></script>
```

4. Save and reload
5. Should see: "✓ Firebase v9+ initialized correctly"

---

**Still stuck? Check the console error message - it tells you exactly what's wrong!**
