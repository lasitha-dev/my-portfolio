import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { personalInfo } from "@/data/personal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lasitha.dev"),
  title: {
    default: `${personalInfo.name} | Software Engineer`,
    template: `%s | ${personalInfo.name}`,
  },
  description: personalInfo.shortBio,
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "MERN Stack",
    "TypeScript",
    "JavaScript",
    "Web Developer",
    "Mobile Developer",
    "Sri Lanka",
    "Portfolio",
  ],
  authors: [{ name: personalInfo.name, url: "https://lasitha.dev" }],
  creator: personalInfo.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lasitha.dev",
    title: `${personalInfo.name} | Software Engineer`,
    description: personalInfo.shortBio,
    siteName: personalInfo.name,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${personalInfo.name} - Software Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | Software Engineer`,
    description: personalInfo.shortBio,
    images: ["/og-image.png"],
    creator: "@lasitha_dev",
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
