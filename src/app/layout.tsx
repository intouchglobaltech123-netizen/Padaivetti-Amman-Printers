import type { Metadata, Viewport } from "next";
import { DM_Sans, Gelasio } from "next/font/google";
import { business } from "@/data/site";
import "./globals.css";

const gelasio = Gelasio({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-gelasio",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const title = `${business.name} (PAP) | Offset & Digital Printing in Erode`;
const description = `${business.description} ${business.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${business.name}`,
  },
  description,
  applicationName: business.name,
  keywords: [
    "printing press Erode",
    "offset printing Erode",
    "digital printing Erode",
    "business cards Erode",
    "customized diaries",
    "corporate gifts Erode",
    "wholesale stationery Erode",
    "Padaivetti Amman Printers",
    "PAP printers",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: business.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#071C43",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${gelasio.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide scroll-reveal content only when JavaScript can reveal it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
