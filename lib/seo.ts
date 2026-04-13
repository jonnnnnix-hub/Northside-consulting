import type { Metadata } from "next";

const defaultSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://northlinelabs.com";

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
};

export function createMetadata({ title, description, path = "" }: MetadataInput): Metadata {
  const url = `${defaultSiteUrl}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Northline Labs",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title,
      description
    }
  };
}

export function getSiteUrl() {
  return defaultSiteUrl;
}
