import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

const pageTitle = "Yassine Azouanat | Full-Stack Developer & Computer Engineering Student";
const pageDescription = "Yassine Azouanat, fourth-year Computer Engineering student at EMSI Rabat and Full-Stack Developer with interests in mobile development, databases, DevOps, cloud infrastructure, and machine learning.";

export const metadata: Metadata = {
  metadataBase: new URL("https://yassine-azouanat.dev"),
  title: {
    default: pageTitle,
    template: "%s | Yassine Azouanat"
  },
  description: pageDescription,
  keywords: [
    "Yassine Azouanat",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Morocco Developer",
    "Spring Boot",
    "Laravel",
    "Express.js"
  ],
  authors: [{ name: "Yassine Azouanat" }],
  creator: "Yassine Azouanat",
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "https://yassine-azouanat.dev",
    siteName: "Yassine Azouanat Portfolio",
    images: [
      {
        url: "/assets/profile-orbit.svg",
        width: 1200,
        height: 1200,
        alt: "Yassine Azouanat futuristic developer profile visual"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/assets/profile-orbit.svg"]
  },
  alternates: {
    canonical: "/"
  }
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f5f3ef" }, { media: "(prefers-color-scheme: dark)", color: "#0c0c0e" }],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
