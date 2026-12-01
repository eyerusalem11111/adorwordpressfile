/**
 * ============================================================
 * SECURE FIREBASE AUTHENTICATION SYSTEM (Modular v10+ SDK)
 * Complete Implementation with Vanilla ES6+ JavaScript
 * ============================================================
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  sendPasswordResetEmail, 
  sendEmailVerification, 
  signOut, 
  onAuthStateChanged,
  reload
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

/* ------------------------------------------------------------
 * 1. FIREBASE CONFIGURATION (ador-tutorial-center)
 * Official Web App Firebase Config
 * ------------------------------------------------------------ */
const firebaseConfig = {
  apiKey: "AIzaSyAhH1Li2J4qW2v_f0NKJ7ArgAhhU-P7NSg",
  authDomain: "ador-tutorial-center.firebaseapp.com",
  projectId: "ador-tutorial-center",
  storageBucket: "ador-tutorial-center.firebasestorage.app",
  messagingSenderId: "1086989598145",
  appId: "1:1086989598145:web:1fd94919f521f848030340",
  measurementId: "G-HH9F13RGLJ"
};

// Initialize Firebase App & Authentication Service
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Optional: Initialize Analytics if supported in this environment
let analytics = null;
isSupported().then(supported => {
  if (supported) {
    analytics = getAnalytics(app);
  }
}).catch(() => {
  // Gracefully skip analytics in environments where indexedDB/cookies are blocked
});

/* ------------------------------------------------------------
 * 2. DOM ELEMENT REFERENCES
 * ------------------------------------------------------------ */
const cardTitle = document.getElementById('cardTitle');
const cardSubtitle = document.getElementById('cardSubtitle');
const alertBox = document.getElementById('alertBox');
const alertIcon = document.getElementById('alertIcon');
const alertTitle = document.getElementById('alertTitle');
const alertMessage = document.getElementById('alertMessage');
const alertCloseBtn = document.getElementById('alertCloseBtn');

const authTabs = document.getElementById('authTabs');
const tabSignIn = document.getElementById('tabSignIn');
const tabSignUp = document.getElementById('tabSignUp');

const signInForm = document.getElementById('signInForm');
const signInEmail = document.getElementById('signInEmail');
const signInPassword = document.getElementById('signInPassword');
const signInEmailError = document.getElementById('signInEmailError');
const signInPasswordError = document.getElementById('signInPasswordError');
const signInSubmitBtn = document.getElementById('signInSubmitBtn');
const signInSpinner = document.getElementById('signInSpinner');
const forgotPasswordLink = document.getElementById('forgotPasswordLink');

const signUpForm = document.getElementById('signUpForm');
const signUpEmail = document.getElementById('signUpEmail');
const signUpPassword = document.getElementById('signUpPassword');
const signUpPasswordConfirm = document.getElementById('signUpPasswordConfirm');
const signUpEmailError = document.getElementById('signUpEmailError');
const signUpPasswordError = document.getElementById('signUpPasswordError');
const signUpPasswordConfirmError = document.getElementById('signUpPasswordConfirmError');
const signUpSubmitBtn = document.getElementById('signUpSubmitBtn');
const signUpSpinner = document.getElementById('signUpSpinner');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');

const forgotForm = document.getElementById('forgotForm');
const forgotEmail = document.getElementById('forgotEmail');
const forgotEmailError = document.getElementById('forgotEmailError');
const forgotSubmitBtn = document.getElementById('forgotSubmitBtn');
const forgotSpinner = document.getElementById('forgotSpinner');
const backToSignInBtn = document.getElementById('backToSignInBtn');

const dashboardView = document.getElementById('dashboardView');
const userAvatar = document.getElementById('userAvatar');
const userEmailDisplay = document.getElementById('userEmailDisplay');
const userUidDisplay = document.getElementById('userUidDisplay');
const emailStatusPill = document.getElementById('emailStatusPill');
const verificationNotice = document.getElementById('verificationNotice');
const resendVerifyBtn = document.getElementById('resendVerifyBtn');
const refreshVerifyBtn = document.getElementById('refreshVerifyBtn');
const signOutBtn = document.getElementById('signOutBtn');

/* ------------------------------------------------------------
 * 3. INPUT VALIDATION & NON-GMAIL COMPLIANCE
 * Accepts Yahoo, Outlook, ProtonMail, custom business/school domains
 * ------------------------------------------------------------ */
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function validateEmail(email) {
  if (!email || !email.trim()) {
    return { isValid: false, message: "Email address is required." };
  }
  const clean = email.trim();
  if (!EMAIL_REGEX.test(clean)) {
    return { isValid: false, message: "Please enter a valid email format (e.g., name@domain.com)." };
  }
  return { isValid: true, cleanEmail: clean.toLowerCase() };
}

function calculatePasswordStrength(pass) {
  if (!pass) return { score: 0, text: "Too short", color: "#e2e8f0", percent: 0 };
  let score = 0;
  if (pass.length >= 6) score++;
  if (pass.length >= 8) score++;
  if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  if (/[^A-Za-z0-9]/.test(pass)) score++;

  switch (score) {
    case 1:
    case 2:
      return { score, text: "Weak (minimum requirement)", color: "#ef4444", percent: 35 };
    case 3:
      return { score, text: "Moderate (good)", color: "#f59e0b", percent: 65 };
    case 4:
    case 5:
      return { score, text: "Strong (excellent)", color: "#10b981", percent: 100 };
    default:
      return { score: 0, text: "Too short", color: "#e2e8f0", percent: 10 };
  }
}

/* ------------------------------------------------------------
 * 4. FIREBASE ERROR CODE TO HUMAN-READABLE MAPPER
 * ------------------------------------------------------------ */
function mapFirebaseError(code) {
  switch (code) {
    case 'auth/invalid-email':
      return "The email address is improperly formatted. Please check for spelling mistakes.";
    case 'auth/user-disabled':
      return "This account has been disabled by an administrator. Please contact support.";
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
      return "Invalid email or password. Please verify your credentials and try again.";
    case 'auth/email-already-in-use':
      return "An account with this email address already exists. Try signing in instead.";
    case 'auth/weak-password':
      return "The password is too weak. Please use at least 6 characters including letters and numbers.";
    case 'auth/operation-not-allowed':
      return "Email/Password sign-in is not enabled in the Firebase Console under Authentication > Sign-in method.";
    case 'auth/too-many-requests':
      return "Access temporarily blocked due to multiple failed attempts. Please reset your password or wait a few minutes.";
    case 'auth/network-request-failed':
      return "Network connection issue. Please check your internet connection.";
    default:
      return "An unexpected error occurred. Please try again later.";
  }
}

/* ------------------------------------------------------------
 * 5. UI STATE FEEDBACK HELPERS
 * ------------------------------------------------------------ */
function showAlert(type, title, message) {
  alertBox.className = `alert-box ${type}`;
  alertTitle.textContent = title;
  alertMessage.textContent = message;
  
  if (type === 'success') alertIcon.textContent = '✓';
  else if (type === 'error') alertIcon.textContent = '⚠';
  else alertIcon.textContent = 'ℹ';
  
  alertBox.classList.remove('hidden');
}

function hideAlert() {
  alertBox.classList.add('hidden');
}

alertCloseBtn.addEventListener('click', hideAlert);

function setButtonLoading(btn, spinner, isLoading, originalText) {
  btn.disabled = isLoading;
  const textSpan = btn.querySelector('.btn-text');
  if (isLoading) {
    spinner.classList.remove('hidden');
    if (textSpan) textSpan.textContent = "Please wait...";
  } else {
    spinner.classList.add('hidden');
    if (textSpan) textSpan.textContent = originalText;
  }
}

function switchView(viewName) {
  hideAlert();
  
  if (viewName === 'signIn') {
    cardTitle.textContent = "Welcome Back";
    cardSubtitle.textContent = "Sign in with your email and password to access your secure dashboard.";
    authTabs.classList.remove('hidden');
    tabSignIn.classList.add('active');
    tabSignUp.classList.remove('active');
    signInForm.classList.remove('hidden');
    signUpForm.classList.add('hidden');
    forgotForm.classList.add('hidden');
    dashboardView.classList.add('hidden');
  } else if (viewName === 'signUp') {
    cardTitle.textContent = "Create Account";
    cardSubtitle.textContent = "Sign up with any email domain to get started.";
    authTabs.classList.remove('hidden');
    tabSignIn.classList.remove('active');
    tabSignUp.classList.add('active');
    signInForm.classList.add('hidden');
    signUpForm.classList.remove('hidden');
    forgotForm.classList.add('hidden');
    dashboardView.classList.add('hidden');
  } else if (viewName === 'forgot') {
    cardTitle.textContent = "Reset Password";
    cardSubtitle.textContent = "Enter your registered email and we'll send you a password recovery link.";
    authTabs.classList.add('hidden');
    signInForm.classList.add('hidden');
    signUpForm.classList.add('hidden');
    forgotForm.classList.remove('hidden');
    dashboardView.classList.add('hidden');
  } else if (viewName === 'dashboard') {
    cardTitle.textContent = "Secure Dashboard";
    cardSubtitle.textContent = "Your identity and credentials are verified.";
    authTabs.classList.add('hidden');
    signInForm.classList.add('hidden');
    signUpForm.classList.add('hidden');
    forgotForm.classList.add('hidden');
    dashboardView.classList.remove('hidden');
  }
}

// Password visibility toggles
document.querySelectorAll('.toggle-password-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const input = document.getElementById(targetId);
    if (!input) return;
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    btn.style.color = isPass ? '#2563eb' : '#94a3b8';
  });
});

// Dynamic password strength meter on input
signUpPassword.addEventListener('input', () => {
  const result = calculatePasswordStrength(signUpPassword.value);
  strengthFill.style.width = `${result.percent}%`;
  strengthFill.style.backgroundColor = result.color;
  strengthText.textContent = `Password strength: ${result.text}`;
});

// Tabs event listeners
tabSignIn.addEventListener('click', () => switchView('signIn'));
tabSignUp.addEventListener('click', () => switchView('signUp'));
forgotPasswordLink.addEventListener('click', () => {
  forgotEmail.value = signInEmail.value.trim();
  switchView('forgot');
});
backToSignInBtn.addEventListener('click', () => switchView('signIn'));

/* ------------------------------------------------------------
 * 6. CORE AUTH ACTION 1: USER SIGN UP
 * Triggers sendEmailVerification() on initial creation
 * ------------------------------------------------------------ */
signUpForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert();
  signUpEmailError.classList.remove('show');
  signUpPasswordError.classList.remove('show');
  signUpPasswordConfirmError.classList.remove('show');

  // Input Validation
  const emailCheck = validateEmail(signUpEmail.value);
  if (!emailCheck.isValid) {
    signUpEmailError.textContent = emailCheck.message;
    signUpEmailError.classList.add('show');
    signUpEmail.focus();
    return;
  }

  const password = signUpPassword.value;
  if (!password || password.length < 6) {
    signUpPasswordError.textContent = "Password must be at least 6 characters long.";
    signUpPasswordError.classList.add('show');
    signUpPassword.focus();
    return;
  }

  const confirmPassword = signUpPasswordConfirm.value;
  if (password !== confirmPassword) {
    signUpPasswordConfirmError.textContent = "Passwords do not match.";
    signUpPasswordConfirmError.classList.add('show');
    signUpPasswordConfirm.focus();
    return;
  }

  // Execution
  setButtonLoading(signUpSubmitBtn, signUpSpinner, true, "Create Free Account");
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, emailCheck.cleanEmail, password);
    const user = userCredential.user;

    // Send automated email verification
    try {
      await sendEmailVerification(user);
    } catch (verifyErr) {
      console.warn("Verification email dispatch failed:", verifyErr);
    }

    signUpForm.reset();
    showAlert('success', 'Account Created Successfully!', 'A verification link has been sent to your email inbox. Please verify your address.');
  } catch (err) {
    console.error("Sign-up error:", err);
    showAlert('error', 'Registration Failed', mapFirebaseError(err.code));
  } finally {
    setButtonLoading(signUpSubmitBtn, signUpSpinner, false, "Create Free Account");
  }
});

/* ------------------------------------------------------------
 * 7. CORE AUTH ACTION 2: USER SIGN IN
 * ------------------------------------------------------------ */
signInForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert();
  signInEmailError.classList.remove('show');
  signInPasswordError.classList.remove('show');

  const emailCheck = validateEmail(signInEmail.value);
  if (!emailCheck.isValid) {
    signInEmailError.textContent = emailCheck.message;
    signInEmailError.classList.add('show');
    signInEmail.focus();
    return;
  }

  const password = signInPassword.value;
  if (!password) {
    signInPasswordError.textContent = "Password is required.";
    signInPasswordError.classList.add('show');
    signInPassword.focus();
    return;
  }

  setButtonLoading(signInSubmitBtn, signInSpinner, true, "Sign In to Dashboard");
  try {
    await signInWithEmailAndPassword(auth, emailCheck.cleanEmail, password);
    signInForm.reset();
    showAlert('success', 'Sign In Successful', 'Welcome back to your account dashboard.');
  } catch (err) {
    console.error("Sign-in error:", err);
    showAlert('error', 'Authentication Failed', mapFirebaseError(err.code));
  } finally {
    setButtonLoading(signInSubmitBtn, signInSpinner, false, "Sign In to Dashboard");
  }
});

/* ------------------------------------------------------------
 * 8. CORE AUTH ACTION 3: FORGOT PASSWORD FLOW
 * Enforces Email Enumeration Protection UX
 * ------------------------------------------------------------ */
forgotForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert();
  forgotEmailError.classList.remove('show');

  const emailCheck = validateEmail(forgotEmail.value);
  if (!emailCheck.isValid) {
    forgotEmailError.textContent = emailCheck.message;
    forgotEmailError.classList.add('show');
    forgotEmail.focus();
    return;
  }

  setButtonLoading(forgotSubmitBtn, forgotSpinner, true, "Send Password Reset Link");
  try {
    await sendPasswordResetEmail(auth, emailCheck.cleanEmail);
    // Email Enumeration Protection UX: Always display a friendly, uniform confirmation
    showAlert('success', 'Reset Link Dispatched', `If an account exists with ${emailCheck.cleanEmail}, a secure password reset link has been dispatched to that inbox.`);
    forgotForm.reset();
  } catch (err) {
    console.error("Password reset error:", err);
    if (err.code === 'auth/user-not-found') {
      // Email enumeration protection: never reveal that an account does not exist
      showAlert('success', 'Reset Link Dispatched', `If an account exists with ${emailCheck.cleanEmail}, a secure password reset link has been dispatched to that inbox.`);
      forgotForm.reset();
    } else {
      showAlert('error', 'Reset Request Failed', mapFirebaseError(err.code));
    }
  } finally {
    setButtonLoading(forgotSubmitBtn, forgotSpinner, false, "Send Password Reset Link");
  }
});

/* ------------------------------------------------------------
 * 9. AUTH STATE OBSERVER & DASHBOARD CONTROLS
 * Handles Email Verification Checks in Protected Areas
 * ------------------------------------------------------------ */
onAuthStateChanged(auth, (user) => {
  if (user) {
    // Authenticated user
    switchView('dashboard');
    userEmailDisplay.textContent = user.email;
    userUidDisplay.textContent = user.uid;
    userAvatar.textContent = (user.email || 'U')[0].toUpperCase();

    if (user.emailVerified) {
      emailStatusPill.className = 'status-pill verified';
      emailStatusPill.textContent = 'Email Verified';
      verificationNotice.classList.add('hidden');
    } else {
      emailStatusPill.className = 'status-pill unverified';
      emailStatusPill.textContent = 'Unverified Email';
      verificationNotice.classList.remove('hidden');
    }
  } else {
    // Guest user
    switchView('signIn');
  }
});

// Resend verification email
resendVerifyBtn.addEventListener('click', async () => {
  if (!auth.currentUser) return;
  resendVerifyBtn.disabled = true;
  resendVerifyBtn.textContent = "Sending link...";
  try {
    await sendEmailVerification(auth.currentUser);
    showAlert('success', 'Verification Email Sent', 'A fresh verification email has been dispatched. Please check your inbox.');
  } catch (err) {
    showAlert('error', 'Could Not Send', mapFirebaseError(err.code));
  } finally {
    resendVerifyBtn.disabled = false;
    resendVerifyBtn.textContent = "Resend Verification Email";
  }
});

// Refresh user verification status
refreshVerifyBtn.addEventListener('click', async () => {
  if (!auth.currentUser) return;
  refreshVerifyBtn.disabled = true;
  refreshVerifyBtn.textContent = "Checking...";
  try {
    await reload(auth.currentUser);
    const refreshedUser = auth.currentUser;
    if (refreshedUser && refreshedUser.emailVerified) {
      emailStatusPill.className = 'status-pill verified';
      emailStatusPill.textContent = 'Email Verified';
      verificationNotice.classList.add('hidden');
      showAlert('success', 'Verification Confirmed!', 'Thank you! Your email is verified and all features are unlocked.');
    } else {
      showAlert('info', 'Not Yet Verified', 'We have not yet received your verification. Please click the link inside the email and try again.');
    }
  } catch (err) {
    showAlert('error', 'Status Check Failed', mapFirebaseError(err.code));
  } finally {
    refreshVerifyBtn.disabled = false;
    refreshVerifyBtn.textContent = "I Have Verified (Check Status)";
  }
});

// Sign Out
signOutBtn.addEventListener('click', async () => {
  try {
    await signOut(auth);
    showAlert('info', 'Signed Out', 'You have been safely signed out of your account.');
  } catch (err) {
    showAlert('error', 'Sign Out Error', mapFirebaseError(err.code));
  }
});
