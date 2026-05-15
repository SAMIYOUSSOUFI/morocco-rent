import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://maskanstudent.com"),
  title: "Maskan Student | Student Housing in Morocco",
  description:
    "Maskan Student helps students in Morocco find rooms, studios, and shared apartments near universities and campuses.",
  icons: {
    icon: "/icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://maskanstudent.com",
  },
  openGraph: {
    title: "Maskan Student | Student Housing in Morocco",
    description:
      "Find rooms, studios, and shared apartments near universities and campuses in Morocco.",
    url: "https://maskanstudent.com",
    siteName: "Maskan Student",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Maskan Student",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maskan Student | Student Housing in Morocco",
    description:
      "Find rooms, studios, and shared apartments near universities and campuses in Morocco.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
