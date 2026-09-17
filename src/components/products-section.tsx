import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

import { Section } from "@/components/section"
import { buttonVariants } from "@/components/ui/button"
import { products } from "@/lib/site-data"
import { cn } from "@/lib/utils"

export function ProductsSection() {
  return (
    <Section
      id="products"
      eyebrow="Shipped"
      title="Products"
      intro="Two free web products — a cozy AI study companion and an in-browser video editor — available to use online without a purchase."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {products.map((product) => (
          <article
            key={product.name}
            className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
          >
            <div className="relative aspect-[1200/630] overflow-hidden bg-muted">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                className={cn(
                  "pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t",
                  product.accent
                )}
              />
            </div>
            <div className="flex flex-1 flex-col p-5 md:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-2xl font-semibold tracking-tight">
                  {product.name}
                </h3>
                <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
                  {product.badge}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-sky-800 dark:text-sky-300">
                {product.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {product.body}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-full border border-border bg-background/80 px-3 py-1 text-xs text-muted-foreground"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <a
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg" }))}
                >
                  Open {product.name}
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
