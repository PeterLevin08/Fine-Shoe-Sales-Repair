import type { Metadata, Viewport } from "next";
import { Inter, Oswald, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Expert Shoe & Boot Repair on the Danforth | Toronto`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Master cobbler on the Danforth. Expert shoe & boot resoling, heel tips, leather repair, boot stretching and more. Call (416) 463-5085 — 845 Danforth Ave, Toronto.",
  keywords: [
    "shoe repair Toronto",
    "cobbler Danforth",
    "boot repair Toronto",
    "resoling",
    "heel replacement",
    "leather repair",
    "shoe shine Toronto",
  ],
  openGraph: {
    title: `${SITE.name} — Expert Shoe & Boot Repair on the Danforth`,
    description:
      "Trusted Toronto cobbler for resoling, heel tips, leather & boot repair. 845 Danforth Ave.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Expert Shoe & Boot Repair on the Danforth`,
    description:
      "Trusted Toronto cobbler for resoling, heel tips, leather & boot repair. 845 Danforth Ave.",
  },
  alternates: { canonical: SITE.url },
};

export const viewport: Viewport = {
  themeColor: "#7b2c26",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-CA"
      className={`${inter.variable} ${oswald.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
