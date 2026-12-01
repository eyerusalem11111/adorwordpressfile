# Secure Web Authentication System (Firebase Modular v10+)

This standalone web authentication system is built with **Vanilla HTML5, modern CSS3, and ES6+ modular JavaScript**, powered by the official **Firebase Authentication Modular SDK (v10+)**.

Configured for Firebase Project: **`ador-tutorial-center`**

---

## 1. Firebase Console Setup Instructions

To activate authentication for this system, configure the following in the [Firebase Console](https://console.firebase.google.com/):

### Step 1: Active Project Configuration
Your web app's Firebase configuration is already wired into `app.js` and `src/firebase.ts`:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAhH1Li2J4qW2v_f0NKJ7ArgAhhU-P7NSg",
  authDomain: "ador-tutorial-center.firebaseapp.com",
  projectId: "ador-tutorial-center",
  storageBucket: "ador-tutorial-center.firebasestorage.app",
  messagingSenderId: "1086989598145",
  appId: "1:1086989598145:web:1fd94919f521f848030340",
  measurementId: "G-HH9F13RGLJ"
};
```

### Step 2: Enable Email/Password Provider (Mandatory)
1. Go to **Firebase Console** > **ador-tutorial-center** > **Build** > **Authentication**.
2. Click **Get Started** (if not already initialized).
3. Open the **Sign-in method** tab.
4. Under **Native providers**, click **Email/Password**.
5. Switch the toggle to **Enabled** and click **Save**.

### Step 3: Whitelist Authorized Domains (Mandatory)
Firebase requires requests to originate from whitelisted domains:
1. In **Authentication** > **Settings** > **Authorized domains**.
2. Add the following hostnames by clicking **Add domain**:
   - `localhost`
   - `ador-tutorial-center.firebaseapp.com`
   - `ador-tutorial-center.web.app`
   - `ais-dev-3x7am7i3mb7p7r2ffras5t-861460836517.europe-west2.run.app`
   - `ais-pre-3x7am7i3mb7p7r2ffras5t-861460836517.europe-west2.run.app`
   - Any custom domain you attach (e.g. `adortutorial.com`).

### Step 4: Configure Email Enumeration Protection
1. In **Authentication** > **Settings** > **User actions**.
2. Ensure **Email enumeration protection** is checked (recommended default by Google).
3. The front-end code handles this transparently by displaying a friendly, uniform confirmation:
   *"If an account exists with this email, a secure password reset link has been dispatched to that inbox."*

### Step 5: Email Templates
1. Under **Authentication** > **Templates**, customize your sender display name (`Ador Tutorial Center`) and verification email templates.

---

## 2. Running Locally

Serve the files using any standard HTTP server (ES6 modules require an HTTP/HTTPS context):

```bash
# Python 3
cd firebase-auth-standalone
python3 -m http.server 8080

# Or using Node / npx
npx serve .
```

Open `http://localhost:8080/index.html` in your browser.
