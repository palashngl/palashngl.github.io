"use client"

import {
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
  Video,
} from "lucide-react"

import { Section } from "@/components/section"
import { buttonVariants } from "@/components/ui/button"
import { useSite } from "@/lib/i18n/use-site"
import { cn } from "@/lib/utils"

export function ContactSection() {
  const { profile, ui } = useSite()
  const contacts = [
    { href: profile.links.email, label: ui.email, icon: Mail },
    { href: profile.links.github, label: "GitHub", icon: FolderGit2 },
    { href: profile.links.scholar, label: ui.googleScholar, icon: GraduationCap },
    { href: profile.links.linkedin, label: ui.linkedin, icon: ExternalLink },
    { href: profile.links.youtube, label: ui.youtube, icon: Video },
  ]

  return (
    <Section
      id="contact"
      eyebrow={ui.contactEyebrow}
      title={ui.contactTitle}
      intro={ui.contactIntro}
    >
      <div className="flex flex-wrap gap-3">
        {contacts.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={
              item.href.startsWith("mailto:")
                ? undefined
                : "noopener noreferrer"
            }
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            <item.icon />
            {item.label}
          </a>
        ))}
      </div>
    </Section>
  )
}
