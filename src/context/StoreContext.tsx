"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  StoreData,
  Lang,
  ContactSubmission,
  DEFAULT_STORE,
} from "@/types/store";
import {
  loadStore,
  saveStore,
  loadLang,
  saveLang,
  loadContacts,
  saveContact,
  clearContacts,
  loadEditMode,
  saveEditMode,
  resetStore,
} from "@/lib/storage";

interface StoreContextValue {
  store: StoreData;
  setStore: (data: StoreData | ((prev: StoreData) => StoreData)) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (obj: { fa: string; en: string }) => string;
  dir: "rtl" | "ltr";
  contacts: ContactSubmission[];
  addContact: (data: { name: string; phone: string; message: string }) => void;
  clearAllContacts: () => void;
  editMode: boolean;
  setEditMode: (v: boolean) => void;
  resetToDefault: () => void;
  ready: boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store, setStoreState] = useState<StoreData>(DEFAULT_STORE);
  const [lang, setLangState] = useState<Lang>("fa");
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [editMode, setEditModeState] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setStoreState(loadStore());
    setLangState(loadLang());
    setContacts(loadContacts());
    setEditModeState(loadEditMode());
    setReady(true);
  }, []);

  const setStore = useCallback((data: StoreData | ((prev: StoreData) => StoreData)) => {
    setStoreState((prev) => {
      const next = typeof data === "function" ? data(prev) : data;
      saveStore(next);
      return next;
    });
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    saveLang(l);
  }, []);

  const t = useCallback(
    (obj: { fa: string; en: string }) => (lang === "fa" ? obj.fa : obj.en),
    [lang]
  );

  const dir = lang === "fa" ? "rtl" : "ltr";

  const addContact = useCallback((data: { name: string; phone: string; message: string }) => {
    const sub = saveContact(data);
    if (sub) setContacts((prev) => [sub, ...prev].slice(0, 50));
  }, []);

  const clearAllContacts = useCallback(() => {
    clearContacts();
    setContacts([]);
  }, []);

  const setEditMode = useCallback((v: boolean) => {
    setEditModeState(v);
    saveEditMode(v);
  }, []);

  const resetToDefault = useCallback(() => {
    const d = resetStore();
    setStoreState(d ?? DEFAULT_STORE);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        store,
        setStore,
        lang,
        setLang,
        t,
        dir,
        contacts,
        addContact,
        clearAllContacts,
        editMode,
        setEditMode,
        resetToDefault,
        ready,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
