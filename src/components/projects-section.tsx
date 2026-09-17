"use client"

import { ArrowUpRight } from "lucide-react"

import { Section } from "@/components/section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useSite } from "@/lib/i18n/use-site"

export function ProjectsSection() {
  const { cidSlam, projects, ui } = useSite()
  return (
    <Section
      id="projects"
      eyebrow={ui.projectsEyebrow}
      title={ui.projectsTitle}
      intro={ui.projectsIntro}
    >
      <article className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30 md:p-6">
        <h3 className="text-xl font-semibold">{cidSlam.title}</h3>
        <p className="mt-2 text-sm leading-relaxed md:text-base">
          {cidSlam.summary}
        </p>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {cidSlam.items.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-border bg-background/80 p-4"
            >
              <p className="font-medium">{item.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
              {"href" in item && item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm text-sky-700 hover:underline dark:text-sky-300"
                >
                  {"label" in item && item.label ? item.label : "Link"}
                  <ArrowUpRight className="size-3.5" />
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </article>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.title}>
            <CardHeader>
              <CardTitle className="text-lg">{project.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.body}
              </p>
              {"href" in project && project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm text-sky-700 hover:underline dark:text-sky-300"
                >
                  {project.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}
