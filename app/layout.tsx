import type { Metadata } from "next";

import "./globals.css";
import { IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});
const siteUrl = "https://ahmedreda-dev.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "أحمد رضا | مطور مواقع ويب",
    template: "%s | أحمد رضا",
  },

  description:
    "أحمد رضا، مطور مواقع ويب (Web Developer) متخصص في بناء وتطوير مواقع وتطبيقات ويب حديثة وسريعة ومتجاوبة باستخدام React وNext.js وTypeScript وTailwind CSS.",

  keywords: [
    "أحمد رضا",
    "مطور مواقع ويب",
    "مطور ويب",
    "Web Developer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Frontend Developer",
    "Backend Developer",
    "Tailwind CSS",
    "Redux",
    "تطوير مواقع",
    "تصميم وتطوير مواقع",
    "برمجة مواقع",
    "إنشاء مواقع إلكترونية",
  ],

  authors: [{ name: "أحمد رضا" }],

  creator: "أحمد رضا",
  publisher: "أحمد رضا",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: siteUrl,
    siteName: "أحمد رضا | مطور مواقع ويب",

    title: "أحمد رضا | مطور مواقع ويب",

    description:
      "مطور مواقع ويب أعمل على بناء وتطوير مواقع وتطبيقات ويب حديثة وسريعة وقابلة للتطوير باستخدام أحدث التقنيات.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "أحمد رضا - مطور مواقع ويب",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "أحمد رضا | مطور مواقع ويب",
    description:
      "مطور مواقع ويب متخصص في بناء وتطوير تجارب ويب حديثة باستخدام React وNext.js.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/profile.ico",
    shortcut: "/profile.ico",
    apple: "/profile.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html suppressHydrationWarning lang="ar" dir="rtl">
      <body
        className={`${plexArabic.variable} ${jetbrainsMono.variable} min-h-full bg-background font-body text-foreground antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
          themes={["dark", "light"]}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
