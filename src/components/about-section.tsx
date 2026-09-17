"use client"

import Image from "next/image"

import { Section } from "@/components/section"
import { useSite } from "@/lib/i18n/use-site"

export function AboutSection() {
  const { profile, organizations, ui } = useSite()

  return (
    <Section id="about" eyebrow={ui.aboutEyebrow} title={ui.aboutTitle}>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <p className="text-base leading-relaxed text-pretty md:text-lg">
            {profile.about}
          </p>

          <div>
            <h3 className="mb-3 text-lg font-semibold">{ui.researchAreas}</h3>
            <ul className="space-y-3">
              {profile.researchAreas.map((area) => (
                <li
                  key={area.title}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <p className="font-medium">{area.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {area.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-semibold">{ui.education}</h3>
            <ul className="divide-y divide-dashed divide-border rounded-xl border border-border bg-card">
              {profile.education.map((item) => (
                <li key={item.degree} className="px-4 py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium">
                      {item.degree}
                      {item.field ? ` · ${item.field}` : ""}
                    </p>
                    {item.year ? (
                      <span className="text-sm text-muted-foreground">
                        {item.year}
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm text-muted-foreground">{item.place}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-4 text-sm">
            <p>
              <span className="text-muted-foreground">{ui.location}</span>
              <br />
              {profile.location}
            </p>
            <p className="mt-3">
              <span className="text-muted-foreground">{ui.email}</span>
              <br />
              <a className="hover:underline" href={profile.links.email}>
                {profile.email}
              </a>
            </p>
            <p className="mt-3">
              <span className="text-muted-foreground">{ui.profiles}</span>
              <br />
              <a
                className="hover:underline"
                href={profile.links.ieee}
                target="_blank"
                rel="noopener noreferrer"
              >
                IEEE Xplore
              </a>
              {" · "}
              <a
                className="hover:underline"
                href={profile.links.orcid}
                target="_blank"
                rel="noopener noreferrer"
              >
                ORCID
              </a>
              {" · "}
              <a
                className="hover:underline"
                href={profile.links.researchgate}
                target="_blank"
                rel="noopener noreferrer"
              >
                ResearchGate
              </a>
            </p>
          </div>

          {organizations.map((org) => (
            <div
              key={org.title}
              className={`rounded-2xl bg-gradient-to-br p-4 text-white shadow-lg ${org.className}`}
            >
              {"logo" in org && org.logo ? (
                <div className="mb-3 flex items-center gap-3">
                  <Image
                    src={org.logo}
                    alt="Anatta Intelligence Labs logo"
                    width={48}
                    height={53}
                    className="h-12 w-auto rounded-md bg-white/90 p-1"
                  />
                  <h4 className="font-semibold">{org.title}</h4>
                </div>
              ) : (
                <h4 className="font-semibold">{org.title}</h4>
              )}
              <p className="mt-2 text-sm text-white/95">{org.body}</p>
              <p className="mt-3 text-xs text-white/80">
                {org.location}
                {"href" in org && org.href ? (
                  <>
                    {" · "}
                    <a
                      href={org.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      intoper.com
                    </a>
                  </>
                ) : null}
              </p>
            </div>
          ))}
        </aside>
      </div>
    </Section>
  )
}
