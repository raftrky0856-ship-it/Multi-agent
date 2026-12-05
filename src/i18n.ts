import { english } from "./locales/en";
import { indonesian } from "./locales/id";

export type AppLanguage = "zh-CN" | "en" | "id";

const LANGUAGE_STORAGE_KEY = "maam_language";
const translationsByLanguage: Readonly<
  Record<Exclude<AppLanguage, "zh-CN">, Readonly<Record<string, string>>>
> = {
  en: english,
  id: indonesian,
};

function loadLanguage(): AppLanguage {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "zh-CN" || saved === "en" || saved === "id") return saved;
  } catch {
  }
  return "id";
}

let language = loadLanguage();
document.documentElement.lang = language;

export function getLanguage(): AppLanguage {
  return language;
}

/** BCP 47 locale tag for date/time formatting ("id" -> "id-ID"). */
export function getLocale(): string {
  return language === "id" ? "id-ID" : language;
}

export function setLanguage(next: AppLanguage): void {
  language = next;
  document.documentElement.lang = next;
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
  } catch {
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type MessageValue = string | number | boolean | null | undefined;

function interpolate(message: string, values: MessageValue[]): string {
  if (values.length === 0) return message;
  return message.replace(/\{(\d+)\}/g, (placeholder, index) =>
    Number(index) < values.length ? String(values[Number(index)]) : placeholder
  );
}

function lookup(source: string): string {
  if (language === "zh-CN") return source;
  const map = translationsByLanguage[language];
  return Object.hasOwn(map, source) ? map[source] : source;
}

export function t(source: string, ...values: MessageValue[]): string {
  return interpolate(lookup(source), values);
}

export function tHtml(source: string, ...values: MessageValue[]): string {
  const message = language === "zh-CN" ? source : escapeHtml(lookup(source));
  return interpolate(message, values);
}
