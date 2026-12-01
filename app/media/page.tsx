import type { Metadata } from "next";
import MediaClient from "./_media-client";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Media | Dr. Jennifer Berman",
    description: "Watch videos and explore Instagram posts from Dr. Jennifer Berman and Berman Women's Wellness.",
    alternates: { canonical: "/media/" },
    openGraph: {
      title: "Media | Dr. Jennifer Berman",
      description: "Watch videos and explore Instagram posts from Dr. Jennifer Berman and Berman Women's Wellness.",
      url: "/media/",
      type: "website",
    },
  };
}

export default function MediaPage() {
  return (
    <main data-active="E">
      <MediaClient />
    </main>
  );
}
