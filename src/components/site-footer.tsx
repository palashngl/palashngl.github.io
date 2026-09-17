"use client"

import { useSite } from "@/lib/i18n/use-site"

export function SiteFooter() {
  const { profile, ui } = useSite()
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.shortName}
        </p>
        <p>{ui.footerRole}</p>
      </div>
    </footer>
  )
}
