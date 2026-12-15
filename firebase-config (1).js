// STEP 1: Paste YOUR Firebase web-app config between the braces below (Firebase console > Project settings > Your apps > Web app).
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};
export const configured = !firebaseConfig.apiKey.startsWith("PASTE");
const V = "10.12.2", B = `https://www.gstatic.com/firebasejs/${V}/`;
export async function fb() {
  if (!configured) return null;
  const [a, au, fs] = await Promise.all([import(B + "firebase-app.js"), import(B + "firebase-auth.js"), import(B + "firebase-firestore.js")]);
  const app = a.initializeApp(firebaseConfig);
  return { auth: au.getAuth(app), db: fs.getFirestore(app), ...au, ...fs };
}
