import { ArrowUpRight } from "lucide-react"

import { Section } from "@/components/section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { githubRepos, profile } from "@/lib/site-data"

export function GithubSection() {
  return (
    <Section
      id="github"
      eyebrow="코드"
      title="GitHub 저장소"
      intro="공개 연구 코드와 데이터셋입니다. 재난 로봇, 화재 인식, 아바타 생성, 센서 융합 작업을 포함합니다."
    >
      <div lang="ko">
        <p className="mb-5 text-sm">
          전체 계정:{" "}
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-700 hover:underline dark:text-sky-300"
          >
            github.com/palashngl
          </a>
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {githubRepos.map((repo) => (
            <Card key={repo.name} className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-2 text-base">
                  <span>{repo.name}</span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {repo.language}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {repo.description}
                </p>
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm text-sky-700 hover:underline dark:text-sky-300"
                >
                  저장소 열기
                  <ArrowUpRight className="size-3.5" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  )
}
