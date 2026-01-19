# 📋 SIMPLE CODE EXAMPLES - Copy & Paste Ready

## 1️⃣ BASIC: Show/Hide After Login

### The HTML (Keep This)
```html
<!-- LOGIN SECTION -->
<div id="login">
  <h2>Login</h2>
  <input id="username" type="email" placeholder="Email">
  <input id="password" type="password" placeholder="Password">
  <button onclick="login()">Login</button>
</div>

<!-- DASHBOARD SECTION -->
<div id="dashboard" class="hidden">
  <h2>Welcome to Dashboard</h2>
  <p>You are logged in!</p>
  <button onclick="logout()">Logout</button>
</div>
```

### The CSS (Keep This)
```css
.hidden {
  display: none !important;
}
```

### The JavaScript (Copy This)
```javascript
// When user logs in successfully
function showDashboard(user) {
  document.getElementById("login").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
}

// When user logs out
function showLoginForm() {
  document.getElementById("login").classList.remove("hidden");
  document.getElementById("dashboard").classList.add("hidden");
}
```

---

## 2️⃣ BETTER: With Error Handling

### The JavaScript (Copy This)
```javascript
// Show dashboard with error checking
function showDashboard(user) {
  const loginEl = document.getElementById("login");
  const dashboardEl = document.getElementById("dashboard");
  
  // Check if elements exist
  if (!loginEl) {
    console.error("ERROR: 'login' element not found!");
    return;
  }
  if (!dashboardEl) {
    console.error("ERROR: 'dashboard' element not found!");
    return;
  }
  
  // Hide login form
  loginEl.classList.add("hidden");
  loginEl.style.display = "none";
  
  // Show dashboard
  dashboardEl.classList.remove("hidden");
  dashboardEl.style.display = "block";
  
  console.log("✅ Dashboard shown for:", user?.email);
}

// Show login form with error checking
function showLoginForm() {
  const loginEl = document.getElementById("login");
  const dashboardEl = document.getElementById("dashboard");
  
  if (!loginEl || !dashboardEl) {
    console.error("ERROR: Elements not found!");
    return;
  }
  
  // Show login form
  loginEl.classList.remove("hidden");
  loginEl.style.display = "block";
  
  // Hide dashboard
  dashboardEl.classList.add("hidden");
  dashboardEl.style.display = "none";
  
  console.log("✅ Login form shown");
}
```

---

## 3️⃣ ADVANCED: With User Info Display

### The HTML
```html
<!-- LOGIN SECTION -->
<div id="login">
  <h2>Login</h2>
  <input id="username" type="email" placeholder="Email">
  <input id="password" type="password" placeholder="Password">
  <button onclick="login()">Login</button>
</div>

<!-- DASHBOARD SECTION -->
<div id="dashboard" class="hidden">
  <!-- Show user email at top -->
  <div id="userInfo" style="background: #f0f0f0; padding: 10px; margin-bottom: 20px;">
    <p>Logged in as: <strong id="userEmail">-</strong></p>
  </div>
  
  <h2>Welcome to Dashboard</h2>
  <p>You have access to attendance records.</p>
  
  <button onclick="logout()">Logout</button>
</div>
```

### The JavaScript
```javascript
// Show dashboard and display user email
function showDashboard(user) {
  const loginEl = document.getElementById("login");
  const dashboardEl = document.getElementById("dashboard");
  
  if (!loginEl || !dashboardEl) return;
  
  // Hide login form
  loginEl.classList.add("hidden");
  loginEl.style.display = "none";
  
  // Show dashboard
  dashboardEl.classList.remove("hidden");
  dashboardEl.style.display = "block";
  
  // Display user email
  if (user && user.email) {
    const emailEl = document.getElementById("userEmail");
    if (emailEl) {
      emailEl.textContent = user.email;
    }
  }
  
  console.log("✅ Dashboard shown for:", user?.email);
}
```

---

## 4️⃣ WITH LOADING STATE

### The HTML
```html
<!-- LOGIN FORM -->
<div id="login">
  <h2>Login</h2>
  <input id="username" type="email" placeholder="Email">
  <input id="password" type="password" placeholder="Password">
  <button id="loginBtn" onclick="login()">Login</button>
</div>

<!-- LOADING SPINNER (optional) -->
<div id="loadingSpinner" class="hidden" style="text-align: center;">
  <p>Loading... Please wait</p>
</div>

<!-- DASHBOARD -->
<div id="dashboard" class="hidden">
  <h2>Dashboard</h2>
  <p>You are logged in!</p>
  <button onclick="logout()">Logout</button>
</div>
```

### The JavaScript
```javascript
// Show loading state during login
function showAuthLoading(isLoading) {
  const button = document.getElementById("loginBtn");
  const spinner = document.getElementById("loadingSpinner");
  
  if (isLoading) {
    button.disabled = true;
    button.textContent = "Loading...";
    if (spinner) spinner.classList.remove("hidden");
  } else {
    button.disabled = false;
    button.textContent = "Login";
    if (spinner) spinner.classList.add("hidden");
  }
}

// In your loginUser() function, add:
loginUser: async function(email, password) {
  try {
    showAuthLoading(true);  // ← Show loading
    
    const userCredential = await window.signInWithEmailAndPassword(
      window.auth, email, password
    );
    
    showAuthLoading(false); // ← Hide loading
    showDashboard(userCredential.user);
    
  } catch (error) {
    showAuthLoading(false); // ← Hide loading
    showAuthError(error.message);
  }
}
```

---

## 5️⃣ REDIRECT APPROACH (Alternative)

### If You Want TWO Separate Pages

#### File 1: `login.html`
```html
<!DOCTYPE html>
<html>
<head>
  <title>Login</title>
</head>
<body>

<h1>Login</h1>
<input id="username" type="email" placeholder="Email">
<input id="password" type="password" placeholder="Password">
<button onclick="login()">Login</button>

<script type="module">
  import { initializeApp } from "https://...firebase-app.js";
  import { getAuth } from "https://...firebase-auth.js";
  // ... Firebase init ...
  window.auth = getAuth(app);
</script>

<script src="firebase-auth-redirect.js"></script>

</body>
</html>
```

#### File 2: `dashboard.html`
```html
<!DOCTYPE html>
<html>
<head>
  <title>Dashboard</title>
</head>
<body>

<h1>Dashboard</h1>
<p id="userEmail"></p>
<button onclick="logout()">Logout</button>

<script type="module">
  import { initializeApp } from "https://...firebase-app.js";
  import { getAuth, onAuthStateChanged } from "https://...firebase-auth.js";
  // ... Firebase init ...
  window.auth = getAuth(app);
  
  onAuthStateChanged(window.auth, function(user) {
    if (!user) {
      // Not logged in - redirect to login
      window.location.href = "login.html";
    } else {
      // Show user email
      document.getElementById("userEmail").textContent = user.email;
    }
  });
</script>

<script src="firebase-auth-redirect.js"></script>

</body>
</html>
```

#### File 3: `firebase-auth-redirect.js`
```javascript
function login() {
  const email = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  
  authManager.loginUser(email, password);
}

function logout() {
  authManager.logoutUser();
}

const authManager = {
  loginUser: async function(email, password) {
    try {
      const userCredential = await window.signInWithEmailAndPassword(
        window.auth, email, password
      );
      
      // Redirect to dashboard
      window.location.href = "dashboard.html";
      
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  },
  
  logoutUser: async function() {
    try {
      await window.signOut(window.auth);
      
      // Redirect to login
      window.location.href = "login.html";
      
    } catch (error) {
      alert("Logout failed: " + error.message);
    }
  }
};
```

---

## 6️⃣ CLEAR FORM AFTER LOGIN

### If You Want to Clear Inputs

```javascript
function showDashboard(user) {
  const loginEl = document.getElementById("login");
  const dashboardEl = document.getElementById("dashboard");
  
  // Hide login form
  loginEl.classList.add("hidden");
  
  // Clear form inputs (optional)
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  
  // Show dashboard
  dashboardEl.classList.remove("hidden");
}
```

---

## 7️⃣ DIFFERENT CONTENT FOR DIFFERENT USERS

### If You Want Teacher vs Parent Views

```javascript
function showDashboard(user) {
  const loginEl = document.getElementById("login");
  const dashboardEl = document.getElementById("dashboard");
  
  loginEl.classList.add("hidden");
  dashboardEl.classList.remove("hidden");
  
  // Show/hide content based on user
  const isTeacher = user?.email?.includes("teacher");
  
  const teacherPanel = document.getElementById("teacherPanel");
  const parentPanel = document.getElementById("parentPanel");
  
  if (isTeacher) {
    teacherPanel?.classList.remove("hidden");
    parentPanel?.classList.add("hidden");
  } else {
    teacherPanel?.classList.add("hidden");
    parentPanel?.classList.remove("hidden");
  }
}
```

---

## 8️⃣ WITH CUSTOM MESSAGE

```javascript
function showDashboard(user) {
  const loginEl = document.getElementById("login");
  const dashboardEl = document.getElementById("dashboard");
  const messageEl = document.getElementById("welcomeMessage");
  
  loginEl.classList.add("hidden");
  dashboardEl.classList.remove("hidden");
  
  // Show personalized message
  if (messageEl && user?.email) {
    const name = user.email.split("@")[0]; // john from john@example.com
    messageEl.textContent = `Welcome, ${name}! 👋`;
  }
}
```

---

## 9️⃣ COMPLETE WORKING EXAMPLE

### Single File (`index.html`)

```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial; padding: 20px; }
    .hidden { display: none !important; }
    input { padding: 8px; margin: 5px 0; display: block; }
    button { padding: 10px; margin: 10px 0; cursor: pointer; }
    #dashboard { border: 2px solid blue; padding: 20px; }
    #userInfo { background: #f0f0f0; padding: 10px; }
  </style>
</head>
<body>

<!-- LOGIN FORM -->
<div id="login">
  <h2>Login</h2>
  <input id="username" type="email" placeholder="Email">
  <input id="password" type="password" placeholder="Password">
  <button onclick="login()">Login</button>
  <div id="errorMsg" style="color: red;"></div>
</div>

<!-- DASHBOARD -->
<div id="dashboard" class="hidden">
  <div id="userInfo">
    <p>Logged in as: <strong id="userEmail"></strong></p>
  </div>
  <h2>Dashboard</h2>
  <p>✅ You are logged in!</p>
  <button onclick="logout()">Logout</button>
</div>

<!-- Firebase SDK -->
<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
  import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
  
  const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID"
  };
  
  const app = initializeApp(firebaseConfig);
  window.auth = getAuth(app);
  window.signInWithEmailAndPassword = signInWithEmailAndPassword;
  window.signOut = signOut;
  window.onAuthStateChanged = onAuthStateChanged;
</script>

<!-- JavaScript Code -->
<script>
function login() {
  const email = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  
  window.signInWithEmailAndPassword(window.auth, email, password)
    .then(userCredential => {
      showDashboard(userCredential.user);
    })
    .catch(error => {
      document.getElementById("errorMsg").textContent = error.message;
    });
}

function logout() {
  window.signOut(window.auth)
    .then(() => {
      showLoginForm();
    });
}

function showDashboard(user) {
  document.getElementById("login").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
  document.getElementById("userEmail").textContent = user.email;
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

function showLoginForm() {
  document.getElementById("login").classList.remove("hidden");
  document.getElementById("dashboard").classList.add("hidden");
}

// Check on page load
window.onAuthStateChanged(window.auth, function(user) {
  if (user) {
    showDashboard(user);
  } else {
    showLoginForm();
  }
});
</script>

</body>
</html>
```

---

## 🔟 TESTING EACH EXAMPLE

### How to Test
1. Copy code above
2. Save as `index.html`
3. Open in browser
4. Try to login
5. Check F12 Console for errors
6. Should see dashboard appear after login

### Common Errors & Fixes

**Error: "login is not a function"**
- Solution: Make sure `onclick="login()"` button is in HTML

**Error: "Firebase is not defined"**
- Solution: Make sure module script is loaded first

**Page blank after login**
- Solution: Check that `<div id="dashboard">` has content

**Dashboard doesn't show**
- Solution: Check browser console (F12) for errors

---

**Pick the example that matches your needs and paste the code!**
