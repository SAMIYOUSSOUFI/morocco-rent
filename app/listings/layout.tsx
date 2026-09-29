import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Housing in Morocco | Maskan Student",

  description:
    "Find student housing in Morocco near universities and campuses. Discover rooms, studios and apartments for students in Tétouan, Tangier, Martil and other Moroccan cities.",

  alternates: {
    canonical: "https://maskanstudent.com/listings",
  },

  openGraph: {
    title: "Student Housing in Morocco | Maskan Student",
    description:
      "Find rooms, studios and apartments for students near universities in Morocco.",
    url: "https://maskanstudent.com/listings",
    siteName: "Maskan Student",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Student Housing in Morocco - Maskan Student",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function ListingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
