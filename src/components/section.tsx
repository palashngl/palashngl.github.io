import { cn } from "@/lib/utils"

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id: string
  eyebrow?: string
  title: string
  intro?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-16 md:py-20", className)}
    >
      <div className="mb-8 max-w-3xl">
        {eyebrow ? (
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-sky-700 uppercase dark:text-sky-300">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          {title}
        </h2>
        {intro ? (
          <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
            {intro}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  )
}
