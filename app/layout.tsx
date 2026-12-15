import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Source_Serif_4 } from "next/font/google";
import { Page } from "@/components/Page";
import { StructuredData } from "@/components/StructuredData";
import { identity } from "@/content/profile";
import { rootSchemaGraph, site } from "@/content/site";
import "./globals.css";

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${identity.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: identity.name,
  authors: [{ name: identity.name, url: site.url }],
  creator: identity.name,
  publisher: identity.name,
  category: "technology",
  classification: "Academic homepage",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: { canonical: site.url },
  openGraph: {
    type: "profile",
    firstName: "Bibek",
    lastName: "Gyawali",
    gender: "male",
    username: "bibekgyawali2",
    siteName: identity.name,
    title: site.title,
    description: site.description,
    url: site.url,
    locale: site.locale,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${identity.name} | LLM Inference and High-Performance Computing`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
  manifest: "/manifest.webmanifest",
};

// Light by default; re-applies a stored choice of dark before first paint.
const restoreTheme = `try{if(localStorage.getItem("theme")==="dark"){document.documentElement.dataset.theme="dark";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#161616")}}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={serif.variable}
      suppressHydrationWarning
    >
      <body>
        <Script
          id="theme-restore"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: restoreTheme }}
        />
        <StructuredData data={rootSchemaGraph} />
        <Page>{children}</Page>
      </body>
    </html>
  );
}
