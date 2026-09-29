import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";

type Props = {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
};

type Property = {
  id: number;
  title: string;
  city: string;
  description: string | null;
  details: string | null;
  university: string | null;
  image: string | null;
  room_type: string | null;
  gender_preference: string | null;
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const { data: property } = await supabase
    .from("properties")
    .select(
      "id, title, city, description, details, university, image, room_type, gender_preference"
    )
    .eq("id", id)
    .maybeSingle<Property>();

  if (!property) {
    return {
      title: "Student Housing",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const universityText = property.university
    ? ` near ${property.university}`
    : "";

  const description =
    property.description?.trim() ||
    property.details?.trim() ||
    `Student housing in ${property.city}${universityText}. Find accommodation for students on Maskan Student.`;

  const canonicalUrl = `https://maskanstudent.com/property/${property.id}`;

  return {
    title: `${property.title} | Student Housing in ${property.city}`,

    description: description.slice(0, 160),

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: `${property.title} | Maskan Student`,
      description: description.slice(0, 160),
      url: canonicalUrl,
      siteName: "Maskan Student",
      type: "website",

      images: property.image
        ? [
            {
              url: property.image,
              alt: `${property.title} - Student housing in ${property.city}`,
            },
          ]
        : ["/og-image.png"],
    },

    twitter: {
      card: "summary_large_image",
      title: `${property.title} | Maskan Student`,
      description: description.slice(0, 160),
      images: property.image ? [property.image] : ["/og-image.png"],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function PropertyLayout({
  children,
}: Props) {
  return children;
}
