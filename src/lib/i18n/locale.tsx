"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react"

export type Locale = "en" | "mr"

const STORAGE_KEY = "site-locale"
const EVENT = "site-locale"

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "mr"
}

function readLocale(): Locale {
  const query = new URLSearchParams(window.location.search).get("lang")
  if (isLocale(query)) return query
  const stored = localStorage.getItem(STORAGE_KEY)
  if (isLocale(stored)) return stored
  return navigator.language.toLowerCase().startsWith("mr") ? "mr" : "en"
}

function persistLocale(locale: Locale) {
  localStorage.setItem(STORAGE_KEY, locale)
  document.documentElement.lang = locale
  document.documentElement.dataset.locale = locale
  const url = new URL(window.location.href)
  if (locale === "en") url.searchParams.delete("lang")
  else url.searchParams.set("lang", "mr")
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`)
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(EVENT, onStoreChange)
  window.addEventListener("storage", onStoreChange)
  return () => {
    window.removeEventListener(EVENT, onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore<Locale>(subscribe, readLocale, () => "en")

  const setLocale = useCallback((next: Locale) => {
    persistLocale(next)
    window.dispatchEvent(new Event(EVENT))
  }, [])

  useEffect(() => {
    persistLocale(locale)
  }, [locale])

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale])

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider")
  }
  return context
}
