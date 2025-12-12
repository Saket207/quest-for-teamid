# 🛸 Galactic Team Registration App

A gamified registration flow built with React, Framer Motion, Tailwind CSS, and Firebase.

## 🛠 Features
- **Cinematic UI**: Framer motion animations (Hero, Chest, Badge).
- **Security**: Real Google ReCAPTCHA v2 (Client) + Server verification.
- **ID Upload**: Firebase Storage integration with progress bar.
- **Backend Service**: Firebase Cloud Function (`/verify-and-register`) to handle team ID generation and data storage.

## 🚀 Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- Firebase CLI (`npm install -g firebase-tools`)
- A Firebase Project (with Firestore, Storage, and Functions enabled).

### 2. Client Setup
1. Navigate to `client/`:
   ```bash
   cd client
   npm install
   ```
2. Create `.env` from example:
   ```bash
   cp .env.example .env
   ```
3. Update `.env` with your **Recaptcha Site Key**:
   ```
   VITE_RECAPTCHA_SITE_KEY=6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI
   ```
   *(Note: You can use the test key above for localhost, but production requires a real key from [Google Recaptcha Console](https://www.google.com/recaptcha/admin))*
4. Update `src/firebaseConfig.js` with your Firebase project details.

### 3. Server Setup
1. Navigate to `functions/`:
   ```bash
   cd functions
   npm install
   ```
2. Set the Recaptcha Secret in Firebase Config (Cloud Environment):
   ```bash
   firebase functions:config:set recaptcha.secret="YOUR_SECRET_KEY"
   ```
   *(For local testing without emulator config, the code uses a placeholder "TEST_SECRET_KEY")*

### 4. Running Locally
**Start Client:**
```bash
cd client
npm run dev
```

**Start Server (Emulator):**
```bash
cd functions
npm run serve
```

## 📂 Project Structure
- `client/src/components`: React components for each step of the wizard.
- `client/src/App.jsx`: Main wizard logic and state management.
- `functions/index.js`: Backend logic for verification and registration.

## 🐞 Mascot
Bobby the Bug says "Hello World".
