import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/Motion";
import { portfolio } from "@/data";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const { meta, person } = portfolio;

export const metadata: Metadata = {
  metadataBase: new URL(meta.siteUrl),
  title: { default: meta.title, template: `%s | ${person.name}` },
  description: meta.description,
  keywords: meta.keywords,
  authors: [{ name: person.name }],
  openGraph: { type: "website", url: meta.siteUrl, title: meta.title, description: meta.description, siteName: person.name, locale: meta.locale },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: meta.themeColor, width: "device-width", initialScale: 1 };

const bootScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){}try{if(localStorage.getItem("globe-hidden")!=="0")document.documentElement.classList.add("globe-hidden");}catch(e){document.documentElement.classList.add("globe-hidden");}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        {/* restore theme and globe visibility before first paint to avoid flashes */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="font-sans">
        <div className="bg-atmosphere" aria-hidden="true" />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas">Skip to content</a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
