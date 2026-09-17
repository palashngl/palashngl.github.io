import {
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
  Video,
} from "lucide-react"

import { Section } from "@/components/section"
import { buttonVariants } from "@/components/ui/button"
import { profile } from "@/lib/site-data"
import { cn } from "@/lib/utils"

const contacts = [
  { href: profile.links.email, label: "Email", icon: Mail },
  { href: profile.links.github, label: "GitHub", icon: FolderGit2 },
  { href: profile.links.scholar, label: "Google Scholar", icon: GraduationCap },
  { href: profile.links.linkedin, label: "LinkedIn", icon: ExternalLink },
  { href: profile.links.youtube, label: "YouTube", icon: Video },
]

export function ContactSection() {
  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Contact"
      intro="For research collaboration, talks, or student inquiries, the fastest route is email."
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
