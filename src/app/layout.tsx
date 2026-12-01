import Navbar from "@/app/components/navbar";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profileImage, siteName, siteUrl } from "@/app/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Wibi Laksono Wijaya | Software Developer",
    template: "%s | Wibi Laksono Wijaya",
  },
  description:
    "Portfolio of Wibi Laksono Wijaya, a computer science student and software developer at Universitas Gadjah Mada. Explore his experience, projects, and writing.",
  authors: [{ name: "Wibi Laksono Wijaya" }],
  creator: "Wibi Laksono Wijaya",
  applicationName: siteName,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Wibi Laksono Wijaya | Software Developer",
    description:
      "Explore Wibi Laksono Wijaya's software engineering experience, selected projects, and writing.",
    url: siteUrl,
    siteName,
    type: "website",
    images: [
      {
        url: profileImage,
        alt: "Wibi Laksono Wijaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wibi Laksono Wijaya | Software Developer",
    description:
      "Explore Wibi Laksono Wijaya's software engineering experience, selected projects, and writing.",
    images: [profileImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  metadataBase: new URL(siteUrl),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: siteName,
                  alternateName: "Wibi Laksono",
                  description: "Portfolio and writing by software developer Wibi Laksono Wijaya.",
                  inLanguage: "en",
                  publisher: { "@id": `${siteUrl}/#person` },
                },
                {
                  "@type": "Person",
                  "@id": `${siteUrl}/#person`,
                  name: siteName,
                  url: siteUrl,
                  image: profileImage,
                  jobTitle: "Software Developer",
                  sameAs: [
                    "https://www.linkedin.com/in/wibi-laksono-wijaya-b63404419",
                    "https://github.com/Bibiiww",
                    "https://www.instagram.com/ayabiiii_/",
                  ],
                  alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: "Universitas Gadjah Mada",
                    url: "https://ugm.ac.id/",
                  },
                  knowsAbout: [
                    "Software development",
                    "Backend engineering",
                    "Microservices",
                    "Distributed tracing",
                    "Web development",
                  ],
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
