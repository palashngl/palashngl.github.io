import type { Metadata } from "next"
import {
  Geist,
  Geist_Mono,
  Newsreader,
  Noto_Sans_Devanagari,
  Noto_Sans_KR,
} from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { LocaleProvider } from "@/lib/i18n/locale"
import { profile } from "@/lib/site-data"

import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
})

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const notoSansDeva = Noto_Sans_Devanagari({
  variable: "--font-noto-sans-deva",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
})

const description = `${profile.title} at ${profile.affiliation}, Seoul. AI and robotics for safety-critical systems: video surveillance, IoT, SLAM, and LiDAR–camera fusion.`

export const metadata: Metadata = {
  metadataBase: new URL(profile.links.site),
  title: `${profile.name} — ${profile.title} (${profile.affiliation})`,
  description,
  authors: [{ name: profile.shortName }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: `${profile.shortName} — ${profile.title} & AI Researcher`,
    description,
    type: "website",
    url: profile.links.site,
    images: [{ url: "/images/me.jpg" }],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  worksFor: {
    "@type": "CollegeOrUniversity",
    name: profile.affiliation,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Seoul",
      addressCountry: "KR",
    },
  },
  email: profile.links.email,
  url: profile.links.site,
  sameAs: [
    profile.links.github,
    profile.links.scholar,
    profile.links.orcid,
    profile.links.linkedin,
    profile.links.youtube,
    profile.links.researchgate,
  ],
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} ${notoSansKr.variable} ${notoSansDeva.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var q=new URLSearchParams(location.search).get("lang");var s=q||localStorage.getItem("site-locale");if(s==="mr"){document.documentElement.lang="mr";document.documentElement.dataset.locale="mr"}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <LocaleProvider>{children}</LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
