import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Maskan Student | Student Housing Morocco",

  description:
    "Contact Maskan Student for help finding student housing in Morocco or for support with listing accommodation for students.",

  alternates: {
    canonical: "https://maskanstudent.com/contact",
  },

  openGraph: {
    title: "Contact Maskan Student | Student Housing Morocco",
    description:
      "Get help finding student housing in Morocco or contact Maskan Student about listing accommodation for students.",
    url: "https://maskanstudent.com/contact",
    siteName: "Maskan Student",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact Maskan Student",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
