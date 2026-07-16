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
  title: "Diego Harrison — Desenvolvedor Backend .NET | Analista de Sistemas",
  description:
    "Desenvolvedor de software com mais de 10 anos de experiência em backend .NET, APIs e microsserviços. Especialista em C#, .NET Core, Clean Architecture, DDD, CQRS e bancos de dados.",
  keywords: [
    "Diego Harrison",
    "Diego Harrison de Sousa Mesquita",
    "Desenvolvedor Backend .NET",
    "Analista de Sistemas",
    "C#",
    ".NET Core",
    "Microsserviços",
    "Clean Architecture",
    "DDD",
    "CQRS",
    "APIs REST",
    "RabbitMQ",
    "Kafka",
    "SQL Server",
  ],
  authors: [{ name: "Diego Harrison de Sousa Mesquita" }],
  creator: "Diego Harrison de Sousa Mesquita",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Diego Harrison — Desenvolvedor Backend .NET",
    description:
      "Construindo APIs e microsserviços escaláveis em .NET, com foco em arquitetura limpa, performance e integração entre sistemas.",
    siteName: "Diego Harrison Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Diego Harrison — Desenvolvedor Backend .NET",
    description:
      "APIs REST | Microsserviços | Clean Architecture | DDD | CQRS | .NET",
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
  jobTitle: "Desenvolvedor Backend .NET / Analista de Sistemas",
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
    "Desenvolvimento Backend .NET",
    "APIs REST",
    "Microsserviços",
    "Clean Architecture",
    "Domain-Driven Design",
    "CQRS",
    "Mensageria",
    "Bancos de Dados",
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
