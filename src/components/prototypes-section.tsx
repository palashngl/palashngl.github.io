"use client"

import Image from "next/image"
import { useState } from "react"

import { Section } from "@/components/section"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { prototypes } from "@/lib/site-data"

type GalleryImage = (typeof prototypes)[number]["images"][number]

export function PrototypesSection() {
  const [active, setActive] = useState<GalleryImage | null>(null)

  return (
    <Section
      id="prototypes"
      eyebrow="Hardware"
      title="Prototype Evolution"
      intro="From an early unmanned ground vehicle to a gesture-controlled 3D-printed prosthetic hand and a disaster-response SLAM rover, these platforms mark a long-term hands-on path in robotics, assistive hardware, and field autonomy."
    >
      <div className="space-y-6">
        {prototypes.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-border bg-card p-5 md:p-6"
          >
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{item.meta}</p>
            <p className="mt-3 text-sm leading-relaxed md:text-base">
              {item.description}
            </p>
            {item.images.length > 0 ? (
              <div
                className={`mt-5 grid gap-3 ${
                  item.images.length === 3
                    ? "sm:grid-cols-3"
                    : "sm:grid-cols-2"
                }`}
              >
                {item.images.map((image) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActive(image)}
                    className="group overflow-hidden rounded-xl border border-border focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="h-56 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                ))}
              </div>
            ) : null}
            <p className="mt-4 text-sm text-muted-foreground">{item.caption}</p>
          </article>
        ))}
      </div>

      <Dialog
        open={Boolean(active)}
        onOpenChange={(open) => {
          if (!open) setActive(null)
        }}
      >
        <DialogContent className="max-w-4xl overflow-hidden p-0 sm:max-w-4xl">
          {active ? (
            <>
              <DialogHeader className="sr-only">
                <DialogTitle>{active.alt}</DialogTitle>
                <DialogDescription>Prototype photograph</DialogDescription>
              </DialogHeader>
              <Image
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                className="max-h-[80vh] w-full object-contain bg-black"
              />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </Section>
  )
}
