"use client"

import { cn } from "@/lib/utils"
import { useSite } from "@/lib/i18n/use-site"

export function LanguageToggle() {
  const { locale, setLocale, ui } = useSite()

  return (
    <div
      role="group"
      aria-label={ui.language}
      className="inline-flex overflow-hidden rounded-lg border border-border"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={cn(
          "px-2 py-1 text-xs font-medium transition-colors",
          locale === "en"
            ? "bg-primary text-primary-foreground"
            : "bg-background text-muted-foreground hover:text-foreground"
        )}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("mr")}
        className={cn(
          "px-2 py-1 text-xs font-medium transition-colors",
          locale === "mr"
            ? "bg-primary text-primary-foreground"
            : "bg-background text-muted-foreground hover:text-foreground"
        )}
        aria-pressed={locale === "mr"}
      >
        मराठी
      </button>
    </div>
  )
}
