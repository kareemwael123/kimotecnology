import { staticCatalog, staticItem, setLocalProgress } from "./static-data.js";

export const isStatic = true;
export const auth = null;
export const homeDomain = "kimotechnology.net";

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

export function watch(fn) {
  queueMicrotask(() => fn(null));
  return () => {};
}

export async function signIn() {
  throw new Error("تسجيل الدخول غير متاح في النسخة الثابتة.");
}

export async function leave() {}

export async function api(path, body) {
  if (path === "catalog") {
    return { items: staticCatalog(), domain: homeDomain };
  }
  if (path.startsWith("item?slug=")) {
    const slug = decodeURIComponent(path.slice("item?slug=".length));
    return staticItem(slug);
  }
  if (path === "progress" && body) {
    setLocalProgress(String(body.id), Number(body.idx), Boolean(body.done));
    return { ok: true };
  }
  if (path === "visit" || path === "view" || path === "logout") {
    return { ok: true };
  }
  const err = new Error("الميزة دي محتاجة خادم Cloudflare Workers.");
  err.status = 501;
  throw err;
}

export function authMessage() {
  return "تسجيل الدخول غير متاح في النسخة الثابتة.";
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
