"use client"

import { useMemo, useState } from "react"
import { ArrowUpRight, Search } from "lucide-react"

import { Section } from "@/components/section"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { publications, type Publication } from "@/lib/site-data"

const groups = [
  { value: "journals", label: "Journals", items: publications.journals },
  {
    value: "conferences",
    label: "Conferences",
    items: publications.conferences,
  },
  { value: "preprints", label: "Preprints", items: publications.preprints },
] as const

function PublicationList({ items }: { items: Publication[] }) {
  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border px-4 py-8 text-sm text-muted-foreground">
        No matching papers in this group.
      </p>
    )
  }

  return (
    <ol className="space-y-4">
      {items.map((paper, index) => (
        <li
          key={paper.title}
          className="rounded-xl border border-border bg-card p-4"
        >
          <p className="text-sm text-muted-foreground">{index + 1}.</p>
          {paper.href ? (
            <a
              href={paper.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-start gap-1 font-medium text-pretty hover:underline"
            >
              {paper.title}
              <ArrowUpRight className="mt-1 size-3.5 shrink-0" />
            </a>
          ) : (
            <p className="mt-1 font-medium text-pretty">{paper.title}</p>
          )}
          <p className="mt-1 text-sm text-muted-foreground">{paper.authors}</p>
          <p className="text-sm italic">{paper.venue}</p>
        </li>
      ))}
    </ol>
  )
}

export function PublicationsSection() {
  const [query, setQuery] = useState("")
  const q = query.trim().toLowerCase()

  const filtered = useMemo(() => {
    const match = (paper: Publication) =>
      !q ||
      paper.title.toLowerCase().includes(q) ||
      paper.authors.toLowerCase().includes(q) ||
      paper.venue.toLowerCase().includes(q)

    return {
      journals: publications.journals.filter(match),
      conferences: publications.conferences.filter(match),
      preprints: publications.preprints.filter(match),
    }
  }, [q])

  const total =
    publications.journals.length +
    publications.conferences.length +
    publications.preprints.length

  return (
    <Section
      id="publications"
      eyebrow="Writing"
      title="Publications"
      intro={`${total} selected papers across journals, conferences, and preprints. Search by title, author, or venue.`}
    >
      <div className="relative mb-6 max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search publications"
          aria-label="Search publications"
          className="pl-8"
        />
      </div>

      <Tabs defaultValue="journals">
        <TabsList className="mb-6 flex w-full max-w-xl flex-wrap">
          {groups.map((group) => (
            <TabsTrigger key={group.value} value={group.value}>
              {group.label} ({filtered[group.value].length})
            </TabsTrigger>
          ))}
        </TabsList>
        {groups.map((group) => (
          <TabsContent key={group.value} value={group.value}>
            <PublicationList items={filtered[group.value]} />
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  )
}
