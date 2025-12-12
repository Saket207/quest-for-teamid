# How to Fix the "Blocked by CORS" Error

The error happens because Google Cloud Storage (which powers Firebase Storage) blocks uploads from `localhost` by default. You need to tell it to allow your app.

## Option 1: Use the Google Cloud Console (Web UI) ~5 mins
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Select your project (`numerano-c5bdd`).
3. Activate the **Cloud Shell** (Icon at the top right, looks like `>_`).
4. In the shell terminal, upload the `cors.json` file I passed below or create it:
   ```bash
   nano cors.json
   # Paste this content:
   # [
   #   {
   #     "origin": ["*"],
   #     "method": ["GET", "HEAD", "PUT", "POST", "DELETE", "OPTIONS"],
   #     "maxAgeSeconds": 3600
   #   }
   # ]
   # Press Ctrl+O, Enter, Ctrl+X to save.
   ```
5. Run this command in the shell (replace `YOUR_BUCKET_NAME` with `numerano-c5bdd.firebasestorage.app` from your config):
   ```bash
   gsutil cors set cors.json gs://numerano-c5bdd.firebasestorage.app
   ```

## Option 2: Install gsutil locally (Advanced)
If you have the Google Cloud SDK installed locally:
1. Open your terminal in the `Numerano` folder.
2. Run:
   ```bash
   gsutil cors set cors.json gs://numerano-c5bdd.firebasestorage.app
   ```
