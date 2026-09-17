"use client"

import { ArrowUpRight } from "lucide-react"

import { Section } from "@/components/section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useSite } from "@/lib/i18n/use-site"

export function MediaSection() {
  const { media, ui } = useSite()
  return (
    <Section id="media" eyebrow={ui.mediaEyebrow} title={ui.mediaTitle}>
      <div className="grid gap-4 md:grid-cols-2">
        {media.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle className="text-lg">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{item.meta}</p>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm text-sky-700 hover:underline dark:text-sky-300"
              >
                {item.label}
                <ArrowUpRight className="size-3.5" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}
