import type { Metadata } from "next";
import { FallowlightDemo } from "@/components/fallowlight-demo";
import { getPreviewPath } from "@/lib/catalog";
import { fallowlight } from "@/lib/fallowlight-catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const gameMetadata = getComponentMetadata(fallowlight);
const url = absoluteUrl(getPreviewPath(fallowlight.name));

export const metadata: Metadata = {
  ...gameMetadata,
  title: { absolute: fallowlight.title },
  alternates: { canonical: url },
  openGraph: { ...gameMetadata.openGraph, title: fallowlight.title, siteName: fallowlight.title, url },
  twitter: { ...gameMetadata.twitter, title: fallowlight.title },
};

export default function PlayFallowlight() {
  return <main><FallowlightDemo /></main>;
}
