import { initializeApp } from "firebase/app";
import {
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { firebaseConfig } from "./firebase-config.js";
import { staticCatalog, staticItem, setLocalProgress } from "./static-data.js";

export const isStatic = true;
export const homeDomain = "kimotechnology.net";

export const auth = getAuth(initializeApp(firebaseConfig));
auth.languageCode = "ar";
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

export const asset = (path) =>
  (import.meta.env.BASE_URL || "./") + String(path).replace(/^\/+/, "");

export function getRoute() {
  const hash = location.hash.replace(/^#/, "");
  return hash.replace(/\/$/, "") || "/";
}

export const linkTo = (path) => "#" + path;

export function navigate(path) {
  location.hash = path;
}

export const watch = (fn) => onAuthStateChanged(auth, fn);

export function signIn() {
  return signInWithPopup(auth, provider);
}

export function leave() {
  return signOut(auth);
}

export async function api(path, body) {
  if (path === "catalog") {
    return { items: staticCatalog(), domain: homeDomain };
  }
  if (path.startsWith("item?slug=")) {
    const slug = decodeURIComponent(path.slice("item?slug=".length));
    return staticItem(slug, auth.currentUser?.uid);
  }
  if (path === "me") {
    const u = auth.currentUser;
    if (!u) {
      const err = new Error("سجّل الدخول بحساب Google الأول.");
      err.status = 401;
      throw err;
    }
    return {
      name: u.displayName || u.email?.split("@")[0] || "مستخدم",
      email: u.email || "",
      canManage: false,
      admin: false,
      grants: [],
    };
  }
  if (path === "progress" && body) {
    setLocalProgress(
      String(body.id),
      Number(body.idx),
      Boolean(body.done),
      auth.currentUser?.uid,
    );
    return { ok: true };
  }
  if (path === "visit" || path === "view" || path === "logout") {
    return { ok: true };
  }
  const err = new Error("الميزة دي محتاجة خادم Cloudflare Workers.");
  err.status = 501;
  throw err;
}

export function authMessage(err) {
  return (
    {
      "auth/unauthorized-domain":
        "النطاق " +
        location.hostname +
        " غير مضاف في إعدادات تسجيل الدخول بـ Firebase. تواصل مع مسؤول المنصة.",
      "auth/popup-blocked": "اسمح بالنوافذ المنبثقة علشان تقدر تسجّل الدخول.",
      "auth/operation-not-allowed":
        "تسجيل Google غير مفعّل في إعدادات Firebase.",
      "auth/network-request-failed": "راجع اتصال الإنترنت وحاول تاني.",
      "auth/popup-closed-by-user": "تم إغلاق نافذة تسجيل الدخول.",
    }[err.code] || "تعذّر تسجيل الدخول. حاول تاني."
  );
}

export const address = (i) =>
  new URL("#/p/" + i.slug, location.href.split("#")[0]).href;

export const alias = (i) => "https://" + i.slug + "." + homeDomain;

export function saveFile(file, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(file);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}

export async function copy(text, notify) {
  try {
    await navigator.clipboard.writeText(text);
    notify("تم النسخ");
  } catch {
    window.prompt("انسخ الرابط أو النص", text);
  }
}
