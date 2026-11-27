import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import "./globals.css";

const title =
  "PayFlow Masterclass | Build a Distributed Payment System with Spring Boot";
const description =
  "A 23-hour hands-on Java and Spring Boot masterclass covering microservices, Spring Cloud, Saga orchestration, RabbitMQ, idempotency, financial ledgers and distributed observability.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title,
  description,
  keywords: [
    "Spring Boot",
    "Spring Cloud",
    "microservices",
    "distributed systems",
    "payment system",
    "Saga pattern",
    "RabbitMQ",
    "idempotency",
    "double-entry ledger",
    "OpenTelemetry",
    "Java course",
  ],
  authors: [{ name: "PayFlow Masterclass" }],
  creator: "PayFlow Masterclass",
  category: "technology",
  openGraph: {
    type: "website",
    siteName: "PayFlow Masterclass",
    locale: "en_US",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas font-sans text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-canvas"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
