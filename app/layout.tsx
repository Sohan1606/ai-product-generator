import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI ProductGen - Generate Digital Products with AI in Seconds",
  description: "Create professional Notion templates and stunning eBooks instantly with AI. Download and sell on Gumroad. 100% free to start.",
  keywords: ["AI", "Notion templates", "eBook generator", "digital products", "Gumroad", "passive income"],
  authors: [{ name: "AI ProductGen" }],
  openGraph: {
    title: "AI ProductGen - Create Digital Products with AI",
    description: "Generate Notion templates and eBooks in seconds. Sell instantly on Gumroad.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI ProductGen",
    description: "AI-powered digital product generator",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E✨%3C/text%3E%3C/svg%3E" />
      </head>
      <body className={inter.className + " antialiased"}>{children}</body>
    </html>
  );
}