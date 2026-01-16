import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mealideas.ai"),
  title: "MEAL.AI - AI Picks One Meal For You | End Decision Fatigue",
  description: "Stop scrolling through endless recipes. Tell us your mood, and our AI recommends exactly ONE perfect meal. No options, no stress, just eat.",
  keywords: ["meal ideas", "AI meal planner", "what to eat", "dinner ideas", "quick meal ideas", "healthy meal prep"],
  authors: [{ name: "FullStack Crew" }],
  creator: "FullStack Crew",
  publisher: "FullStack Crew",
  applicationName: "MEAL.AI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mealideas.ai",
    siteName: "MEAL.AI",
    title: "MEAL.AI - AI Picks One Meal For You",
    description: "Stop scrolling through endless recipes. Tell us your mood, and our AI recommends exactly ONE perfect meal.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MEAL.AI - AI Meal Recommendation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MEAL.AI - AI Picks One Meal For You",
    description: "Stop scrolling through endless recipes. Tell us your mood, and our AI recommends exactly ONE perfect meal.",
    images: ["/og-image.png"],
    creator: "@fullstackcrew",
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
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#f97316",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
