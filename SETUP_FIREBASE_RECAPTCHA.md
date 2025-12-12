# Firebase & Google reCAPTCHA Setup Guide

Follow these steps to configure the backend services for your Gamified Team Registration App.

## Phase 1: Google reCAPTCHA v2

1. Go to the [Google reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin).
2. Click **+** (Create) to register a new site.
3. **Label**: `Galactic Registration Dev`.
4. **reCAPTCHA type**: Select **Challenge (v2)** -> **"I'm not a robot" Checkbox**.
5. **Domains**:
   - Add `localhost`
   - Add `127.0.0.1`
   - (Later, add your production domain)
6. **Owners**: Your email should be there.
7. Accept terms and click **Submit**.
8. **Copy Keys**:
   - **Site Key**: Copy this. You will use it in the Client.
   - **Secret Key**: Copy this. You will use it in the Server (Firebase Functions).

## Phase 2: Firebase Project Setup

1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **Create a project**.
3. Name it (e.g., `numerano-galactic-app`) and continue.
4. **Google Analytics**: Optional (disable for simplicity if you want).
5. Click **Create Project**.

### A. Enable Firestore
1. In the left sidebar, go to **Build** -> **Firestore Database**.
2. Click **Create database**.
3. Choose a location (e.g., `us-central1`).
4. **Security Rules**: Start in **Test mode** (allows read/write for 30 days).
   - *Note: For production, you will need to lock this down.*
5. Click **Create**.

### B. Enable Storage
1. In the left sidebar, go to **Build** -> **Storage**.
2. Click **Get started**.
3. **Security Rules**: Start in **Test mode**.
4. Click **Next** -> **Done**.

### C. Enable Functions (Requires Blaze Plan)
> [!IMPORTANT]
> Firebase Cloud Functions require the **Blaze (Pay as you go)** plan. You get a generous free tier (2M params/month), but a credit card is required.

1. In the left sidebar, go to **Build** -> **Functions**.
2. Click **Upgrade project** if prompted, and select the **Blaze** plan.
3. No need to "create" a function here; we will deploy it from the command line.

### D. Get Web Config
1. Click the **Gear icon** (Project Settings) -> **General**.
2. Scroll to "Your apps" and click the **</> (Web)** icon.
3. Nickname: `Galactic Client`.
4. Click **Register app**.
5. **Copy the `firebaseConfig` object**. It looks like:
   ```javascript
   const firebaseConfig = {
     apiKey: "...",
     authDomain: "...",
     projectId: "...",
     ...
   };
   ```

## Phase 3: Connect to Code

### 1. Client Configuration
Open `client/src/firebaseConfig.js` and paste your config object:
```javascript
const firebaseConfig = {
  apiKey: "AIzaWy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
```

Open `client/.env` and paste your **reCAPTCHA Site Key**:
```
VITE_RECAPTCHA_SITE_KEY=6LeIxAcTAAAAA... (Your Site Key)
```

### 2. Server Configuration
Open your terminal in the `functions/` directory.

1. Login to Firebase CLI:
   ```bash
   firebase login
   ```
2. Select your project:
   ```bash
   firebase use --add
   # Select the project you just created
   ```
3. Set the **reCAPTCHA Secret Key** as an environment variable:
   ```bash
   firebase functions:config:set recaptcha.secret="6LeIxAcTAAAAA... (Your Secret Key)"
   ```
   *Note: This sets the secret in the cloud environment.*

### 3. Local Emulation (Optional but Recommended)
To test verify logic locally without deploying, you might need to hardcode the secret temporarily in `functions/index.js` OR run the emulator with config.

To generate a local config file from your cloud config:
```bash
cd functions
firebase functions:config:get > .runtimeconfig.json
```
Now `npm run serve` will pick up the secret.

## Phase 4: Deploy
When ready to go live:

1. **Deploy Functions**:
   ```bash
   firebase deploy --only functions
   ```
   *Copy the Function URL (e.g., `https://us-central1-your-project.cloudfunctions.net/verifyAndRegister`)*.

2. **Update Client API URL**:
   In `client/src/App.jsx`, update the `handleChestOpen` function to fetch from your real URL instead of the mock `registerTeamMock`.
