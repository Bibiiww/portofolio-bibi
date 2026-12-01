import type { Metadata } from "next";

export const siteUrl = "https://wibilaksono.vercel.app";
export const siteName = "Wibi Laksono Wijaya";
export const profileImage = `${siteUrl}/bibi.png`;

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const url = new URL(path, siteUrl).toString();
  const image = { url: profileImage, alt: "Wibi Laksono Wijaya" };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [profileImage],
    },
  };
}
