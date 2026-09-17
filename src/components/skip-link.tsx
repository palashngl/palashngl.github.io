"use client"

import { useSite } from "@/lib/i18n/use-site"

export function SkipLink() {
  const { ui } = useSite()
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
    >
      {ui.skip}
    </a>
  )
}
