import { initializeApp, type FirebaseOptions } from "firebase/app";
import { getFirestore } from "firebase/firestore";

export async function loadDatabase() {
  const response = await fetch(
    `${import.meta.env.BASE_URL}firebase-config.json`,
    { cache: "no-store" },
  );
  if (!response.ok) throw new Error("Firebase configuration is unavailable.");
  const config: FirebaseOptions = await response.json();
  if (!config.projectId || !config.apiKey || !config.appId)
    throw new Error("Firebase configuration is missing.");
  return getFirestore(initializeApp(config));
}

export function anonymousId() {
  const key = "gradsong_anon_id";
  try {
    const saved = localStorage.getItem(key);
    if (saved) return saved;
    const id = createId();
    localStorage.setItem(key, id);
    return id;
  } catch {
    return createId();
  }
}

function createId() {
  return (
    globalThis.crypto?.randomUUID?.() ??
    `anon_${Date.now()}_${Math.random().toString(16).slice(2)}`
  );
}
