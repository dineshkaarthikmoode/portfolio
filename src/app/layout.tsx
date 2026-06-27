import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dinesh Kaarthik | Backend Software Engineer & Tech Content Creator",
  description: "Portfolio of Dinesh Kaarthik, a Backend Software Engineer specializing in Distributed Systems, Java/Spring Boot, and cloud architecture. Educator and Tech Content Creator leading a 150K+ community.",
  keywords: [
    "Dinesh Kaarthik",
    "Backend Engineer",
    "Java Developer",
    "Spring Boot",
    "Microservices",
    "Distributed Systems",
    "Tech Content Creator",
    "Systems Architect"
  ],
  authors: [{ name: "Dinesh Kaarthik" }],
  creator: "Dinesh Kaarthik",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dineshkaarthik.com",
    title: "Dinesh Kaarthik | Backend Software Engineer & Tech Content Creator",
    description: "Backend Software Engineer specializing in scalable microservices, distributed caching, and performance tuning. Mentoring 150K+ developers globally.",
    siteName: "Dinesh Kaarthik Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinesh Kaarthik | Backend Software Engineer",
    description: "Backend Software Engineer specializing in scalable microservices. Content Creator & Mentor.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground selection:bg-foreground selection:text-background">
        <div className="min-h-full flex flex-col">
          <Navigation />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
