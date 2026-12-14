import type { Metadata } from "next";
import { EpisodeDemo } from "@/components/episode-demo";
import { getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { episode } from "@/lib/store-catalog";

const preview = getComponentMetadata(episode);
const url = absoluteUrl(getPreviewPath(episode.name));
const title = "Episode store preview";

export const metadata: Metadata = {
  ...preview, title,
  alternates: { canonical: url },
  openGraph: { ...preview.openGraph, title, url },
  twitter: { ...preview.twitter, title },
};

export default function EpisodePreview() {
  return <EpisodeDemo />;
}
