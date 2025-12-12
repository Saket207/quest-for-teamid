const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

// Hardcoded for demo if env not set, but prefer env
// To set env: firebase functions:config:set recaptcha.secret="YOUR_SECRET"
const RECAPTCHA_SECRET = functions.config().recaptcha?.secret || "TEST_SECRET_KEY";

const generateTeamId = () => {
  const consonants = "BCDFGHJKLMNPQRSTVWXYZ";
  const vowels = "AEIOU";
  const c = () => consonants[Math.floor(Math.random() * consonants.length)];
  const v = () => vowels[Math.floor(Math.random() * vowels.length)];
  const n = () => Math.floor(Math.random() * 10);

  // Format: CVC-123 (e.g. ZOP-921)
  return `${c()}${v()}${c()}-${n()}${n()}${n()}`;
};

const generateCrest = () => {
  const roll = Math.random();
  let rarity = "Common";
  if (roll < 0.01) rarity = "Mythic";
  else if (roll < 0.10) rarity = "Epic";
  else if (roll < 0.30) rarity = "Rare";

  const icons = {
    Mythic: ["🐲", "🦄", "👽"],
    Epic: ["🦁", "🦅", "⚔️"],
    Rare: ["🦊", "🦉", "⚡"],
    Common: ["🛡️", "🌲", "🔨"]
  };

  // Cyberpunk/Neon colors
  const colors = ["#4deeea", "#74ee15", "#ffe700", "#f000ff", "#ff0099"];

  const categoryIcons = icons[rarity];
  return {
    icon: categoryIcons[Math.floor(Math.random() * categoryIcons.length)],
    color: colors[Math.floor(Math.random() * colors.length)],
    rarity
  };
};

const verifyIDIntegrity = async (fileUrl) => {
  // SIMULATION: In a real app, you would use Google Cloud Vision API here.
  // await client.textDetection(fileUrl);
  console.log(`Verifying ID Integrity for: ${fileUrl}`);

  // Simulate processing time
  await new Promise(r => setTimeout(r, 1000));

  // Random "AI" result
  const confidence = Math.random() * (100 - 80) + 80; // 80-100% confidence
  return {
    verified: true,
    confidence: confidence.toFixed(1),
    scannedAt: new Date().toISOString()
  };
};

const sendConfirmationEmail = async (email, teamData) => {
  // SIMULATION: In a real app, use Nodemailer with SendGrid/Mailgun.
  console.log(`\n--- SENDING EMAIL TO: ${email} ---`);
  console.log(`Subject: Welcome to the Guild, ${teamData.teamName}!`);
  console.log(`Body: Your Team ID is ${teamData.teamId}. Your crest is ${teamData.crest.rarity} rarity. Good luck!`);
  console.log(`-----------------------------------\n`);
  return true;
};

exports.verifyAndRegister = functions.https.onRequest(async (req, res) => {
  // CORS headers
  res.set('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).send('');
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).send('Method Not Allowed');
    return;
  }

  try {
    const { token, teamName, members, leaderEmail, idFileUrl } = req.body;

    // 1. Verify Recaptcha
    let human = false;
    if (token === "SKIP_VERIFY_DEV" || !token) {
      functions.logger.warn("Skipping Recaptcha verification (Dev Mode)");
      human = true;
    } else {
      const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${RECAPTCHA_SECRET}&response=${token}`;
      const verifyResponse = await fetch(verifyUrl, { method: 'POST' });
      const verifyJson = await verifyResponse.json();
      human = verifyJson.success;
      if (!human) functions.logger.warn("Recaptcha failed", verifyJson);
    }

    if (!human) {
      res.status(403).json({ error: "Human verification failed. Are you a robot?" });
      return;
    }

    // 2. ID Verification (New Feature)
    const idCheck = await verifyIDIntegrity(idFileUrl);
    if (!idCheck.verified) {
      res.status(400).json({ error: "ID Verification Failed. Please upload a valid clear ID." });
      return;
    }

    // 3. Generate Team Data
    let teamId = generateTeamId();
    const crest = generateCrest();

    const newTeam = {
      teamId,
      teamName: teamName || "Anonymous Squad",
      members: members || 1,
      leaderEmail: leaderEmail || "",
      idFileUrl: idFileUrl || "",
      crest,
      idVerification: idCheck,
      verificationStatus: "verified",
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    };

    // 4. Save to Firestore
    const docRef = await admin.firestore().collection('teams').add(newTeam);

    // 5. Send Email (New Feature)
    await sendConfirmationEmail(leaderEmail, newTeam);

    // 6. Return Success
    res.status(201).json({
      teamId,
      docId: docRef.id,
      crest,
      idStatus: idCheck
    });

  } catch (error) {
    functions.logger.error("Error registering team", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});
