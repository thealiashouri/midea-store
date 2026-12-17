import { StoreData, ContactSubmission, DEFAULT_STORE, Lang } from "@/types/store";

const STORE_KEY = "midea_store_data_v1";
const LANG_KEY = "midea_lang_v1";
const CONTACTS_KEY = "midea_contacts_v1";
const EDIT_MODE_KEY = "midea_edit_mode_v1";

export function loadStore(): StoreData {
  if (typeof window === "undefined") return DEFAULT_STORE;
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      localStorage.setItem(STORE_KEY, JSON.stringify(DEFAULT_STORE));
      return DEFAULT_STORE;
    }
    return { ...DEFAULT_STORE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STORE;
  }
}

export function saveStore(data: StoreData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

export function loadLang(): Lang {
  if (typeof window === "undefined") return "fa";
  return (localStorage.getItem(LANG_KEY) as Lang) || "fa";
}

export function saveLang(lang: Lang) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LANG_KEY, lang);
}

export function loadContacts(): ContactSubmission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CONTACTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveContact(sub: Omit<ContactSubmission, "id" | "createdAt">) {
  if (typeof window === "undefined") return;
  const list = loadContacts();
  const newSub: ContactSubmission = {
    ...sub,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  list.unshift(newSub);
  localStorage.setItem(CONTACTS_KEY, JSON.stringify(list.slice(0, 50)));
  return newSub;
}

export function clearContacts() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CONTACTS_KEY);
}

export function loadEditMode(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(EDIT_MODE_KEY) === "1";
}

export function saveEditMode(on: boolean) {
  if (typeof window === "undefined") return;
  localStorage.setItem(EDIT_MODE_KEY, on ? "1" : "0");
}

export function resetStore(): StoreData {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORE_KEY, JSON.stringify(DEFAULT_STORE));
  }
  return DEFAULT_STORE;
}
