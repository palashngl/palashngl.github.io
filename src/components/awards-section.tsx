"use client"

import { Section } from "@/components/section"
import { useSite } from "@/lib/i18n/use-site"

export function AwardsSection() {
  const { awards, ui } = useSite()
  return (
    <Section id="awards" eyebrow={ui.awardsEyebrow} title={ui.awardsTitle}>
      <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
        {awards.map((award) => (
          <li
            key={`${award.title}-${award.year}-${award.detail}`}
            className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <div>
              <p className="font-medium">{award.title}</p>
              <p className="text-sm text-muted-foreground">{award.detail}</p>
            </div>
            <span className="text-sm text-muted-foreground">{award.year}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
