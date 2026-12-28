# Quest for Team ID

A team registration site that feels like a game. Built for PhestoMatrix, the maths fest run by the Numerano club at DSCE.

<img alt="Numerano home page" src="https://github.com/user-attachments/assets/1ee17f2f-304c-4412-9453-a9d621f42bdb" />

## How it works

1. Pick an event from the space-themed home page.
2. Pass a reCAPTCHA check.
3. Enter the team name, contact details and up to four members.
4. Upload an ID card.
5. Open a chest to reveal your Team ID and a crest, from Common to Mythic.
6. Get a confirmation email with the Team ID.

Visitors can ask questions in a live chat, and organisers reply from an admin page at `/#admin`. There is also a "Math Spirit Animal" mini-game.

## Built with

| Part | Tools |
| --- | --- |
| Website | React 18, Vite, Tailwind CSS, Framer Motion |
| Data, chat and files | Firebase |
| Email | EmailJS |
| Bot check | Google reCAPTCHA |

## Run it

```bash
git clone https://github.com/Saket207/quest-for-teamid.git
cd quest-for-teamid/client
npm install
npm run dev
```

Open http://localhost:5173. Add your own keys to `client/.env`:

```env
VITE_RECAPTCHA_SITE_KEY=
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Firebase is set in `client/src/firebaseConfig.js`. To publish, run `npm run build` and then `firebase deploy`.

## Limits

The ID card is uploaded but not really checked: the "verified" step is an animation. If the upload fails, registration still continues.
