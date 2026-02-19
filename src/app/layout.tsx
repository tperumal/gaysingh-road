import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Nav } from "./components/nav";
import { Footer } from "./components/footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gaysinghroad.com"),
  title: {
    default: "Gaysingh Road",
    template: "%s | Gaysingh Road",
  },
  description:
    "An immersive narrative exploring the Indian diaspora in Africa — part story, part art, part research.",
  openGraph: {
    title: "Gaysingh Road",
    description:
      "An immersive narrative exploring the Indian diaspora in Africa.",
    url: "https://gaysinghroad.com",
    siteName: "Gaysingh Road",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
