import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://morocco-rent.vercel.app"),
  title: "Maskan Student | Student Housing in Morocco",
  description:
    "Maskan Student helps students in Morocco find rooms, studios, and shared apartments near universities and campuses.",
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    title: "Maskan Student | Student Housing in Morocco",
    description:
      "Find rooms, studios, and shared apartments near universities and campuses in Morocco.",
    url: "https://morocco-rent.vercel.app",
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
