"use client"

import Image from "next/image"
import { useState } from "react"
import { Download, Expand, FolderGit2 } from "lucide-react"

import { Section } from "@/components/section"
import { buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useSite } from "@/lib/i18n/use-site"
import { cn } from "@/lib/utils"

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[8.5rem_1fr] gap-2 text-sm sm:grid-cols-[9.5rem_1fr]">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-pretty">{value}</dd>
    </div>
  )
}

type Preview = {
  src: string
  alt: string
  href: string
}

function CertificateFrame({
  src,
  alt,
  caption,
  overlay,
  onExpand,
}: {
  src: string
  alt: string
  caption: string
  overlay: string
  onExpand: () => void
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={onExpand}
        className="group relative w-full overflow-hidden rounded-sm border border-amber-900/20 bg-white shadow-[0_12px_40px_rgba(40,20,0,0.18)] ring-1 ring-black/5 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src={src}
          alt={alt}
          width={595}
          height={842}
          className="h-auto w-full object-contain"
        />
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-black/55 py-2 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">
          <Expand className="size-3.5" />
          {overlay}
        </span>
      </button>
      <p className="text-center text-xs font-medium text-muted-foreground">
        {caption}
      </p>
    </div>
  )
}

export function IpSection() {
  const { patents, softwareRegistrations, ui } = useSite()
  const [preview, setPreview] = useState<Preview | null>(null)

  return (
    <Section
      id="ip"
      eyebrow={ui.ipEyebrow}
      title={ui.ipTitle}
      intro={ui.ipIntro}
    >
      <Tabs defaultValue="patents">
        <TabsList className="mb-6">
          <TabsTrigger value="patents">
            {ui.patentsTab} ({patents.length})
          </TabsTrigger>
          <TabsTrigger value="software">
            {ui.softwareTab} ({softwareRegistrations.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="patents" className="space-y-6">
          {patents.map((item) => (
            <article
              key={item.number}
              className="grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[280px_1fr]"
            >
              <div className="flex items-center justify-center bg-[#f4efe6] p-4 dark:bg-zinc-900 md:p-5">
                <div className="w-full max-w-[240px]">
                  <CertificateFrame
                    src={item.thumb}
                    alt={`${ui.certificateCaptionPatent} ${item.number}`}
                    caption={ui.certificateCaptionPatent}
                    overlay={ui.viewCertificate}
                    onExpand={() =>
                      setPreview({
                        src: item.thumb,
                        alt: `${ui.certificateCaptionPatent} ${item.number}`,
                        href: item.documents[0].href,
                      })
                    }
                  />
                </div>
              </div>
              <div className="p-5 md:p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-sky-700 uppercase dark:text-sky-300">
                  {item.kind}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-pretty">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.summary}
                </p>
                <dl className="mt-4 space-y-1.5">
                  <MetaRow label={ui.patentNumber} value={item.number} />
                  <MetaRow label={ui.applicationNo} value={item.application} />
                  <MetaRow label={ui.filingDate} value={item.filed} />
                  <MetaRow label={ui.registrationDate} value={item.registered} />
                  <MetaRow label={ui.patentee} value={item.assignee} />
                  <MetaRow label={ui.inventors} value={item.inventors} />
                  <MetaRow label={ui.issuingOffice} value={item.office} />
                </dl>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.documents.map((doc) => (
                    <a
                      key={doc.href}
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(buttonVariants({ size: "lg" }))}
                    >
                      <Download />
                      {doc.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </TabsContent>

        <TabsContent value="software" className="space-y-6">
          {softwareRegistrations.map((item) => (
            <article
              key={item.number}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="grid gap-4 bg-[#f4efe6] p-4 sm:grid-cols-2 dark:bg-zinc-900 md:p-5">
                <CertificateFrame
                  src={item.thumb}
                  alt={`${ui.certificateCaptionCopyright} ${item.number}`}
                  caption={ui.certificateCaptionCopyright}
                  overlay={ui.viewCertificate}
                  onExpand={() =>
                    setPreview({
                      src: item.thumb,
                      alt: `${ui.certificateCaptionCopyright} ${item.number}`,
                      href: item.documents[0].href,
                    })
                  }
                />
                <CertificateFrame
                  src={item.assetThumb}
                  alt={`${ui.certificateCaptionNipa} ${item.asset}`}
                  caption={ui.certificateCaptionNipa}
                  overlay={ui.viewCertificate}
                  onExpand={() =>
                    setPreview({
                      src: item.assetThumb,
                      alt: `${ui.certificateCaptionNipa} ${item.asset}`,
                      href: item.documents[1].href,
                    })
                  }
                />
              </div>
              <div className="p-5 md:p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-emerald-700 uppercase dark:text-emerald-300">
                  {item.kind} · {item.asset}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-pretty">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.summary}
                </p>
                <dl className="mt-4 space-y-1.5">
                  <MetaRow label={ui.registrationNo} value={item.number} />
                  <MetaRow label={ui.workType} value={item.type} />
                  <MetaRow label={ui.creationDate} value={item.created} />
                  <MetaRow label={ui.registrationDate} value={item.registered} />
                  <MetaRow label={ui.copyrightHolder} value={item.author} />
                  <MetaRow label={ui.nipaAssetId} value={item.asset} />
                  <MetaRow label={ui.nipaRegistered} value={item.assetRegistered} />
                  <MetaRow label={ui.ntisId} value={item.ntisId} />
                  <MetaRow label={ui.rdProject} value={item.project} />
                  <MetaRow label={ui.projectId} value={item.projectId} />
                </dl>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.documents.map((doc) => (
                    <a
                      key={doc.href}
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(buttonVariants({ size: "lg" }))}
                    >
                      <Download />
                      {doc.label}
                    </a>
                  ))}
                  {"repo" in item && item.repo ? (
                    <a
                      href={item.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "lg" })
                      )}
                    >
                      <FolderGit2 />
                      {ui.sourceCode}
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </TabsContent>
      </Tabs>

      <Dialog
        open={Boolean(preview)}
        onOpenChange={(open) => {
          if (!open) setPreview(null)
        }}
      >
        <DialogContent className="max-h-[92vh] max-w-4xl overflow-auto bg-[#f4efe6] p-3 sm:max-w-4xl dark:bg-zinc-950">
          {preview ? (
            <>
              <DialogHeader>
                <DialogTitle className="pr-8 text-base">
                  {preview.alt}
                </DialogTitle>
                <DialogDescription>
                  {ui.certificateDialogHint}
                </DialogDescription>
              </DialogHeader>
              <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-sm bg-white shadow-xl ring-1 ring-black/10">
                <Image
                  src={preview.src}
                  alt={preview.alt}
                  width={1190}
                  height={1684}
                  className="h-auto w-full"
                />
              </div>
              <a
                href={preview.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mx-auto mt-2 w-fit"
                )}
              >
                <Download />
                {ui.downloadPdf}
              </a>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </Section>
  )
}
