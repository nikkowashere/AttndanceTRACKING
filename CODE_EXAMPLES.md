# Firebase Auth - Code Examples & Snippets

Use this file to copy-paste code or understand exactly how things work.

---

## 🔐 Example 1: How Signup Works

### User Action
```
User clicks: "Don't have an account? Sign up"
           ↓
Form changes to signup mode
User fills in:
  - Email: john@example.com
  - Password: SecurePass123
  - Confirm: SecurePass123
User clicks: "Sign Up" button
```

### Code Flow

**Step 1: HTML (index.html)**
```html
<input id="username" type="email" />
<input id="password" type="password" />
<input id="confirmPassword" type="password" />
<button onclick="signup()">Sign Up</button>
```

**Step 2: Signup Function (index.html)**
```javascript
function signup() {
  // Get values from form
  const email = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  
  // Call Firebase auth function
  authManager.signupUser(email, password);
}
```

**Step 3: Firebase Auth (firebase-auth.js)**
```javascript
signupUser: async function(email, password) {
  try {
    showAuthLoading(true); // Show loading state
    
    // Create account in Firebase
    const userCredential = await window.auth.createUserWithEmailAndPassword(
      email, 
      password
    );
    
    showAuthLoading(false);
    showDashboard();  // Show success
    return userCredential.user;
    
  } catch (error) {
    // Handle errors
    showAuthLoading(false);
    
    if (error.code === 'auth/email-already-in-use') {
      showAuthError("Email already has an account.");
    } else if (error.code === 'auth/weak-password') {
      showAuthError("Password must be at least 6 characters.");
    }
  }
}
```

**Step 4: Firebase Servers**
```
Firebase receives: {email: "john@example.com", password: "SecurePass123"}
                        ↓
                  Encrypt password
                        ↓
                  Store in database
                        ↓
                  Return success
                        ↓
              User sees dashboard ✓
```

---

## 🔑 Example 2: How Login Works

### User Action
```
User enters:
  - Email: john@example.com
  - Password: SecurePass123
User clicks: "Login" button
```

### Code Flow

**In firebase-auth.js:**
```javascript
loginUser: async function(email, password) {
  try {
    showAuthLoading(true);
    
    // Sign in with Firebase
    const userCredential = await window.auth.signInWithEmailAndPassword(
      email, 
      password
    );
    
    showAuthLoading(false);
    showDashboard();
    return userCredential.user;
    
  } catch (error) {
    showAuthLoading(false);
    
    if (error.code === 'auth/user-not-found') {
      showAuthError("No account found with that email.");
    } else if (error.code === 'auth/wrong-password') {
      showAuthError("Password is incorrect.");
    }
  }
}
```

**What Firebase Does:**
```
1. Check: Does email exist?
   - NO → "user-not-found" error
   - YES → Continue

2. Check: Is password correct?
   - NO → "wrong-password" error
   - YES → Continue

3. Create secure session token
4. Return user data
5. Browser remembers user

Result: ✓ User logged in
```

---

## 🚪 Example 3: How Logout Works

### User Action
```
User clicks: "Logout" button
```

### Code Flow

**In firebase-auth.js:**
```javascript
logoutUser: async function() {
  try {
    showAuthLoading(true);
    
    // Sign out from Firebase
    await window.auth.signOut();
    
    showAuthLoading(false);
    showLoginForm();  // Back to login page
    return true;
    
  } catch (error) {
    showAuthLoading(false);
    showAuthError("Logout failed: " + error.message);
  }
}
```

**What Happens:**
```
Firebase removes session
    ↓
Browser forgets user
    ↓
User must login again
    ↓
Login form shows ✓
```

---

## 🔄 Example 4: How Session Persistence Works

### User Action
```
1. User logs in
2. User closes browser
3. User opens site again 6 hours later
```

### Code Flow

**When page loads:**
```javascript
authManager.checkUserLoggedIn()

// This function uses:
window.auth.onAuthStateChanged(function(user) {
  if (user) {
    // User still logged in!
    showDashboard(user);
  } else {
    // User logged out
    showLoginForm();
  }
});
```

**What Firebase Does:**
```
Browser loads page
    ↓
Firebase SDK loads
    ↓
Firebase checks: "Is there a valid session token?"
    ↓
YES → Load user data → Show dashboard
NO → Show login form
```

---

## ⚠️ Example 5: Error Handling

### Different Error Scenarios

**Signup Error: Email Already Used**
```javascript
// Firebase responds with:
error.code = "auth/email-already-in-use"

// Our code catches it:
if (error.code === 'auth/email-already-in-use') {
  showAuthError("Email already has an account. Try logging in instead.");
}

// User sees:
alert("⚠️ Email already has an account. Try logging in instead.");
```

**Login Error: Wrong Password**
```javascript
// Firebase responds with:
error.code = "auth/wrong-password"

// Our code catches it:
if (error.code === 'auth/wrong-password') {
  showAuthError("Password is incorrect. Please try again.");
}

// User sees:
alert("⚠️ Password is incorrect. Please try again.");
```

**Signup Error: Weak Password**
```javascript
// Firebase responds with:
error.code = "auth/weak-password"

// Our code catches it:
if (error.code === 'auth/weak-password') {
  showAuthError("Password is too weak. Use at least 6 characters.");
}

// User sees:
alert("⚠️ Password is too weak. Use at least 6 characters.");
```

---

## 🎨 Example 6: Showing Loading State

### Current Implementation (in firebase-auth.js)

**Simple Button Text Change:**
```javascript
function showAuthLoading(isLoading) {
  const button = document.getElementById("loginBtn");
  
  if (isLoading) {
    button.disabled = true;
    button.textContent = "Loading...";
  } else {
    button.disabled = false;
    button.textContent = "Login";
  }
}
```

### Alternative: Spinner

**If you want a spinning icon:**
```javascript
function showAuthLoading(isLoading) {
  const button = document.getElementById("loginBtn");
  
  if (isLoading) {
    button.disabled = true;
    button.innerHTML = "⏳ Loading...";
    button.style.opacity = "0.6";
  } else {
    button.disabled = false;
    button.innerHTML = "Login";
    button.style.opacity = "1";
  }
}
```

### Alternative: Progress Bar

**If you want a progress bar:**
```javascript
function showAuthLoading(isLoading) {
  const bar = document.getElementById("progressBar");
  
  if (isLoading) {
    bar.style.display = "block";
    bar.style.animation = "progress 2s infinite";
  } else {
    bar.style.display = "none";
  }
}
```

---

## 📝 Example 7: Custom Error Display

### Current (Alert Box)
```javascript
function showAuthError(message) {
  alert("⚠️ " + message);
}
```

### Alternative 1: Error Box Under Form
```javascript
function showAuthError(message) {
  const errorBox = document.getElementById("errorMessage");
  errorBox.textContent = message;
  errorBox.style.display = "block";
  errorBox.style.color = "red";
  errorBox.style.padding = "10px";
  errorBox.style.borderRadius = "5px";
  errorBox.style.backgroundColor = "#ffe6e6";
}
```

**HTML to add:**
```html
<div id="errorMessage" style="display:none; margin-top:10px;"></div>
```

### Alternative 2: Notification Toast
```javascript
function showAuthError(message) {
  const toast = document.createElement("div");
  toast.textContent = "⚠️ " + message;
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.backgroundColor = "#f44336";
  toast.style.color = "white";
  toast.style.padding = "15px";
  toast.style.borderRadius = "5px";
  toast.style.animation = "slideUp 0.3s ease";
  
  document.body.appendChild(toast);
  
  // Remove after 3 seconds
  setTimeout(() => toast.remove(), 3000);
}
```

### Alternative 3: Console Only (for debugging)
```javascript
function showAuthError(message) {
  console.error("🔴 AUTH ERROR:", message);
  // No user-visible alert - only devs see in console
}
```

---

## 🔧 Example 8: Customizing Form

### Current HTML
```html
<div class="field">
  <input id="username" type="email" />
  <label for="username">Email Address</label>
</div>
```

### Change 1: Different Label
```html
<!-- OLD -->
<label for="username">Email Address</label>

<!-- NEW -->
<label for="username">Your Email</label>
```

### Change 2: Add Placeholder
```html
<!-- OLD -->
<input id="username" type="email" />

<!-- NEW -->
<input id="username" type="email" placeholder="name@example.com" />
```

### Change 3: Make Required
```html
<!-- OLD -->
<input id="username" type="email" />

<!-- NEW -->
<input id="username" type="email" required />
```

### Change 4: Add Autocomplete
```html
<!-- OLD -->
<input id="username" type="email" />

<!-- NEW -->
<input id="username" type="email" autocomplete="email" />
```

---

## 💡 Example 9: Getting User Info After Login

### Get Current User's Email

**In firebase-auth.js:**
```javascript
function showDashboard(user) {
  const loginEl = document.getElementById("login");
  const dashboardEl = document.getElementById("dashboard");
  
  loginEl.classList.add("hidden");
  dashboardEl.classList.remove("hidden");
  
  // Get user email
  if (user) {
    const userEmail = user.email;
    console.log("Logged in as:", userEmail);
    
    // Show email in dashboard (optional):
    const userEmailDisplay = document.getElementById("userEmail");
    if (userEmailDisplay) {
      userEmailDisplay.textContent = userEmail;
    }
  }
}
```

**In index.html (inside dashboard):**
```html
<div>
  <p>Welcome, <span id="userEmail">User</span>!</p>
</div>
```

### Get User's Unique ID

```javascript
// Firebase gives each user a unique ID:
const userId = user.uid;

// You can use this to:
// - Store user data in database
// - Link attendance to user
// - Track which teacher created which class
```

---

## 🧪 Example 10: Testing Code in Console

Open F12 → Console tab and paste:

### Create Account
```javascript
authManager.signupUser("test@example.com", "Test12345")
```

### Login
```javascript
authManager.loginUser("test@example.com", "Test12345")
```

### Logout
```javascript
authManager.logoutUser()
```

### Get Current User
```javascript
window.auth.currentUser
// Shows: {email: "test@example.com", uid: "abc123..."}
```

### Check Auth State
```javascript
window.auth.onAuthStateChanged(user => {
  console.log(user ? "Logged in:" + user.email : "Not logged in");
})
```

---

## 📊 Example 11: Password Validation

### Current (Firebase Default)
```
Minimum: 6 characters
No other rules
```

### Add Custom Rules

**In firebase-auth.js:**
```javascript
function validatePassword(password) {
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain an uppercase letter";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain a lowercase letter";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain a number";
  }
  return null; // Valid
}

// Use in signup:
signupUser: async function(email, password) {
  const error = validatePassword(password);
  if (error) {
    showAuthError(error);
    return null;
  }
  // Continue with signup...
}
```

---

## 🔀 Example 12: Switching Between Login & Signup

### HTML (current implementation)
```html
<h2 id="loginHeading">
  <span class="login-icon">🔐</span> <span id="authTitle">Login</span>
</h2>

<button id="loginBtn" onclick="login()">Login</button>
<button id="signupBtn" onclick="signup()" style="display:none;">Sign Up</button>

<a href="javascript:toggleAuthMode()">Don't have an account? Sign up</a>
```

### JavaScript (current implementation)
```javascript
let isSignupMode = false;

function toggleAuthMode() {
  isSignupMode = !isSignupMode;
  
  const title = document.getElementById("authTitle");
  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  
  if (isSignupMode) {
    title.textContent = "Sign Up";
    loginBtn.style.display = "none";
    signupBtn.style.display = "inline-block";
  } else {
    title.textContent = "Login";
    loginBtn.style.display = "inline-block";
    signupBtn.style.display = "none";
  }
}
```

---

**These examples show you exactly how the code works!**
**Copy & paste to customize, or just read to understand.**
