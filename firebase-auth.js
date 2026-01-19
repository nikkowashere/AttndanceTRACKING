/**
 * Firebase Authentication Helper - Firebase v9+ (Modular SDK)
 * Handles real Firebase Email/Password authentication
 * 
 * What this does:
 * - Signs up new users with email/password
 * - Logs in existing users
 * - Logs out users
 * - Handles errors (wrong password, no account, etc)
 * - Redirects to dashboard after successful login
 */

// ✅ IMPORTANT: These functions are imported in index.html
// They are available globally as window.createUserWithEmailAndPassword, etc.

// Create an object to hold our auth functions
const authManager = {
  
  /**
   * SIGNUP: Create a new Firebase account
   * Takes: email (string), password (string)
   * Does: Creates user in Firebase, logs them in automatically
   */
  signupUser: async function(email, password) {
    try {
      // Show loading state
      showAuthLoading(true);
      
      // ✅ CORRECT FIREBASE v9+ SYNTAX
      // createUserWithEmailAndPassword is imported globally from Firebase SDK
      const userCredential = await window.createUserWithEmailAndPassword(window.auth, email, password);
      
      // User created! Firebase automatically logs them in
      console.log("✓ Signup successful!", userCredential.user.email);
      
      // Hide loading state
      showAuthLoading(false);
      
      // Redirect to dashboard
      showDashboard();
      return userCredential.user;
      
    } catch (error) {
      // Handle errors
      showAuthLoading(false);
      
      // Different error messages for different problems
      if (error.code === 'auth/email-already-in-use') {
        showAuthError("Email already has an account. Try logging in instead.");
      } else if (error.code === 'auth/weak-password') {
        showAuthError("Password is too weak. Use at least 6 characters.");
      } else if (error.code === 'auth/invalid-email') {
        showAuthError("Email is not valid. Please check and try again.");
      } else {
        showAuthError("Signup failed: " + error.message);
      }
      return null;
    }
  },

  /**
   * LOGIN: Sign in an existing user
   * Takes: email (string), password (string)
   * Does: Logs user into Firebase, checks password
   */
  loginUser: async function(email, password) {
    try {
      // Show loading state
      showAuthLoading(true);
      
      // ✅ CORRECT FIREBASE v9+ SYNTAX
      // signInWithEmailAndPassword is imported globally from Firebase SDK
      const userCredential = await window.signInWithEmailAndPassword(window.auth, email, password);
      
      // Login successful!
      console.log("✓ Login successful!", userCredential.user.email);
      
      // Hide loading state
      showAuthLoading(false);
      
      // Redirect to dashboard
      showDashboard();
      return userCredential.user;
      
    } catch (error) {
      // Handle errors
      showAuthLoading(false);
      
      // Different error messages for different problems
      if (error.code === 'auth/user-not-found') {
        showAuthError("No account found with that email. Try signing up.");
      } else if (error.code === 'auth/wrong-password') {
        showAuthError("Password is incorrect. Please try again.");
      } else if (error.code === 'auth/invalid-email') {
        showAuthError("Email is not valid. Please check and try again.");
      } else if (error.code === 'auth/too-many-requests') {
        showAuthError("Too many failed login attempts. Please try again later.");
      } else {
        showAuthError("Login failed: " + error.message);
      }
      return null;
    }
  },

  /**
   * LOGOUT: Sign out the current user
   * Takes: nothing
   * Does: Removes user session, clears local data
   */
  logoutUser: async function() {
    try {
      // Show loading state
      showAuthLoading(true);
      
      // ✅ CORRECT FIREBASE v9+ SYNTAX
      // signOut is imported globally from Firebase SDK
      await window.signOut(window.auth);
      
      // Logout successful!
      console.log("✓ Logout successful!");
      
      // Hide loading state
      showAuthLoading(false);
      
      // Go back to login screen
      showLoginForm();
      return true;
      
    } catch (error) {
      // Handle errors
      showAuthLoading(false);
      showAuthError("Logout failed: " + error.message);
      return false;
    }
  },

  /**
   * CHECK USER: See if a user is already logged in
   * This runs automatically when page loads
   */
  checkUserLoggedIn: function() {
    // Listen for user login/logout changes
    // ✅ CORRECT FIREBASE v9+ SYNTAX
    // onAuthStateChanged is imported globally from Firebase SDK
    window.onAuthStateChanged(window.auth, function(user) {
      if (user) {
        // User is logged in
        console.log("✓ User already logged in:", user.email);
        // Update UI to show dashboard
        showDashboard(user);
      } else {
        // User is not logged in
        console.log("User is not logged in");
        // Update UI to show login form
        showLoginForm();
      }
    });
  }
};

// --- Helper Functions for UI ---

/**
 * Show the login form (user is not logged in)
 */
function showLoginForm() {
  console.log("✅ showLoginForm() called");
  
  const loginEl = document.getElementById("login");
  const dashboardEl = document.getElementById("dashboard");
  
  // Debug: Check if elements exist
  if (!loginEl) console.warn("⚠️ WARNING: 'login' element not found in HTML");
  if (!dashboardEl) console.warn("⚠️ WARNING: 'dashboard' element not found in HTML");
  
  // Show login form
  if (loginEl) {
    loginEl.classList.remove("hidden");
    loginEl.style.display = "block";
    console.log("✅ Login form shown");
  }
  
  // Hide dashboard
  if (dashboardEl) {
    dashboardEl.classList.add("hidden");
    dashboardEl.style.display = "none";
    console.log("✅ Dashboard hidden");
  }
}

/**
 * Show the dashboard (user is logged in)
 * user = Firebase user object (contains email, uid, etc)
 */
function showDashboard(user) {
  console.log("✅ showDashboard() called for user:", user?.email);
  
  const loginEl = document.getElementById("login");
  const dashboardEl = document.getElementById("dashboard");
  
  // Debug: Check if elements exist
  if (!loginEl) console.warn("⚠️ WARNING: 'login' element not found in HTML");
  if (!dashboardEl) console.warn("⚠️ WARNING: 'dashboard' element not found in HTML");
  
  // Hide login form
  if (loginEl) {
    loginEl.classList.add("hidden");
    loginEl.style.display = "none";
    console.log("✅ Login form hidden");
  }
  
  // Show dashboard
  if (dashboardEl) {
    dashboardEl.classList.remove("hidden");
    dashboardEl.style.display = "block";
    console.log("✅ Dashboard shown");
  }
  
  // Show the user's email in the dashboard (optional)
  if (user && user.email) {
    console.log("👤 Logged in as:", user.email);
    // You can add code here to display user email if you want
  }
}

/**
 * Show error message to user
 * message = string to display
 */
function showAuthError(message) {
  // Show error in alert box
  alert("⚠️ " + message);
  
  // Alternatively, you could show error in a div:
  // const errorDiv = document.getElementById("loginError");
  // if (errorDiv) {
  //   errorDiv.textContent = message;
  //   errorDiv.style.display = "block";
  // }
}

/**
 * Show/hide loading indicator
 * isLoading = true (show) or false (hide)
 */
function showAuthLoading(isLoading) {
  const button = document.getElementById("loginBtn");
  if (!button) return;
  
  if (isLoading) {
    // Show loading state
    button.disabled = true;
    button.textContent = "Loading...";
  } else {
    // Hide loading state
    button.disabled = false;
    button.textContent = "Login";
  }
}

/**
 * Replace the old mock login() function
 * This is called when user clicks "Login" button
 */
function login() {
  // Get the email and password from the form
  const emailInput = document.getElementById("username"); // Changed to use email instead
  const passwordInput = document.getElementById("password");
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  
  // Check if fields are empty
  if (!email || !password) {
    showAuthError("Please enter both email and password.");
    return;
  }
  
  // Call Firebase login function
  authManager.loginUser(email, password);
}

/**
 * New signup() function
 * This is called when user clicks "Signup" button
 */
function signup() {
  // Get the email and password from the form
  const emailInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  
  // Check if fields are empty
  if (!email || !password) {
    showAuthError("Please enter both email and password.");
    return;
  }
  
  // Call Firebase signup function
  authManager.signupUser(email, password);
}

/**
 * Replace the old mock logout() function
 * This is called when user clicks "Logout" button
 */
function logout() {
  authManager.logoutUser();
}

// === IMPORTANT: Run this when the page loads ===
document.addEventListener('DOMContentLoaded', function() {
  // Check if user is already logged in
  authManager.checkUserLoggedIn();
});
