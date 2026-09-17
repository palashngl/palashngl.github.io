"use client"

import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react"
import Image from "next/image"

import { buttonVariants } from "@/components/ui/button"
import { useSite } from "@/lib/i18n/use-site"
import { cn } from "@/lib/utils"

export function Hero() {
  const { profile, featuredNews, ui } = useSite()

  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.18),transparent_42%),radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.12),transparent_36%)]" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
        <div>
          <p className="mb-4 text-sm font-medium tracking-wide text-sky-700 uppercase dark:text-sky-300">
            {profile.title} · {profile.affiliation}
          </p>
          <h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {ui.hi} {profile.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {profile.lead}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" />
              {profile.location}
            </span>
            <a
              href={profile.links.email}
              className="inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <Mail className="size-4" />
              {profile.email}
            </a>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={profile.links.cv}
              className={cn(buttonVariants({ size: "lg" }))}
            >
              <Download />
              {ui.downloadCv}
            </a>
            <a
              href="#contact"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              {ui.contact}
            </a>
            <a
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
            >
              {ui.googleScholar}
              <ArrowUpRight />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {profile.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-background/70 px-3 py-1 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-sky-950/5">
            <Image
              src="/images/me.jpg"
              alt={ui.portraitAlt}
              width={960}
              height={1278}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
          <a
            href={featuredNews.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block rounded-2xl border border-sky-200 bg-sky-50 p-4 transition-colors hover:bg-sky-100 dark:border-sky-900 dark:bg-sky-950/40 dark:hover:bg-sky-950/70"
          >
            <p className="text-xs font-semibold tracking-[0.16em] text-sky-700 uppercase dark:text-sky-300">
              {featuredNews.kicker}
            </p>
            <p className="mt-1 font-medium text-pretty">{featuredNews.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {featuredNews.body}
            </p>
          </a>
        </div>
      </div>
    </section>
  )
}
