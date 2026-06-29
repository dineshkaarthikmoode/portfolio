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
  title: "Moode Dinesh Kaarthik | Backend Software Engineer",
  description: "Portfolio of Moode Dinesh Kaarthik, a Backend Software Engineer specializing in scalable microservices, real-time analytics pipelines, and cloud systems with Java, Spring Boot, and AWS.",
  keywords: [
    "Dinesh Kaarthik",
    "Moode Dinesh Kaarthik",
    "Backend Engineer",
    "Java Developer",
    "Spring Boot",
    "Elasticsearch",
    "Distributed Systems",
    "Systems Architect"
  ],
  authors: [{ name: "Dinesh Kaarthik" }],
  creator: "Dinesh Kaarthik",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dineshkaarthik.com",
    title: "Moode Dinesh Kaarthik | Backend Software Engineer",
    description: "Backend Software Engineer specializing in scalable microservices, real-time analytics pipelines, and cloud systems with Java, Spring Boot, and AWS.",
    siteName: "Dinesh Kaarthik Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Moode Dinesh Kaarthik | Backend Software Engineer",
    description: "Backend Software Engineer specializing in scalable microservices, Java/Spring Boot, and AWS.",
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
