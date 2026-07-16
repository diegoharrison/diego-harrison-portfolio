import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
import { DocumentMeta } from "@/components/DocumentMeta";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Diego Harrison — Engenheiro de Software .NET | Analista de Sistemas",
  description:
    "Engenheiro de Software com 10 anos de experiência como desenvolvedor, sendo 7 em backend .NET, APIs e microsserviços, com foco em IA generativa e desenvolvimento aumentado por agentes de IA (Cursor, Kiro, Claude, Codex).",
  keywords: [
    "Diego Harrison",
    "Diego Harrison de Sousa Mesquita",
    "Engenheiro de Software .NET",
    "Analista de Sistemas",
    "C#",
    ".NET Core",
    "Microsserviços",
    "IA Generativa",
    "Agentes de IA",
    "Cursor",
    "Claude",
    "Codex",
    "Kiro",
    "MCP",
    "RAG",
    "LLM",
    "Clean Architecture",
    "DDD",
    "CQRS",
  ],
  authors: [{ name: "Diego Harrison de Sousa Mesquita" }],
  creator: "Diego Harrison de Sousa Mesquita",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Diego Harrison — Engenheiro de Software .NET",
    description:
      "Construindo APIs e microsserviços escaláveis em .NET, com foco em IA generativa e desenvolvimento aumentado por agentes de IA.",
    siteName: "Diego Harrison Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Diego Harrison — Engenheiro de Software .NET",
    description:
      "IA Generativa | AI Agents | Microsserviços | Clean Architecture | .NET",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Diego Harrison de Sousa Mesquita",
  jobTitle: "Engenheiro de Software .NET / Analista de Sistemas",
  url: "https://diego-harrison-portfolio.vercel.app",
  email: "diegoharrisonsm@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Caucaia",
    addressRegion: "CE",
    addressCountry: "Brazil",
  },
  sameAs: [
    "https://linkedin.com/in/diegoharrison",
    "https://github.com/diegoharrison",
  ],
  knowsAbout: [
    "Engenharia de Software .NET",
    "IA Generativa",
    "Agentes de IA",
    "Desenvolvimento Aumentado por IA",
    "Microsserviços",
    "Clean Architecture",
    "Domain-Driven Design",
    "CQRS",
    "APIs REST",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Providers>
          <DocumentMeta />
          {children}
        </Providers>
      </body>
    </html>
  );
}
