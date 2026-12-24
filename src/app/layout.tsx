import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eim.studio"),
  title: "eim studio — software",
  description:
    "an independent studio crafting fast web apps, developer tools, and calm interfaces — designed and engineered from first principles.",
  openGraph: {
    title: "eim studio — software",
    description:
      "an independent studio crafting fast web apps, developer tools, and calm interfaces — designed and engineered from first principles.",
    url: "https://eim.studio",
    siteName: "eim studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "eim studio — software",
    description:
      "an independent studio crafting fast web apps, developer tools, and calm interfaces.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0b" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("eim-theme");
    var theme = stored === "light" || stored === "dark" ? stored : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      data-theme='dark'
      suppressHydrationWarning
      className={`${sora.variable} ${geist.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className='min-h-screen bg-canvas font-sans text-fg antialiased transition-colors duration-200'>
        {children}
      </body>
    </html>
  );
}
