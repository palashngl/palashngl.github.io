import { Section } from "@/components/section"
import { awards } from "@/lib/site-data"

export function AwardsSection() {
  return (
    <Section id="awards" eyebrow="Recognition" title="Awards & Honors">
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
