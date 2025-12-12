# 🌌 Numerano: Quest for Team ID

> **"Welcome to the Galactic Guild. Your digital journey to the PhestoMatrix begins here."**

Numerano is an immersive, gamified web experience designed for the "PhestoMatrix" math festival. It serves as the central hub for team registration, event information, and interactive engagement. Built with a "Science Fiction / Arcade" aesthetic, it combines modern web technologies with purposeful UX to create a memorable registration journey.

![Numerano Screenshot]
*(Note: Add a screenshot of your homepage here)*

## � Features<img width="2842" height="1487" alt="Screenshot 2025-12-12 223954" src="https://github.com/user-attachments/assets/1ee17f2f-304c-4412-9453-a9d621f42bdb" />


### 🎮 **Gamified Registration Flow**
A step-by-step interactive wizard that guides users through the registration process:
- **Welcome Protocol**: An immersive intro sequence setting the stage.
- **Bot Verification**: Google ReCAPTCHA integration to ensure human participants.
- **Team Formation**: Intuitive form for Team Leader and Member details.
- **ID Upload**: Drag-and-drop simulated ID verification system.
- **The "Chest Reveal"**: A rewarding animation that "unlocks" the team's unique identity.
- **Digital Badge**: Generates a shareable generic "Math Spirit Animal" crest and Team ID.

### 🏠 **Interactive Homepage**
- **Showcase**: Highlight signature events like "MathQuest Treasure Hunt".
- **Visuals**: Dynamic background effects, neon aesthetics, and responsive layout.
- **Mini-Game**: "Math Spirit Animal" generator to engage visitors.

### 💬 **Real-Time Communication**
- **Live Chat Widget**: Users can ask questions directly from the site.
- **Admin Dashboard**: A dedicated interface for organizers to reply to queries in real-time.
- **Firebase Firestore**: Powered by a robust real-time database.

### 📧 **Automated Notifications**
- **EmailJS Integration**: Instant confirmation emails sent to Team Leaders upon successful registration.
- **Dynamic Templates**: Emails include custom Team IDs, Event Names, and "Crest Rarity".

## 🛠️ Tech Stack

- **Frontend Framework**: [React](https://reactjs.org/) (v18)
- **Build Tool**: [Vite](https://vitejs.dev/) - For lightning-fast development.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first styling for the "Neon/Dark" aesthetic.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) - Smooth page transitions and micro-interactions.
- **Backend / Database**: [Firebase](https://firebase.google.com/) (Firestore, Auth, Hosting).
- **Utilities**:
  - `emailjs-com` for transactional emails.
  - `react-google-recaptcha` for security.
  - `lucide-react` for iconography.

## 📦 Installation & Setup

Follow these steps to run the project locally.

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/Saket207/quest-for-teamid.git
cd quest-for-teamid
```

### 2. Install Dependencies
Navigate to the client directory and install packages:
```bash
cd client
npm install
```

### 3. Environment Configuration
Create a `.env` file in the `client` directory based on `.env.example`. You will need to populate it with your own API keys:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 4. Run Development Server
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.

## 🚢 Deployment

The project is optimized for **Firebase Hosting**.

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```
2. **Login to Firebase**:
   ```bash
   firebase login
   ```
3. **Initialize (if needed)**:
   ```bash
   firebase init
   ```
4. **Deploy**:
   ```bash
   npm run build
   firebase deploy
   ```

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any enhancements.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
6. 
