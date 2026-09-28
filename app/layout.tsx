import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://maskanstudent.com"),
  title: "Maskan Student | Student Housing in Morocco",
  description:
    "Find student housing in Morocco near your university. Discover rooms, studios and apartments for students in Tétouan, Tangier, Martil and other Moroccan cities.",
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
      "Find student housing near universities in Morocco. Discover rooms, studios and apartments made for students.",
    url: "https://maskanstudent.com",
    siteName: "Maskan Student",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
     alt: "Maskan Student - Student Housing in Morocco",
      },
    ],
    locale: "en_MA",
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
