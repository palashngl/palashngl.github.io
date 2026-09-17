"use client"

import { getSite } from "@/lib/i18n/content"
import { useLocale } from "@/lib/i18n/locale"

export function useSite() {
  const { locale, setLocale } = useLocale()
  return { ...getSite(locale), locale, setLocale }
}
