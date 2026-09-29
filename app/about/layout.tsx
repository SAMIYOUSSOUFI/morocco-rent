import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Maskan Student | Student Housing in Morocco",

  description:
    "Learn about Maskan Student, a platform helping students in Morocco find housing near universities and connect with trusted hosts.",

  alternates: {
    canonical: "https://maskanstudent.com/about",
  },

  openGraph: {
    title: "About Maskan Student | Student Housing in Morocco",
    description:
      "Discover how Maskan Student helps students find housing near universities in Morocco.",
    url: "https://maskanstudent.com/about",
    siteName: "Maskan Student",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "About Maskan Student",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
