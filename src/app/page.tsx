import { AboutSection } from "@/components/about-section"
import { AwardsSection } from "@/components/awards-section"
import { ContactSection } from "@/components/contact-section"
import { GithubSection } from "@/components/github-section"
import { Hero } from "@/components/hero"
import { IpSection } from "@/components/ip-section"
import { MediaSection } from "@/components/media-section"
import { ProductsSection } from "@/components/products-section"
import { ProjectsSection } from "@/components/projects-section"
import { PrototypesSection } from "@/components/prototypes-section"
import { PublicationsSection } from "@/components/publications-section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { WorkSection } from "@/components/work-section"

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <AboutSection />
          <PrototypesSection />
          <WorkSection />
          <ProductsSection />
          <ProjectsSection />
          <IpSection />
          <GithubSection />
          <PublicationsSection />
          <AwardsSection />
          <MediaSection />
          <ContactSection />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
