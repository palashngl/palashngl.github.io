"use client"

import Image from "next/image"
import { Download, FolderGit2 } from "lucide-react"

import { Section } from "@/components/section"
import { buttonVariants } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { patents, softwareRegistrations } from "@/lib/site-data"
import { cn } from "@/lib/utils"

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] gap-2 text-sm sm:grid-cols-[8.5rem_1fr]">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-pretty">{value}</dd>
    </div>
  )
}

export function IpSection() {
  return (
    <Section
      id="ip"
      eyebrow="지식재산"
      title="특허 · 소프트웨어 등록"
      intro="세종대학교 산학협력단 명의로 등록된 국내 특허와 컴퓨터프로그램 저작권, 소프트웨어자산뱅크 성과물입니다. 등록증 PDF를 바로 내려받을 수 있습니다."
    >
      <div lang="ko">
        <Tabs defaultValue="patents">
          <TabsList className="mb-6">
            <TabsTrigger value="patents">특허 ({patents.length})</TabsTrigger>
            <TabsTrigger value="software">
              소프트웨어 ({softwareRegistrations.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="patents" className="space-y-5">
            {patents.map((item) => (
              <article
                key={item.number}
                className="grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[220px_1fr]"
              >
                <a
                  href={item.documents[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-muted/40"
                >
                  <Image
                    src={item.thumb}
                    alt={`${item.title} 특허증`}
                    width={595}
                    height={842}
                    className="h-full w-full object-cover object-top"
                  />
                </a>
                <div className="p-5 md:p-6">
                  <p className="text-xs font-semibold tracking-wide text-sky-700 uppercase dark:text-sky-300">
                    {item.kind} · {item.office}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-pretty">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.summary}
                  </p>
                  <dl className="mt-4 space-y-1.5">
                    <MetaRow label="등록번호" value={item.number} />
                    <MetaRow label="출원번호" value={item.application} />
                    <MetaRow label="출원일" value={item.filed} />
                    <MetaRow label="등록일" value={item.registered} />
                    <MetaRow label="특허권자" value={item.assignee} />
                    <MetaRow label="발명자" value={item.inventors} />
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

          <TabsContent value="software" className="space-y-5">
            {softwareRegistrations.map((item) => (
              <article
                key={item.number}
                className="grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[220px_1fr]"
              >
                <a
                  href={item.documents[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-muted/40"
                >
                  <Image
                    src={item.thumb}
                    alt={`${item.title} 저작권 등록증`}
                    width={595}
                    height={842}
                    className="h-full w-full object-cover object-top"
                  />
                </a>
                <div className="p-5 md:p-6">
                  <p className="text-xs font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-300">
                    {item.kind} · {item.asset}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-pretty">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.summary}
                  </p>
                  <dl className="mt-4 space-y-1.5">
                    <MetaRow label="등록번호" value={item.number} />
                    <MetaRow label="저작물 종류" value={item.type} />
                    <MetaRow label="창작일" value={item.created} />
                    <MetaRow label="등록일" value={item.registered} />
                    <MetaRow label="저작자" value={item.author} />
                    <MetaRow label="국가R&D 과제" value={item.project} />
                    <MetaRow label="과제번호" value={item.projectId} />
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
                        GitHub
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </Section>
  )
}
